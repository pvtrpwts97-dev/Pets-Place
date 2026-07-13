import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";
import { AccountForm } from "./AccountForm";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profileData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();
  const profile = profileData as Profile | null;

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="font-heading text-3xl text-ink">Your profile</h1>
      <p className="mt-2 font-body text-sm text-ink/70">
        This is the verified profile buyers and sellers see attached to your
        posts.
      </p>

      <div className="mt-6 flex items-center gap-2 font-body text-sm">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${
            profile?.verified ? "bg-green-600" : "bg-ink/30"
          }`}
        />
        {profile?.verified ? "Verified profile" : "Not yet verified"}
      </div>

      <AccountForm profile={profile ?? null} email={user.email ?? ""} />
    </div>
  );
}
