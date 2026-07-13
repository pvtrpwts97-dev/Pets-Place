"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type LostFoundFormState = {
  error: string | null;
};

export async function createLostFoundPost(
  _prevState: LostFoundFormState,
  formData: FormData
): Promise<LostFoundFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to post a flyer." };
  }

  const status = String(formData.get("status") ?? "");
  const species = String(formData.get("species") ?? "").trim();
  const animalName = String(formData.get("animal_name") ?? "").trim() || null;
  const breedDescription =
    String(formData.get("breed_description") ?? "").trim() || null;
  const areaText = String(formData.get("area_text") ?? "").trim() || null;
  const dateOccurred = String(formData.get("date_occurred") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;
  const photosRaw = String(formData.get("photos") ?? "").trim();

  if (status !== "lost" && status !== "found") {
    return { error: "Choose whether this animal was lost or found." };
  }
  if (!species) {
    return { error: "Species is required." };
  }

  const photos = photosRaw ? photosRaw.split(",").filter(Boolean) : [];

  const { data, error } = await supabase
    .from("lost_found_posts")
    .insert({
      owner_id: user.id,
      status,
      species,
      animal_name: animalName,
      breed_description: breedDescription,
      area_text: areaText,
      date_occurred: dateOccurred,
      notes,
      photos,
    })
    .select("id")
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/lost-found");
  redirect(`/lost-found/${data.id}`);
}
