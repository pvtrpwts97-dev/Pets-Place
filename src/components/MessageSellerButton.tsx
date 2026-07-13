import { startConversation } from "@/app/messages/actions";

export function MessageSellerButton({
  listingId,
  sellerId,
}: {
  listingId: string;
  sellerId: string;
}) {
  return (
    <form action={startConversation}>
      <input type="hidden" name="listing_id" value={listingId} />
      <input type="hidden" name="seller_id" value={sellerId} />
      <button
        type="submit"
        className="rounded-full bg-purple px-6 py-2.5 font-body font-semibold text-lavender shadow-card hover:brightness-110"
      >
        Message seller
      </button>
    </form>
  );
}
