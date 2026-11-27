"use client";

import { ImageOff, X } from "lucide-react";

/**
 * Cover preview for a hosted image URL. We deliberately use a plain <img>
 * instead of next/image: the URL can point at any host (Unsplash, a CDN, a
 * Supabase public URL…) and next/image would need every host allow-listed.
 */
export default function CoverPreview({
  url,
  alt,
  onClear,
}: {
  url: string;
  alt: string;
  onClear: () => void;
}) {
  if (!url) {
    return (
      <div className="grid aspect-[16/9] w-full place-items-center gap-2 rounded-2xl border border-dashed border-[#132B3F]/25 bg-[#132B3F]/4 text-[#132B3F]/60">
        <ImageOff aria-hidden="true" className="size-6" strokeWidth={1.75} />
        <span className="text-sm font-bold">No cover image</span>
        <span className="text-xs">
          Paste a hosted image URL below — Unsplash or any image host works.
        </span>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#132B3F]/12 bg-[#132B3F]/5">
      <div className="relative aspect-[16/9] w-full">
        {/* Plain <img>: the URL host is arbitrary, so next/image's allow-list
            would reject it. */}
        {/* biome-ignore lint/performance/noImgElement: arbitrary remote hosts cannot use next/image */}
        <img
          src={url}
          alt={alt || "Cover image preview"}
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-[#132B3F]/10 bg-white px-3 py-2">
        <p className="truncate text-xs text-[#132B3F]/50">{url}</p>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#132B3F]/12 px-2.5 text-xs font-bold text-[#132B3F]/60 transition-colors hover:border-[#FF8A5C] hover:text-[#FF8A5C]"
        >
          <X aria-hidden="true" className="size-4" />
          Remove
        </button>
      </div>
    </div>
  );
}
