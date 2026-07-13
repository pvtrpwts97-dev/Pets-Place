"use client";

import { useFormState } from "react-dom";
import { updateProfile } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";
import type { Profile } from "@/types/database";
import type { AuthFormState } from "@/app/auth/actions";

const initialState: AuthFormState = { error: null };

export function AccountForm({
  profile,
  email,
}: {
  profile: Profile | null;
  email: string;
}) {
  const [state, formAction] = useFormState(updateProfile, initialState);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-4">
      <label className="flex flex-col gap-1 font-body text-sm text-ink">
        Email
        <input
          value={email}
          disabled
          className="rounded-lg border border-purple/20 bg-lavender px-4 py-2 font-body text-ink/60"
        />
      </label>

      <label className="flex flex-col gap-1 font-body text-sm text-ink">
        Full name
        <input
          name="full_name"
          defaultValue={profile?.full_name ?? ""}
          required
          className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1 font-body text-sm text-ink">
        Phone number
        <input
          name="phone"
          type="tel"
          defaultValue={profile?.phone ?? ""}
          required
          className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
        />
      </label>

      {state.error && (
        <p className="rounded-lg bg-collar/10 px-4 py-2 font-body text-sm text-collar">
          {state.error}
        </p>
      )}

      <SubmitButton pendingText="Saving..." className="self-start">
        Save changes
      </SubmitButton>
    </form>
  );
}
