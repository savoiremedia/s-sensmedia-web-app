import { afDefinition } from "./definitions/affiliate-marketing";
import { bmDefinition } from "./definitions/brand-management";
import { consultantDefinition } from "./definitions/consultant";
import { ddDefinition } from "./definitions/designing-development";
import { ecDefinition } from "./definitions/ecommerce-marketing";
import { gdveDefinition } from "./definitions/graphic-designing";
import { imDefinition } from "./definitions/influencer-marketing";
import { paDefinition } from "./definitions/paid-advertising";
import { semDefinition } from "./definitions/search-engine-marketing";
import { seoDefinition } from "./definitions/search-engine-optimization";
import { smmDefinition } from "./definitions/social-media-marketing";
import { smoDefinition } from "./definitions/social-media-optimization";
import type { ServiceDefinition } from "./types";

/**
 * Single source of truth for service pages: URL segments, admin form
 * defaults, and the render function shared by the base URL and every
 * location variant. Add a service by creating a definition module here.
 */
const definitions: ServiceDefinition[] = [
  seoDefinition,
  semDefinition,
  ddDefinition,
  paDefinition,
  ecDefinition,
  afDefinition,
  imDefinition,
  smmDefinition,
  smoDefinition,
  consultantDefinition,
  bmDefinition,
  gdveDefinition,
];

const byKey = new Map(definitions.map((def) => [def.key, def]));
const byRoute = new Map(
  definitions.map((def) => [`${def.category}/${def.serviceSlug}`, def]),
);

export function listServiceDefinitions(): ServiceDefinition[] {
  return definitions;
}

export function getServiceDefinition(key: string): ServiceDefinition {
  const def = byKey.get(key);
  if (!def) throw new Error(`Unknown service definition: ${key}`);
  return def;
}

/** Resolve a `/services/[category]/[service]` URL, or `undefined` to 404. */
export function getServiceDefinitionByRoute(
  category: string,
  serviceSlug: string,
): ServiceDefinition | undefined {
  return byRoute.get(`${category}/${serviceSlug}`);
}
