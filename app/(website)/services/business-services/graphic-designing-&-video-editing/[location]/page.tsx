import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/lib/constant/services";
import {
  buildLocationMetadata,
  getLocationPageData,
  getLocationSlugsForService,
} from "@/lib/locations/public";
import ServicePage from "../_components/ServicePage";

/** Blocks on the location lookup so an unknown slug answers 404, not 200. */
export const instant = false;

type Params = Promise<{ location: string }>;

const SERVICE = getService("graphic-designing-&-video-editing");

async function resolve(locationSlug: string) {
  if (!SERVICE) return undefined;
  try {
    return await getLocationPageData(SERVICE.slug, locationSlug);
  } catch {
    // Unreachable database → 404 instead of a 500.
    return undefined;
  }
}

export async function generateStaticParams() {
  if (!SERVICE) return [];
  try {
    const slugs = await getLocationSlugsForService(SERVICE.slug);
    return slugs.map((location) => ({ location }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { location } = await params;
  const data = await resolve(location);
  if (!data || !SERVICE) notFound();

  return buildLocationMetadata({
    service: SERVICE,
    locationName: data.name,
    locationSlug: data.slug,
    seo: data.seo,
  });
}

export default async function GraphicDesigningAndVideoEditingLocation({
  params,
}: {
  params: Params;
}) {
  const { location } = await params;
  const data = await resolve(location);
  if (!data) notFound();

  return <ServicePage location={data.name} locationSlug={data.slug} />;
}
