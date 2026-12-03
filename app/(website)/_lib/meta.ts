import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SITE_NAME = "S-Sense Media";
const OG_IMAGE = "/bg.webp";
const OG_IMAGE_ALT = "S-Sense Media — creative and digital marketing agency";

/** Build page-specific openGraph that merges with the layout-level defaults
 *  (siteName, type, images, locale). Only title/description/url need overriding. */
export function openGraphPage(opts: {
  title: string;
  description: string;
  url?: string;
  type?: "website" | "article";
  images?: Array<{ url: string; alt: string }>;
}): Metadata["openGraph"] {
  return {
    type: opts.type ?? "website",
    url: opts.url ? `${SITE_URL}${opts.url}` : SITE_URL,
    siteName: SITE_NAME,
    title: opts.title,
    description: opts.description,
    images: opts.images ?? [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
  };
}

/** Build page-specific twitter card that merges with layout defaults. */
export function twitterPage(opts: {
  title: string;
  description: string;
}): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title: opts.title,
    description: opts.description,
    images: [OG_IMAGE],
  };
}
