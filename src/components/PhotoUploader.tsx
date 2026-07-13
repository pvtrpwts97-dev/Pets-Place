"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * Uploads selected images straight to the Supabase "photos" storage bucket
 * from the browser, then exposes the resulting public URLs through a hidden
 * input (name="photos") so they travel along with the rest of a normal
 * <form action={serverAction}> submission.
 */
export function PhotoUploader({
  folder,
  name = "photos",
  label = "Photos",
}: {
  folder: string;
  name?: string;
  label?: string;
}) {
  const [urls, setUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    const supabase = createClient();
    const newUrls: string[] = [];

    for (const file of Array.from(files)) {
      const path = `${folder}/${crypto.randomUUID()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("photos")
        .upload(path, file);

      if (uploadError) {
        setError(uploadError.message);
        continue;
      }

      const { data } = supabase.storage.from("photos").getPublicUrl(path);
      newUrls.push(data.publicUrl);
    }

    setUrls((prev) => [...prev, ...newUrls]);
    setUploading(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="font-body text-sm text-ink">{label}</label>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        className="font-body text-sm"
      />
      {uploading && (
        <p className="font-body text-xs text-ink/60">Uploading...</p>
      )}
      {error && <p className="font-body text-xs text-collar">{error}</p>}

      {urls.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {urls.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={url}
              src={url}
              alt=""
              className="h-20 w-20 rounded-lg object-cover"
            />
          ))}
        </div>
      )}

      {/* Carries the uploaded URLs into the surrounding server action form */}
      <input type="hidden" name={name} value={urls.join(",")} />
    </div>
  );
}
