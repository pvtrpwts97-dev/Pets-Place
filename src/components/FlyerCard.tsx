import Link from "next/link";
import type { LostFoundPost } from "@/types/database";

export function FlyerCard({
  post,
  tilt = -1,
}: {
  post: LostFoundPost;
  tilt?: number;
}) {
  return (
    <Link
      href={`/lost-found/${post.id}`}
      className="flyer-card block p-4"
      style={{ "--flyer-tilt": `${tilt}deg` } as React.CSSProperties}
    >
      <span
        className={`inline-block rounded px-2 py-0.5 font-body text-xs font-bold uppercase tracking-wide text-white ${
          post.status === "lost" ? "bg-collar" : "bg-purple"
        }`}
      >
        {post.status}
      </span>

      <div className="mt-2 h-32 w-full overflow-hidden rounded bg-ink/5">
        {post.photos[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.photos[0]}
            alt={post.animal_name ?? post.species}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-body text-xs text-ink/40">
            No photo
          </div>
        )}
      </div>

      <h3 className="mt-2 font-heading text-lg text-ink">
        {post.animal_name ?? post.species}
      </h3>
      <p className="font-body text-sm text-ink/60">
        {post.breed_description ?? post.species}
      </p>
      {post.area_text && (
        <p className="mt-1 font-body text-xs text-ink/50">{post.area_text}</p>
      )}
    </Link>
  );
}
