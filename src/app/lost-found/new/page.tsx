"use client";

import { useFormState } from "react-dom";
import { createLostFoundPost, type LostFoundFormState } from "../actions";
import { SubmitButton } from "@/components/SubmitButton";
import { PhotoUploader } from "@/components/PhotoUploader";

const initialState: LostFoundFormState = { error: null };

export default function NewLostFoundPage() {
  const [state, formAction] = useFormState(createLostFoundPost, initialState);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-heading text-3xl text-ink">Post a flyer</h1>
      <p className="mt-2 font-body text-sm text-ink/60">
        Let the community know about a lost or found animal.
      </p>

      <form action={formAction} className="mt-8 flex flex-col gap-4">
        <fieldset className="flex gap-4 font-body text-sm text-ink">
          <label className="flex items-center gap-2">
            <input type="radio" name="status" value="lost" defaultChecked required />
            Lost
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="status" value="found" required />
            Found
          </label>
        </fieldset>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 font-body text-sm text-ink">
            Species
            <input
              name="species"
              required
              className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
              placeholder="Cat"
            />
          </label>
          <label className="flex flex-col gap-1 font-body text-sm text-ink">
            Animal name (if known)
            <input
              name="animal_name"
              className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
              placeholder="Mochi"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Breed / description
          <input
            name="breed_description"
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="Gray tabby, white paws"
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 font-body text-sm text-ink">
            Area / location
            <input
              name="area_text"
              className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
              placeholder="Near Currie Park"
            />
          </label>
          <label className="flex flex-col gap-1 font-body text-sm text-ink">
            Date
            <input
              name="date_occurred"
              type="date"
              className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Notes
          <textarea
            name="notes"
            rows={4}
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="Anything else that could help identify or locate the animal"
          />
        </label>

        <PhotoUploader folder="lost-found" label="Photos" />

        {state.error && (
          <p className="rounded-lg bg-collar/10 px-4 py-2 font-body text-sm text-collar">
            {state.error}
          </p>
        )}

        <SubmitButton pendingText="Posting..." className="self-start">
          Post flyer
        </SubmitButton>
      </form>
    </div>
  );
}
