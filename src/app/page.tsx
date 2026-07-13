import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function HomePage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Logo size={88} />
      <h1 className="mt-6 font-heading text-4xl text-ink">Pet&apos;s Place</h1>
      <p className="mt-3 max-w-md font-body text-ink/70">
        A community marketplace for animals — browse listings, post a lost or
        found flyer, or help fund a surgery.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/marketplace"
          className="rounded-full bg-purple px-6 py-2.5 font-body font-semibold text-lavender hover:brightness-110"
        >
          Browse the Marketplace
        </Link>
        <Link
          href="/signup"
          className="rounded-full border border-purple px-6 py-2.5 font-body font-semibold text-purple hover:bg-purple/10"
        >
          Sign up
        </Link>
      </div>
    </div>
  );
}
