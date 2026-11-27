"use client";

import { FolderOpen } from "lucide-react";

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-border bg-muted/20 p-12 text-center">
      <FolderOpen className="mx-auto size-12 text-muted-foreground/60" />
      <p className="mt-4 text-lg font-bold">
        No case studies found in this category.
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Try selecting a different filter above to explore our work archive.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex cursor-pointer items-center rounded-full bg-[#132B3F] px-5 py-2.5 text-xs font-bold text-white uppercase tracking-wider hover:bg-primary"
      >
        Show All Case Studies
      </button>
    </div>
  );
}
