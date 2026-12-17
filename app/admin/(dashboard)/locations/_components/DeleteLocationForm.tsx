"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { deleteLocation } from "../_lib/actions";

/** Delete button for a location row — removes it (and its SEO rows) via a server action. */
export default function DeleteLocationForm({
  location,
}: {
  location: { id: string; name: string };
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [deleting, setDeleting] = useState(false);

  const onDelete = () => {
    if (
      !window.confirm(
        `Delete “${location.name}”? Its location pages and SEO settings will be removed. This cannot be undone.`,
      )
    )
      return;

    const formData = new FormData();
    formData.set("id", location.id);

    setDeleting(true);
    startTransition(async () => {
      try {
        const result = await deleteLocation(formData);
        if (result.ok) {
          toast.success("Location deleted", {
            description: `“${location.name}” was removed from the site.`,
          });
          router.refresh();
        } else {
          toast.error("Could not delete the location", {
            description: result.error,
          });
        }
      } catch {
        toast.error("Could not delete the location", {
          description: "Something went wrong. Please try again.",
        });
      } finally {
        setDeleting(false);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={pending || deleting}
      aria-label={`Delete ${location.name}`}
      className="inline-flex h-8 cursor-pointer items-center justify-center gap-1 rounded-lg border border-[#132B3F]/12 px-2.5 text-xs font-bold text-[#132B3F]/60 transition-colors hover:border-[#FF8A5C] hover:text-[#FF8A5C] disabled:opacity-50"
    >
      <Trash2 aria-hidden="true" className="size-4" />
    </button>
  );
}
