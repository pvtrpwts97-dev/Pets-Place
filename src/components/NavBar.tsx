import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "./Logo";
import { SignOutButton } from "./SignOutButton";

const tabs = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/lost-found", label: "Lost & Found" },
  { href: "/fundraisers", label: "Fund a Surgery" },
  { href: "/messages", label: "Messages" },
];

export async function NavBar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-purple/10 bg-lavender/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
        <Link href="/marketplace" className="flex items-center gap-2">
          <Logo size={36} />
          <span className="font-heading text-xl text-ink">Pet&apos;s Place</span>
        </Link>

        <nav className="flex flex-1 flex-wrap gap-1 font-body text-sm">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className="rounded-full px-3 py-1.5 text-ink/80 transition hover:bg-purple/10 hover:text-ink"
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                href="/account"
                className="font-body text-sm text-ink/80 hover:text-ink"
              >
                Account
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="font-body text-sm text-ink/80 hover:text-ink"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-purple px-4 py-1.5 font-body text-sm font-semibold text-lavender hover:brightness-110"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
