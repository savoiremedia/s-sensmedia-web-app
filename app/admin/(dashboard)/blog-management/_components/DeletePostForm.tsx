"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { deletePost } from "../_lib/actions";

/** Delete button for a blog row — deletes the post through a server action. */
export default function DeletePostForm({
  post,
}: {
  post: { id: string; title: string };
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [deleting, setDeleting] = useState(false);

  const onDelete = () => {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`))
      return;

    const formData = new FormData();
    formData.set("id", post.id);

    setDeleting(true);
    startTransition(async () => {
      try {
        const result = await deletePost(formData);
        if (result.ok) {
          toast.success("Post deleted", {
            description: `“${post.title}” was removed from the site.`,
          });
          router.refresh();
        } else {
          toast.error("Could not delete the post", {
            description: result.error,
          });
        }
      } catch {
        toast.error("Could not delete the post", {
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
      aria-label={`Delete ${post.title}`}
      className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-[#132B3F]/12 px-2.5 text-xs font-bold text-[#132B3F]/60 transition-colors hover:border-[#FF8A5C] hover:text-[#FF8A5C] disabled:opacity-50"
    >
      <Trash2 aria-hidden="true" className="size-4" />
    </button>
  );
}
