import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PhotoGallery } from "@/components/PhotoGallery";
import type { LostFoundPost, Profile } from "@/types/database";

export default async function LostFoundDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: postData } = await supabase
    .from("lost_found_posts")
    .select("*")
    .eq("id", id)
    .single();
  const post = postData as LostFoundPost | null;

  if (!post) {
    notFound();
  }

  const { data: ownerData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", post.owner_id)
    .single();
  const owner = ownerData as Profile | null;

  return (
    <div className="mx-auto max-w-3xl">
      <span
        className={`inline-block rounded px-3 py-1 font-body text-xs font-bold uppercase tracking-wide text-white ${
          post.status === "lost" ? "bg-collar" : "bg-purple"
        }`}
      >
        {post.status}
      </span>

      <h1 className="mt-3 font-heading text-3xl text-ink">
        {post.animal_name ?? post.species}
      </h1>
      <p className="font-body text-ink/60">
        {post.breed_description ?? post.species}
        {post.area_text ? ` · ${post.area_text}` : ""}
        {post.date_occurred ? ` · ${post.date_occurred}` : ""}
      </p>

      <div className="mt-6">
        <PhotoGallery photos={post.photos} alt={post.animal_name ?? post.species} />
      </div>

      {post.notes && (
        <p className="mt-6 whitespace-pre-line font-body text-ink/80">
          {post.notes}
        </p>
      )}

      <div className="mt-6 rounded-xl bg-white p-4 shadow-card">
        <p className="font-body text-sm text-ink/60">Posted by</p>
        <p className="font-heading text-lg text-ink">
          {owner?.full_name ?? "Pet's Place member"}
        </p>
        {owner?.phone && (
          <p className="font-body text-sm text-ink/70">Contact: {owner.phone}</p>
        )}
      </div>
    </div>
  );
}
