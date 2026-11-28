import "server-only";

import sanitizeHtml, { type IOptions } from "sanitize-html";

/**
 * HTML allow-list for editor-authored post bodies.
 *
 * This replaces `isomorphic-dompurify`, which pulled `jsdom` (and the ESM-only
 * `@exodus/bytes` package) into the server bundle. `jsdom` cannot be
 * `require()`d on Vercel's Node runtime, so every page that touched the
 * sanitizer crashed with `ERR_REQUIRE_ESM` in production while working fine
 * on the local Node 24 runtime. `sanitize-html` is plain CommonJS and has no
 * DOM dependency.
 */
const ALLOWED_TAGS = [
  "p",
  "br",
  "hr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "del",
  "mark",
  "small",
  "sub",
  "sup",
  "ul",
  "ol",
  "li",
  "blockquote",
  "pre",
  "code",
  "kbd",
  "a",
  "img",
  "figure",
  "figcaption",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "span",
  "div",
];

const OPTIONS: IOptions = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: {
    // `class` is always allowed by sanitize-html; `data-*` keeps the BlockNote
    // check-list markup intact.
    "*": ["id", "data-*"],
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height"],
    td: ["colspan", "rowspan"],
    th: ["colspan", "rowspan", "scope"],
    code: ["class"],
  },
  // No `javascript:`, `data:` or `file:` URLs outside of inline images.
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https", "data"] },
  allowedSchemesAppliedToAttributes: ["href", "src", "cite"],
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  enforceHtmlBoundary: false,
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs:
        attribs.target === "_blank"
          ? { ...attribs, rel: "noopener noreferrer" }
          : attribs,
    }),
  },
};

/** Strips scripts, event handlers and unsafe URLs from post body HTML. */
export function sanitizePostHtml(html: string | null | undefined): string {
  if (!html) return "";
  return sanitizeHtml(html, OPTIONS);
}
