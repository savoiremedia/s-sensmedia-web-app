import type { Metadata } from "next";
import { loadBaseServiceContent } from "@/lib/services/load";
import { buildServiceMetadata } from "@/lib/services/metadata";
import { getServiceDefinition } from "@/lib/services/registry";

export const instant = false;

const definition = getServiceDefinition(
  "digital-marketing-services/social-media-optimization",
);

async function resolveContent() {
  return loadBaseServiceContent(definition);
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await resolveContent();
  return buildServiceMetadata(definition, content, { location: null });
}

export default async function SocialMediaOptimization() {
  const content = await resolveContent();
  return <>{definition.render(content, { location: null })}</>;
}
