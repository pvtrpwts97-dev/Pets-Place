"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { signIn, type AuthFormState } from "@/app/auth/actions";
import { SubmitButton } from "@/components/SubmitButton";

const initialState: AuthFormState = { error: null };

export default function LoginPage() {
  const [state, formAction] = useFormState(signIn, initialState);

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12">
      <h1 className="font-heading text-3xl text-ink">Welcome back</h1>
      <p className="mt-2 font-body text-sm text-ink/70">
        Log in to post listings, flyers, fundraisers, and message other members.
      </p>

      <form action={formAction} className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Email
          <input
            name="email"
            type="email"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
            placeholder="you@example.com"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Password
          <input
            name="password"
            type="password"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
            placeholder="Your password"
          />
        </label>

        {state.error && (
          <p className="rounded-lg bg-collar/10 px-4 py-2 font-body text-sm text-collar">
            {state.error}
          </p>
        )}

        <SubmitButton pendingText="Logging in...">Log in</SubmitButton>
      </form>

      <p className="mt-6 font-body text-sm text-ink/70">
        Need an account?{" "}
        <Link href="/signup" className="font-semibold text-purple underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
