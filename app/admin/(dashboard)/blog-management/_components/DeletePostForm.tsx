"use client";

import { Trash2 } from "lucide-react";
import { deletePost } from "../_lib/actions";

/** Delete button for a blog row — submits the post id via a server action. */
export default function DeletePostForm({
  post,
}: {
  post: { id: string; title: string };
}) {
  return (
    <form
      action={deletePost}
      onSubmit={(event) => {
        if (!window.confirm("Delete this post?")) event.preventDefault();
      }}
      className="flex items-center gap-2"
    >
      <input type="hidden" name="id" defaultValue={post.id} />
      <button
        type="submit"
        aria-label={`Delete ${post.title}`}
        className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-[#132B3F]/12 px-2.5 text-xs font-bold text-[#132B3F]/60 transition-colors hover:border-[#FF8A5C] hover:text-[#FF8A5C]"
      >
        <Trash2 aria-hidden="true" className="size-4" />
      </button>
    </form>
  );
}
