"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { ArrowLeft, ExternalLink, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import { savePost } from "../_lib/actions";
import {
  formSchema,
  htmlHasText,
  type PostFormValues,
  slugify,
  toLocalInput,
} from "../_lib/schema";
import CoverPreview from "./CoverPreview";
import PostEditor from "./PostEditor";
import TagInput from "./TagInput";

export type InitialPost = {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: PostFormValues["status"];
  publishedAt: string | null;
  categoryName: string | null;
  tags: string[];
  coverUrl: string | null;
  coverAlt: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  bodyHtml: string;
};

const inputCls =
  "h-11 w-full rounded-xl border border-[#132B3F]/12 bg-white px-3.5 text-sm text-[#132B3F] placeholder:text-[#132B3F]/40 focus:border-[#132B3F]/40 focus:ring-2 focus:ring-[#132B3F]/15 outline-none";
const areaCls = `${inputCls} h-auto py-2.5 leading-relaxed`;

const STATUS_LABEL: Record<PostFormValues["status"], string> = {
  draft: "Save draft",
  scheduled: "Schedule post",
  published: "Publish",
  archived: "Save changes",
};

export default function PostForm({
  initial,
  initialBody,
  categoryOptions,
  tagOptions = [],
}: {
  initial?: InitialPost;
  initialBody?: unknown[];
  categoryOptions: string[];
  /** Existing tag names, offered as a dropdown. */
  tagOptions?: string[];
}) {
  const router = useRouter();
  const editing = Boolean(initial);

  const form = useForm<PostFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initial?.title ?? "",
      slug: initial?.slug ?? "",
      description: initial?.description ?? "",
      status: initial?.status ?? "draft",
      publishedAt:
        initial?.status === "scheduled"
          ? toLocalInput(initial?.publishedAt)
          : "",
      categoryName: initial?.categoryName ?? "",
      tags: initial?.tags ?? [],
      coverUrl: initial?.coverUrl ?? "",
      coverAlt: initial?.coverAlt ?? "",
      metaTitle: initial?.metaTitle ?? "",
      metaDescription: initial?.metaDescription ?? "",
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const title = watch("title");
  const status = watch("status");
  const tags = watch("tags");
  const coverUrl = watch("coverUrl") ?? "";
  const coverAlt = watch("coverAlt") ?? "";

  // Body lives in refs: the editor updates on every keystroke and we don't
  // want a form re-render per character.
  const bodyRef = useRef<unknown[]>(initialBody ?? []);
  const htmlRef = useRef(initial?.bodyHtml ?? "");
  const [bodyError, setBodyError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  // Auto-slug from the title until the editor touches the slug field.
  const [slugTouched, setSlugTouched] = useState(editing);
  useEffect(() => {
    if (slugTouched) return;
    setValue("slug", slugify(title), { shouldValidate: true });
  }, [title, slugTouched, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);

    if (!htmlHasText(htmlRef.current)) {
      setBodyError("The post body is empty — write something first.");
      toast.error("The post body is empty", {
        description: "Write something first, then save the post.",
      });
      return;
    }
    setBodyError(null);

    const result = await savePost({
      ...values,
      // datetime-local is a wall-clock string; convert to an absolute instant
      // so the server never guesses the editor's timezone.
      publishedAt:
        values.status === "scheduled" && values.publishedAt
          ? new Date(values.publishedAt).toISOString()
          : values.publishedAt,
      id: initial?.id ?? null,
      body: bodyRef.current,
      bodyHtml: htmlRef.current,
    });

    if (!result.ok) {
      setServerError(result.error);
      toast.error("Could not save the post", {
        description: result.error,
      });
      return;
    }

    if (editing) {
      toast.success("Post saved", {
        description: "The public site revalidates automatically.",
      });
      router.refresh();
    } else {
      toast.success("Post created", {
        description: `Live at /blogs/${result.slug}`,
      });
      router.push(`/admin/blog-management/${result.id}`);
      router.refresh();
    }
  });

  const saving = isSubmitting;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-6">
      {serverError && (
        <p
          role="alert"
          className="rounded-xl border border-[#FF8A5C]/40 bg-[#FF8A5C]/10 px-4 py-3 text-sm font-bold text-[#A8431B]"
        >
          {serverError}
        </p>
      )}

      <div className=" grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* ── Main column ─────────────────────────────── */}
        <div className="grid content-start gap-5">
          <FormField
            id="post-title"
            label="Title"
            required
            error={errors.title?.message}
          >
            <input
              id="post-title"
              type="text"
              placeholder="e.g. How we plan a campaign end-to-end"
              className={inputCls}
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
          </FormField>

          <FormField
            id="post-slug"
            label="Slug"
            required
            error={errors.slug?.message}
          >
            <div className="flex items-center gap-2">
              <input
                id="post-slug"
                type="text"
                placeholder="how-we-plan-a-campaign"
                className={inputCls}
                aria-invalid={Boolean(errors.slug)}
                {...register("slug", {
                  onChange: () => setSlugTouched(true),
                })}
              />
            </div>
            <p className="text-xs text-[#132B3F]/50">
              Public URL:{" "}
              <span className="font-semibold text-[#132B3F]">
                /blogs/{watch("slug") || "…"}
              </span>
            </p>
          </FormField>

          <FormField
            id="post-description"
            label="Description"
            required
            error={errors.description?.message}
          >
            <textarea
              id="post-description"
              rows={3}
              placeholder="One or two sentences shown in listings and search results."
              className={areaCls}
              aria-invalid={Boolean(errors.description)}
              {...register("description")}
            />
          </FormField>

          <div className="grid gap-2">
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase">
              Body <span className="text-[#FF8A5C]">*</span>
            </p>
            <PostEditor
              initialBody={initialBody}
              onBodyChange={(body, html) => {
                bodyRef.current = body;
                htmlRef.current = html;
                if (bodyError && htmlHasText(html)) setBodyError(null);
              }}
            />
            {bodyError && (
              <p role="alert" className="text-xs font-semibold text-[#FF8A5C]">
                {bodyError}
              </p>
            )}
          </div>

          <FormField
            id="post-cover-url"
            label="Image URL"
            error={errors.coverUrl?.message}
          >
            <input
              id="post-cover-url"
              type="url"
              placeholder="https://images.unsplash.com/photo-…"
              className={inputCls}
              {...register("coverUrl")}
            />
            <p className="text-xs text-[#132B3F]/50">
              Paste any hosted image URL — Unsplash, a CDN, a Supabase public
              URL.
            </p>
          </FormField>

          <div className="grid gap-3">
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase">
              Cover image
            </p>

            <CoverPreview
              url={coverUrl}
              alt={coverAlt}
              onClear={() => {
                setValue("coverUrl", "", { shouldDirty: true });
                setValue("coverAlt", "", { shouldDirty: true });
              }}
            />

            <FormField
              id="post-cover-alt"
              label="Alt text"
              error={errors.coverAlt?.message}
            >
              <input
                id="post-cover-alt"
                type="text"
                maxLength={160}
                placeholder="Describe the cover image"
                className={inputCls}
                {...register("coverAlt")}
              />
            </FormField>
          </div>
        </div>

        {/* ── Settings column ─────────────────────────── */}
        <div className="grid h-fit content-start gap-5 self-start rounded-3xl border border-[#132B3F]/8 bg-white p-5 lg:sticky lg:top-6  lg:overflow-y-auto">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase">
              Publish
            </p>
            <Link
              href="/admin/blog-management"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#132B3F]/60 hover:text-[#132B3F]"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              All posts
            </Link>
          </div>

          <FormField
            id="post-status"
            label="Status"
            required
            error={errors.status?.message}
          >
            <select
              id="post-status"
              className={inputCls}
              {...register("status")}
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </FormField>

          {status === "scheduled" && (
            <FormField
              id="post-published-at"
              label="Publish date & time"
              required
              error={errors.publishedAt?.message}
            >
              <input
                id="post-published-at"
                type="datetime-local"
                className={inputCls}
                aria-invalid={Boolean(errors.publishedAt)}
                {...register("publishedAt")}
              />
            </FormField>
          )}

          <FormField
            id="post-category"
            label="Category"
            error={errors.categoryName?.message}
          >
            <input
              id="post-category"
              type="text"
              list="category-options"
              placeholder="e.g. Strategy"
              className={inputCls}
              {...register("categoryName")}
            />
            <datalist id="category-options">
              {categoryOptions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </FormField>

          <div className="grid gap-2">
            <p className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase">
              Tags
            </p>
            <TagInput
              value={tags}
              onChange={(next) => setValue("tags", next, { shouldDirty: true })}
              suggestions={tagOptions}
            />
            {errors.tags && (
              <p role="alert" className="text-xs font-semibold text-[#FF8A5C]">
                {errors.tags.message}
              </p>
            )}
          </div>

          <FormField
            id="post-meta-title"
            label="Meta title"
            error={errors.metaTitle?.message}
          >
            <input
              id="post-meta-title"
              type="text"
              maxLength={70}
              placeholder="Defaults to the post title"
              className={inputCls}
              {...register("metaTitle")}
            />
          </FormField>

          <FormField
            id="post-meta-description"
            label="Meta description"
            error={errors.metaDescription?.message}
          >
            <textarea
              id="post-meta-description"
              rows={3}
              maxLength={170}
              placeholder="Defaults to the post description"
              className={areaCls}
              {...register("metaDescription")}
            />
          </FormField>

          <div className="grid gap-2 border-t border-[#132B3F]/10 pt-4">
            <button
              type="submit"
              disabled={saving}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold tracking-[0.1em] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:opacity-60",
                status === "published"
                  ? "bg-[#FF8A5C] text-[#132B3F] hover:bg-[#FFD84D]"
                  : "bg-[#132B3F] text-[#FFF4DE] hover:bg-[#FF8A5C] hover:text-[#132B3F]",
              )}
            >
              {saving ? (
                <Loader2
                  aria-hidden="true"
                  className="size-4 animate-spin motion-reduce:animate-none"
                />
              ) : (
                <Save aria-hidden="true" className="size-4" />
              )}
              {saving ? "Saving…" : STATUS_LABEL[status]}
            </button>

            {initial?.status === "published" && initial.slug && (
              <Link
                href={`/blogs/${initial.slug}`}
                target="_blank"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#132B3F]/15 text-sm font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
              >
                <ExternalLink aria-hidden="true" className="size-4" />
                View live post
              </Link>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
