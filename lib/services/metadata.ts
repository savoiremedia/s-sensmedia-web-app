import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "@/app/(website)/_lib/meta";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "./types";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";

/** Absolute URL for a site path (JSON-LD needs fully qualified URLs). */
export function absoluteSiteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Canonical path for a service page: base URL or the location variant. */
export function servicePagePath(
  def: ServiceDefinition,
  ctx: ServiceRenderContext,
): string {
  return ctx.location ? `${def.baseHref}/${ctx.location.slug}` : def.baseHref;
}

/** Page metadata built from admin-editable content. Location variants get a
 *  self-referencing canonical so each URL stands on its own for SEO. */
export function buildServiceMetadata(
  def: ServiceDefinition,
  content: ServicePageContent,
  ctx: ServiceRenderContext,
): Metadata {
  const url = servicePagePath(def, ctx);
  const { title, description, keywords } = content.seo;
  return {
    title,
    description,
    keywords,
    openGraph: openGraphPage({ title, description, url }),
    twitter: twitterPage({ title, description }),
    ...(ctx.location
      ? { alternates: { canonical: absoluteSiteUrl(url) } }
      : {}),
  };
}
