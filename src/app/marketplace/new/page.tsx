"use client";

import { useFormState } from "react-dom";
import { createListing, type ListingFormState } from "../actions";
import { SubmitButton } from "@/components/SubmitButton";
import { PhotoUploader } from "@/components/PhotoUploader";

const initialState: ListingFormState = { error: null };

export default function NewListingPage() {
  const [state, formAction] = useFormState(createListing, initialState);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-heading text-3xl text-ink">List an animal</h1>
      <p className="mt-2 font-body text-sm text-ink/60">
        Posting requires a verified profile. Fill in the details below.
      </p>

      <form action={formAction} className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Listing name
          <input
            name="name"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="Sunny the Golden Retriever"
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 font-body text-sm text-ink">
            Species
            <input
              name="species"
              required
              className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
              placeholder="Dog"
            />
          </label>
          <label className="flex flex-col gap-1 font-body text-sm text-ink">
            Breed
            <input
              name="breed"
              className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
              placeholder="Golden Retriever"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Price (USD)
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="800"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Location
          <input
            name="location_text"
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="West Palm Beach, FL"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Description
          <textarea
            name="description"
            rows={4}
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="Tell buyers about this animal..."
          />
        </label>

        <PhotoUploader folder="listings" label="Photos" />

        {state.error && (
          <p className="rounded-lg bg-collar/10 px-4 py-2 font-body text-sm text-collar">
            {state.error}
          </p>
        )}

        <SubmitButton pendingText="Posting..." className="self-start">
          Post listing
        </SubmitButton>
      </form>
    </div>
  );
}
