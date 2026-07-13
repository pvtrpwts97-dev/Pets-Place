"use client";

import { signOut } from "@/app/auth/actions";

export function SignOutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="font-body text-sm text-ink/70 underline hover:text-ink"
      >
        Log out
      </button>
    </form>
  );
}
