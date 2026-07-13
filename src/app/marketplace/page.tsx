import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ListingCard } from "@/components/ListingCard";
import type { Listing } from "@/types/database";

export default async function MarketplacePage() {
  const supabase = await createClient();
  const { data: listings, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Listing[]>();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-ink">Marketplace</h1>
          <p className="font-body text-sm text-ink/60">
            Animals listed by verified breeders in the community.
          </p>
        </div>
        <Link
          href="/marketplace/new"
          className="rounded-full bg-purple px-5 py-2.5 font-body text-sm font-semibold text-lavender hover:brightness-110"
        >
          + List an animal
        </Link>
      </div>

      {error && (
        <p className="mt-6 font-body text-sm text-collar">{error.message}</p>
      )}

      {!error && listings && listings.length === 0 && (
        <p className="mt-10 font-body text-ink/60">
          No listings yet. Be the first to post one.
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings?.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
