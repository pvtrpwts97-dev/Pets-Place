import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ProgressThermometer } from "@/components/ProgressThermometer";
import { DonateForm } from "../DonateForm";
import type { Fundraiser, Profile, Donation } from "@/types/database";

export default async function FundraiserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: fundraiserData } = await supabase
    .from("fundraisers")
    .select("*")
    .eq("id", id)
    .single();
  const fundraiser = fundraiserData as Fundraiser | null;

  if (!fundraiser) {
    notFound();
  }

  const { data: ownerData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", fundraiser.owner_id)
    .single();
  const owner = ownerData as Profile | null;

  const { data: donations } = await supabase
    .from("donations")
    .select("*")
    .eq("fundraiser_id", id)
    .order("created_at", { ascending: false })
    .returns<Donation[]>();

  return (
    <div className="mx-auto max-w-3xl">
      <PhotoGallery photos={fundraiser.photos} alt={fundraiser.animal_name} />

      <h1 className="mt-6 font-heading text-3xl text-ink">
        {fundraiser.animal_name}
      </h1>
      {fundraiser.clinic_name && (
        <p className="font-body text-ink/60">{fundraiser.clinic_name}</p>
      )}

      <div className="mt-4">
        <ProgressThermometer
          raised={fundraiser.amount_raised}
          goal={fundraiser.goal_amount}
        />
      </div>

      <DonateForm fundraiserId={fundraiser.id} />
      <p className="mt-2 font-body text-xs text-ink/50">
        Donations are simulated in this milestone — no real payment is charged.
      </p>

      {fundraiser.story && (
        <p className="mt-6 whitespace-pre-line font-body text-ink/80">
          {fundraiser.story}
        </p>
      )}

      <div className="mt-6 rounded-xl bg-white p-4 shadow-card">
        <p className="font-body text-sm text-ink/60">Organized by</p>
        <p className="font-heading text-lg text-ink">
          {owner?.full_name ?? "Pet's Place member"}
        </p>
      </div>

      {donations && donations.length > 0 && (
        <div className="mt-6">
          <h2 className="font-heading text-xl text-ink">Recent donations</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {donations.map((d) => (
              <li
                key={d.id}
                className="flex justify-between rounded-lg bg-white px-4 py-2 shadow-card font-body text-sm"
              >
                <span>{d.donor_name || "Anonymous"}</span>
                <span className="font-semibold text-collar">
                  ${d.amount.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
