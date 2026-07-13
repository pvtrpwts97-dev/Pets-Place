"use client";

import { useFormState } from "react-dom";
import { createFundraiser, type FundraiserFormState } from "../actions";
import { SubmitButton } from "@/components/SubmitButton";
import { PhotoUploader } from "@/components/PhotoUploader";

const initialState: FundraiserFormState = { error: null };

export default function NewFundraiserPage() {
  const [state, formAction] = useFormState(createFundraiser, initialState);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-heading text-3xl text-ink">Start a fundraiser</h1>
      <p className="mt-2 font-body text-sm text-ink/60">
        Note: donations in this milestone are simulated — no real payments are
        processed yet.
      </p>

      <form action={formAction} className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Animal name
          <input
            name="animal_name"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="Biscuit"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Clinic / hospital name
          <input
            name="clinic_name"
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="West Palm Animal Hospital"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Goal amount (USD)
          <input
            name="goal_amount"
            type="number"
            min="1"
            step="0.01"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="2500"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Story
          <textarea
            name="story"
            rows={5}
            className="rounded-lg border border-purple/20 px-4 py-2 focus:border-purple focus:outline-none"
            placeholder="Tell donors what happened and why help is needed"
          />
        </label>

        <PhotoUploader folder="fundraisers" label="Photos" />

        {state.error && (
          <p className="rounded-lg bg-collar/10 px-4 py-2 font-body text-sm text-collar">
            {state.error}
          </p>
        )}

        <SubmitButton pendingText="Posting..." className="self-start">
          Start fundraiser
        </SubmitButton>
      </form>
    </div>
  );
}
