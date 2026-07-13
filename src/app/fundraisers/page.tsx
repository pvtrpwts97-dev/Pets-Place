import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { FundraiserCard } from "@/components/FundraiserCard";
import type { Fundraiser } from "@/types/database";

export default async function FundraisersPage() {
  const supabase = await createClient();
  const { data: fundraisers, error } = await supabase
    .from("fundraisers")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Fundraiser[]>();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-ink">Fund a Surgery</h1>
          <p className="font-body text-sm text-ink/60">
            Help cover vet bills for animals in the community.
          </p>
        </div>
        <Link
          href="/fundraisers/new"
          className="rounded-full bg-gold px-5 py-2.5 font-body text-sm font-semibold text-ink hover:brightness-95"
        >
          + Start a fundraiser
        </Link>
      </div>

      {error && (
        <p className="mt-6 font-body text-sm text-collar">{error.message}</p>
      )}

      {fundraisers && fundraisers.length === 0 && (
        <p className="mt-10 font-body text-ink/60">
          No fundraisers yet. Start the first one.
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fundraisers?.map((fundraiser) => (
          <FundraiserCard key={fundraiser.id} fundraiser={fundraiser} />
        ))}
      </div>
    </div>
  );
}
