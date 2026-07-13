import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { FlyerCard } from "@/components/FlyerCard";
import type { LostFoundPost } from "@/types/database";

export default async function LostFoundPage() {
  const supabase = await createClient();
  const { data: posts, error } = await supabase
    .from("lost_found_posts")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<LostFoundPost[]>();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-ink">Lost &amp; Found</h1>
          <p className="font-body text-sm text-ink/60">
            Flyers posted by the community for lost or found animals.
          </p>
        </div>
        <Link
          href="/lost-found/new"
          className="rounded-full bg-collar px-5 py-2.5 font-body text-sm font-semibold text-lavender hover:brightness-110"
        >
          + Post a flyer
        </Link>
      </div>

      {error && (
        <p className="mt-6 font-body text-sm text-collar">{error.message}</p>
      )}

      <div className="corkboard mt-8 grid grid-cols-1 gap-8 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts && posts.length === 0 && (
          <p className="col-span-full font-body text-ink/80">
            No flyers posted yet.
          </p>
        )}
        {posts?.map((post, i) => (
          <FlyerCard key={post.id} post={post} tilt={(i % 2 === 0 ? -1 : 1) * 1.5} />
        ))}
      </div>
    </div>
  );
}
