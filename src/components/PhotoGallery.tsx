"use client";

import { useState } from "react";

export function PhotoGallery({
  photos,
  alt,
}: {
  photos: string[];
  alt: string;
}) {
  const [expanded, setExpanded] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <div className="flex h-48 w-full items-center justify-center rounded-lg bg-purple/10 font-body text-sm text-ink/50">
        No photos yet
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        {photos.map((photo, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={photo}
            src={photo}
            alt={`${alt} photo ${i + 1}`}
            onClick={() => setExpanded(i)}
            className="h-32 w-full cursor-pointer rounded-lg object-cover transition hover:opacity-90"
          />
        ))}
      </div>

      {expanded !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          onClick={() => setExpanded(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[expanded]}
            alt={`${alt} photo ${expanded + 1}, expanded`}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </>
  );
}
