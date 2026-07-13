import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PhotoGallery } from "@/components/PhotoGallery";
import { MessageSellerButton } from "@/components/MessageSellerButton";
import type { Listing, Profile } from "@/types/database";

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: listingData } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();
  const listing = listingData as Listing | null;

  if (!listing) {
    notFound();
  }

  const { data: ownerData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", listing.owner_id)
    .single();
  const owner = ownerData as Profile | null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const tagNumber = listing.id.slice(0, 8).toUpperCase();

  return (
    <div className="mx-auto max-w-3xl">
      <PhotoGallery photos={listing.photos} alt={listing.name} />

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-ink">{listing.name}</h1>
          <p className="font-body text-ink/60">
            {listing.breed ? `${listing.breed} · ` : ""}
            {listing.species}
            {listing.location_text ? ` · ${listing.location_text}` : ""}
          </p>
        </div>
        <span className="tag-number rounded bg-gold px-3 py-1 text-sm font-semibold text-ink">
          #{tagNumber}
        </span>
      </div>

      <p className="mt-2 font-heading text-2xl text-collar">
        {listing.price != null ? `$${listing.price.toLocaleString()}` : "Contact for price"}
      </p>

      {listing.description && (
        <p className="mt-4 whitespace-pre-line font-body text-ink/80">
          {listing.description}
        </p>
      )}

      <div className="mt-6 rounded-xl bg-white p-4 shadow-card">
        <p className="font-body text-sm text-ink/60">Listed by</p>
        <p className="font-heading text-lg text-ink">
          {owner?.full_name ?? "Pet's Place member"}
          {owner?.verified && (
            <span className="ml-2 rounded-full bg-purple/10 px-2 py-0.5 font-body text-xs font-semibold text-purple">
              Verified
            </span>
          )}
        </p>
      </div>

      <div className="mt-6">
        {user && user.id !== listing.owner_id && (
          <MessageSellerButton listingId={listing.id} sellerId={listing.owner_id} />
        )}
      </div>
    </div>
  );
}
