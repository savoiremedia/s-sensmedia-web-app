import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { loadLocationServicePage } from "@/lib/services/load";
import { buildServiceMetadata } from "@/lib/services/metadata";
import { getServiceDefinitionByRoute } from "@/lib/services/registry";
import type {
  ServiceDefinition,
  ServiceLocation,
  ServicePageContent,
} from "@/lib/services/types";
import { BASE_LOCATION_SLUG } from "@/lib/services/types";

type Params = Promise<{
  category: string;
  service: string;
  location: string;
}>;

/**
 * DB-backed location variant: unknown service, unknown location, or an
 * unpublished page all answer 404 (draft content never leaks). Blocking
 * route, same as `blogs/[slug]` — `notFound()` must run before the shell.
 */
export const instant = false;

type ResolvedLocationPage = {
  definition: ServiceDefinition;
  location: ServiceLocation;
  content: ServicePageContent;
};

async function resolvePage(
  params: Params,
): Promise<ResolvedLocationPage | undefined> {
  const { category, service, location: locationSlug } = await params;
  const definition = getServiceDefinitionByRoute(category, service);
  if (!definition) return undefined;
  if (locationSlug === BASE_LOCATION_SLUG) {
    // The base URL already serves this location — never duplicate it.
    permanentRedirect(definition.baseHref);
  }
  const page = await loadLocationServicePage(definition, locationSlug);
  if (!page) return undefined;
  return { definition, location: page.location, content: page.content };
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const resolved = await resolvePage(params);
  if (!resolved) notFound();
  return buildServiceMetadata(resolved.definition, resolved.content, {
    location: resolved.location,
  });
}

export default async function ServiceLocationPage({
  params,
}: {
  params: Params;
}) {
  const resolved = await resolvePage(params);
  if (!resolved) notFound();
  return (
    <>
      {resolved.definition.render(resolved.content, {
        location: resolved.location,
      })}
    </>
  );
}
