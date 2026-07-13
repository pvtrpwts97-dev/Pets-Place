import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Conversation, Listing, Profile } from "@/types/database";

export default async function MessagesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: conversations } = await supabase
    .from("conversations")
    .select("*, listing:listings(*), buyer:profiles!conversations_buyer_id_fkey(*), seller:profiles!conversations_seller_id_fkey(*)")
    .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
    .order("created_at", { ascending: false })
    .returns<Conversation[]>();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-heading text-3xl text-ink">Messages</h1>
      <p className="font-body text-sm text-ink/60">
        Conversations about your listings, both as buyer and seller.
      </p>

      {(!conversations || conversations.length === 0) && (
        <p className="mt-10 font-body text-ink/60">
          No conversations yet. Message a seller from a listing to get
          started.
        </p>
      )}

      <ul className="mt-8 flex flex-col gap-3">
        {conversations?.map((conversation) => {
          const otherPerson =
            conversation.buyer_id === user.id
              ? conversation.seller
              : conversation.buyer;

          return (
            <li key={conversation.id}>
              <Link
                href={`/messages/${conversation.id}`}
                className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-card hover:bg-purple/5"
              >
                <div>
                  <p className="font-heading text-base text-ink">
                    {otherPerson?.full_name ?? "Pet's Place member"}
                  </p>
                  {conversation.listing && (
                    <p className="font-body text-sm text-ink/60">
                      About: {conversation.listing.name}
                    </p>
                  )}
                </div>
                <span className="font-body text-xs text-ink/40">View →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
