import Link from "next/link";
import type { Listing } from "@/types/database";

export function ListingCard({ listing }: { listing: Listing }) {
  const tagNumber = listing.id.slice(0, 8).toUpperCase();

  return (
    <Link href={`/marketplace/${listing.id}`} className="kennel-card block">
      <div className="relative h-44 w-full bg-purple/10">
        {listing.photos[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={listing.photos[0]}
            alt={listing.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-body text-sm text-ink/40">
            No photo yet
          </div>
        )}
        <span className="tag-number absolute right-2 top-2 rounded bg-gold px-2 py-0.5 text-xs font-semibold text-ink">
          #{tagNumber}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-heading text-lg text-ink">{listing.name}</h3>
        <p className="font-body text-sm text-ink/60">
          {listing.breed ? `${listing.breed} · ` : ""}
          {listing.species}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-heading text-base text-collar">
            {listing.price != null ? `$${listing.price.toLocaleString()}` : "Contact for price"}
          </span>
          {listing.location_text && (
            <span className="font-body text-xs text-ink/50">
              {listing.location_text}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
