"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ListingFormState = {
  error: string | null;
};

export async function createListing(
  _prevState: ListingFormState,
  formData: FormData
): Promise<ListingFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to post a listing." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const species = String(formData.get("species") ?? "").trim();
  const breed = String(formData.get("breed") ?? "").trim() || null;
  const priceRaw = String(formData.get("price") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const locationText = String(formData.get("location_text") ?? "").trim() || null;
  const photosRaw = String(formData.get("photos") ?? "").trim();

  if (!name || !species) {
    return { error: "Listing name and species are required." };
  }

  const photos = photosRaw ? photosRaw.split(",").filter(Boolean) : [];
  const price = priceRaw ? Number(priceRaw) : null;

  const { data, error } = await supabase
    .from("listings")
    .insert({
      owner_id: user.id,
      name,
      species,
      breed,
      price,
      description,
      location_text: locationText,
      photos,
    })
    .select("id")
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/marketplace");
  redirect(`/marketplace/${data.id}`);
}
