"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type FundraiserFormState = {
  error: string | null;
};

export async function createFundraiser(
  _prevState: FundraiserFormState,
  formData: FormData
): Promise<FundraiserFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to start a fundraiser." };
  }

  const animalName = String(formData.get("animal_name") ?? "").trim();
  const story = String(formData.get("story") ?? "").trim() || null;
  const clinicName = String(formData.get("clinic_name") ?? "").trim() || null;
  const goalRaw = String(formData.get("goal_amount") ?? "").trim();
  const photosRaw = String(formData.get("photos") ?? "").trim();

  if (!animalName || !goalRaw) {
    return { error: "Animal name and goal amount are required." };
  }

  const goalAmount = Number(goalRaw);
  if (!Number.isFinite(goalAmount) || goalAmount <= 0) {
    return { error: "Goal amount must be a positive number." };
  }

  const photos = photosRaw ? photosRaw.split(",").filter(Boolean) : [];

  const { data, error } = await supabase
    .from("fundraisers")
    .insert({
      owner_id: user.id,
      animal_name: animalName,
      story,
      clinic_name: clinicName,
      goal_amount: goalAmount,
      photos,
    })
    .select("id")
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/fundraisers");
  redirect(`/fundraisers/${data.id}`);
}

export type DonationFormState = {
  error: string | null;
};

// Donations are simulated in this milestone — no real payment processor is
// wired up yet. This just records the pledge and bumps the total raised.
export async function donate(
  _prevState: DonationFormState,
  formData: FormData
): Promise<DonationFormState> {
  const fundraiserId = String(formData.get("fundraiser_id") ?? "");
  const amountRaw = String(formData.get("amount") ?? "").trim();
  const donorName = String(formData.get("donor_name") ?? "").trim() || null;

  const amount = Number(amountRaw);
  if (!Number.isFinite(amount) || amount <= 0) {
    return { error: "Enter a donation amount greater than zero." };
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("add_donation", {
    p_fundraiser_id: fundraiserId,
    p_amount: amount,
    p_donor_name: donorName,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/fundraisers/${fundraiserId}`);
  revalidatePath("/fundraisers");
  return { error: null };
}
