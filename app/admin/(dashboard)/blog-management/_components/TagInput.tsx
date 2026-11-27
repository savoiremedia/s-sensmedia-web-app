"use client";

import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

const MAX_TAGS = 10;

/**
 * Chip input for tags: Enter or comma adds, × removes. Existing tags from the
 * database are offered in a dropdown so the published site can filter by a
 * consistent tag vocabulary.
 */
export default function TagInput({
  value,
  onChange,
  suggestions = [],
}: {
  value: string[];
  onChange: (tags: string[]) => void;
  /** Tag names already used on the site. */
  suggestions?: string[];
}) {
  const [draft, setDraft] = useState("");

  function add(raw: string) {
    const tag = raw.trim().replace(/,+$/, "");
    if (!tag) return;
    if (value.length >= MAX_TAGS) return;
    if (value.some((existing) => existing.toLowerCase() === tag.toLowerCase()))
      return;
    onChange([...value, tag]);
    setDraft("");
  }

  function remove(tag: string) {
    onChange(value.filter((existing) => existing !== tag));
  }

  const available = suggestions.filter(
    (suggestion) =>
      !value.some(
        (existing) => existing.toLowerCase() === suggestion.toLowerCase(),
      ),
  );

  return (
    <div className="rounded-xl border border-[#132B3F]/12 bg-white p-2.5">
      {value.length > 0 && (
        <ul className="mb-2 flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-[#132B3F]/8 py-1 pr-1.5 pl-2.5 text-xs font-bold text-[#132B3F]"
            >
              {tag}
              <button
                type="button"
                onClick={() => remove(tag)}
                aria-label={`Remove tag ${tag}`}
                className="rounded-full p-0.5 text-[#132B3F]/50 transition-colors hover:bg-[#132B3F]/10 hover:text-[#132B3F]"
              >
                <X aria-hidden="true" className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {available.length > 0 && (
        <div className="relative mb-2">
          <label htmlFor="tag-select" className="sr-only">
            Pick an existing tag
          </label>
          <select
            id="tag-select"
            value=""
            onChange={(event) => {
              if (event.target.value) add(event.target.value);
            }}
            disabled={value.length >= MAX_TAGS}
            className="h-8 w-full appearance-none rounded-lg border border-[#132B3F]/12 bg-[#132B3F]/4 pr-8 pl-2.5 text-xs font-bold text-[#132B3F] outline-none transition-colors hover:border-[#132B3F]/30 focus-visible:ring-2 focus-visible:ring-[#132B3F]/25 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="">Pick an existing tag…</option>
            {available.map((suggestion) => (
              <option key={suggestion} value={suggestion}>
                {suggestion}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-[#132B3F]/50"
          />
        </div>
      )}

      <label htmlFor="tag-input" className="sr-only">
        Add a tag
      </label>
      <input
        id="tag-input"
        type="text"
        value={draft}
        disabled={value.length >= MAX_TAGS}
        placeholder={
          value.length >= MAX_TAGS
            ? "Tag limit reached"
            : "Add a new tag and press Enter"
        }
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            add(draft);
          } else if (event.key === "Backspace" && !draft && value.length > 0) {
            remove(value[value.length - 1]);
          }
        }}
        onBlur={() => add(draft)}
        className="h-7 w-full bg-transparent px-1 text-sm text-[#132B3F] outline-none placeholder:text-[#132B3F]/40 disabled:cursor-not-allowed"
      />
      <p className="mt-1 px-1 text-[0.68rem] text-[#132B3F]/45">
        {value.length}/{MAX_TAGS} tags
      </p>
    </div>
  );
}
