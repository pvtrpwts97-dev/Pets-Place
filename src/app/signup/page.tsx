"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { signUp, type AuthFormState } from "@/app/auth/actions";
import { SubmitButton } from "@/components/SubmitButton";

const initialState: AuthFormState = { error: null };

export default function SignUpPage() {
  const [state, formAction] = useFormState(signUp, initialState);

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12">
      <h1 className="font-heading text-3xl text-ink">Create your account</h1>
      <p className="mt-2 font-body text-sm text-ink/70">
        Verified profiles keep Pet&apos;s Place trustworthy. We just need a name,
        email, and phone number to get you posting.
      </p>

      <form action={formAction} className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Full name
          <input
            name="full_name"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
            placeholder="Jamie Rivera"
          />
        </label>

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
          Phone number
          <input
            name="phone"
            type="tel"
            required
            className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
            placeholder="(555) 123-4567"
          />
        </label>

        <label className="flex flex-col gap-1 font-body text-sm text-ink">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className="rounded-lg border border-purple/20 px-4 py-2 font-body focus:border-purple focus:outline-none"
            placeholder="At least 6 characters"
          />
        </label>

        {state.error && (
          <p className="rounded-lg bg-collar/10 px-4 py-2 font-body text-sm text-collar">
            {state.error}
          </p>
        )}

        <SubmitButton pendingText="Creating account...">
          Create account
        </SubmitButton>
      </form>

      <p className="mt-6 font-body text-sm text-ink/70">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-purple underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
