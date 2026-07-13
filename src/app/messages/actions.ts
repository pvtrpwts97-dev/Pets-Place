"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// Called from a listing's detail page when a buyer taps "Message seller".
// Finds an existing conversation for this (listing, buyer, seller) triple
// or creates a new one, then sends the visitor straight to it.
export async function startConversation(formData: FormData) {
  const listingId = String(formData.get("listing_id") ?? "");
  const sellerId = String(formData.get("seller_id") ?? "");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  if (user.id === sellerId) {
    redirect(`/marketplace/${listingId}`);
  }

  const { data: existing } = await supabase
    .from("conversations")
    .select("id")
    .eq("listing_id", listingId)
    .eq("buyer_id", user.id)
    .eq("seller_id", sellerId)
    .maybeSingle();

  if (existing) {
    redirect(`/messages/${existing.id}`);
  }

  const { data: created, error } = await supabase
    .from("conversations")
    .insert({ listing_id: listingId, buyer_id: user.id, seller_id: sellerId })
    .select("id")
    .single();

  if (error || !created) {
    redirect(`/marketplace/${listingId}?error=could-not-start-conversation`);
  }

  redirect(`/messages/${created.id}`);
}

export type MessageFormState = {
  error: string | null;
};

export async function sendMessage(
  _prevState: MessageFormState,
  formData: FormData
): Promise<MessageFormState> {
  const conversationId = String(formData.get("conversation_id") ?? "");
  const body = String(formData.get("body") ?? "").trim();

  if (!body) {
    return { error: "Message can't be empty." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in." };
  }

  const { error } = await supabase
    .from("messages")
    .insert({ conversation_id: conversationId, sender_id: user.id, body });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/messages/${conversationId}`);
  return { error: null };
}
