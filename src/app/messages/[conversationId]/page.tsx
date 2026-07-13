import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { MessageThread } from "./MessageThread";
import type { Conversation, Message } from "@/types/database";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: conversationData } = await supabase
    .from("conversations")
    .select("*, listing:listings(*), buyer:profiles!conversations_buyer_id_fkey(*), seller:profiles!conversations_seller_id_fkey(*)")
    .eq("id", conversationId)
    .single();
  const conversation = conversationData as Conversation | null;

  if (!conversation) {
    notFound();
  }

  if (conversation.buyer_id !== user.id && conversation.seller_id !== user.id) {
    notFound();
  }

  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true })
    .returns<Message[]>();

  const otherPerson =
    conversation.buyer_id === user.id ? conversation.seller : conversation.buyer;

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/messages" className="font-body text-sm text-purple underline">
        ← All conversations
      </Link>

      <h1 className="mt-2 font-heading text-2xl text-ink">
        {otherPerson?.full_name ?? "Pet's Place member"}
      </h1>
      {conversation.listing && (
        <Link
          href={`/marketplace/${conversation.listing.id}`}
          className="font-body text-sm text-ink/60 underline"
        >
          About: {conversation.listing.name}
        </Link>
      )}

      <div className="mt-4">
        <MessageThread
          conversationId={conversationId}
          currentUserId={user.id}
          initialMessages={messages ?? []}
        />
      </div>
    </div>
  );
}
