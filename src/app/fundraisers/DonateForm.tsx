"use client";

import { useFormState } from "react-dom";
import { donate, type DonationFormState } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";

const initialState: DonationFormState = { error: null };

export function DonateForm({ fundraiserId }: { fundraiserId: string }) {
  const [state, formAction] = useFormState(donate, initialState);

  return (
    <form action={formAction} className="mt-4 flex flex-wrap items-end gap-3">
      <input type="hidden" name="fundraiser_id" value={fundraiserId} />

      <label className="flex flex-col gap-1 font-body text-sm text-ink">
        Your name (optional)
        <input
          name="donor_name"
          className="rounded-lg border border-purple/20 px-3 py-2 focus:border-purple focus:outline-none"
          placeholder="Anonymous"
        />
      </label>

      <label className="flex flex-col gap-1 font-body text-sm text-ink">
        Amount (USD)
        <input
          name="amount"
          type="number"
          min="1"
          step="0.01"
          required
          className="w-32 rounded-lg border border-purple/20 px-3 py-2 focus:border-purple focus:outline-none"
          placeholder="25"
        />
      </label>

      <SubmitButton pendingText="Donating...">Donate (simulated)</SubmitButton>

      {state.error && (
        <p className="w-full font-body text-sm text-collar">{state.error}</p>
      )}
    </form>
  );
}
