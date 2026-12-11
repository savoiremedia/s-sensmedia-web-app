import type { Metadata } from "next";
import { loadBaseServiceContent } from "@/lib/services/load";
import { buildServiceMetadata } from "@/lib/services/metadata";
import { getServiceDefinition } from "@/lib/services/registry";

/** DB-backed: allow blocking so `notFound`/content resolve before the shell. */
export const instant = false;

const definition = getServiceDefinition(
  "web-services/search-engine-optimization",
);

async function resolveContent() {
  return loadBaseServiceContent(definition);
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await resolveContent();
  return buildServiceMetadata(definition, content, { location: null });
}

export default async function SearchEngineOptimization() {
  const content = await resolveContent();
  return <>{definition.render(content, { location: null })}</>;
}
