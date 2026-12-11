"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { locations, servicePages } from "@/lib/db/schema";
import { mergeServiceContent } from "@/lib/services/load";
import { getServiceDefinition } from "@/lib/services/registry";
import { SECTION_DEFAULTS } from "@/lib/services/section-defaults";
import { SECTION_STRING_FIELDS } from "@/lib/services/section-fields";
import type {
  ServiceCta,
  ServiceFaq,
  ServicePageContent,
} from "@/lib/services/types";
import { requireUser } from "./auth";

function formString(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function parseKeywords(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function parseFaqs(text: string): ServiceFaq[] {
  const parsed: unknown = JSON.parse(text);
  if (!Array.isArray(parsed)) throw new Error("faqs must be a JSON array");
  return parsed.map((item) => {
    if (typeof item !== "object" || item === null) {
      throw new Error("each faq must be an object");
    }
    const record = item as Record<string, unknown>;
    if (
      typeof record.question !== "string" ||
      typeof record.answer !== "string"
    ) {
      throw new Error("each faq needs string question and answer");
    }
    return { question: record.question, answer: record.answer };
  });
}

export async function saveServicePage(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (!user) {
    console.error("unauthorized");
    return;
  }

  const serviceKey = formString(formData, "service");
  const locationSlug = formString(formData, "location");
  const def = getServiceDefinition(serviceKey);

  const locRows = await db
    .select({ id: locations.id })
    .from(locations)
    .where(eq(locations.slug, locationSlug))
    .limit(1);
  if (locRows.length === 0) {
    console.error("location not found");
    return;
  }
  const locationId = locRows[0].id;

  const seoTitle = formString(formData, "seo.title").trim();
  const seoDescription = formString(formData, "seo.description").trim();
  if (!seoTitle || !seoDescription) {
    console.error("SEO title and description are required");
    return;
  }
  const keywords = parseKeywords(formString(formData, "seo.keywords"));

  const heroTitle = formString(formData, "hero.title").trim();
  const heroDescription = formString(formData, "hero.description").trim();
  if (!heroTitle || !heroDescription) {
    console.error("Hero title and description are required");
    return;
  }

  const ctaHeading = formString(formData, "cta.heading").trim();
  const ctaDescription = formString(formData, "cta.description").trim();
  if (!ctaHeading || !ctaDescription) {
    console.error("CTA heading and description are required");
    return;
  }
  const cta: ServiceCta = { heading: ctaHeading, description: ctaDescription };
  const ctaSecondaryLabel = formString(formData, "cta.secondary.label");
  const ctaSecondaryHref = formString(formData, "cta.secondary.href");
  if (ctaSecondaryLabel || ctaSecondaryHref) {
    cta.secondary = { label: ctaSecondaryLabel, href: ctaSecondaryHref };
  }

  let faqs: ServiceFaq[];
  try {
    faqs = parseFaqs(formString(formData, "faqs"));
  } catch (error) {
    console.error("Invalid FAQs JSON:", error);
    return;
  }

  // Fetch the existing row to preserve custom sections and current status.
  const existing = await db
    .select({ id: servicePages.id, content: servicePages.content })
    .from(servicePages)
    .where(
      and(
        eq(servicePages.serviceKey, serviceKey),
        eq(servicePages.locationId, locationId),
      ),
    )
    .limit(1);
  const stored =
    existing.length > 0
      ? (existing[0].content as ServicePageContent | null)
      : null;
  const base = mergeServiceContent(def.defaults(), stored);

  // Sections: start from the merged defaults, then override from the form.
  const sections: Record<string, unknown> = { ...base.sections };
  const defaultSections = SECTION_DEFAULTS[def.key] ?? {};
  const stringFieldsBySection = SECTION_STRING_FIELDS[def.key] ?? {};
  const sectionKeys = new Set([
    ...Object.keys(sections),
    ...Object.keys(defaultSections),
    ...Object.keys(stringFieldsBySection),
  ]);
  for (const key of sectionKeys) {
    const stringFields = stringFieldsBySection[key];
    if (stringFields) {
      const current = (sections[key] ?? defaultSections[key] ?? {}) as Record<
        string,
        unknown
      >;
      const updated: Record<string, unknown> = { ...current };
      // Complex (non-string) fields come from the JSON textarea, if any.
      const raw = formString(formData, `sections.${key}`);
      if (raw !== "") {
        let parsed: unknown;
        try {
          parsed = JSON.parse(raw);
        } catch (error) {
          console.error(`Invalid JSON for section ${key}:`, error);
          return;
        }
        if (
          typeof parsed !== "object" ||
          parsed === null ||
          Array.isArray(parsed)
        ) {
          console.error(`Section ${key} must be a JSON object`);
          return;
        }
        for (const [complexKey, value] of Object.entries(
          parsed as Record<string, unknown>,
        )) {
          updated[complexKey] = value;
        }
      }
      for (const field of stringFields) {
        updated[field] = formString(formData, `sections.${key}.${field}`);
      }
      sections[key] = updated;
      continue;
    }
    const raw = formString(formData, `sections.${key}`);
    if (raw === "") continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      console.error(`Invalid JSON for section ${key}:`, error);
      return;
    }
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      console.error(`Section ${key} must be a JSON object`);
      return;
    }
    sections[key] = parsed;
  }

  const content: ServicePageContent = {
    seo: {
      ...base.seo,
      title: seoTitle,
      description: seoDescription,
      keywords,
    },
    hero: { ...base.hero, title: heroTitle, description: heroDescription },
    cta: { ...base.cta, heading: ctaHeading, description: ctaDescription },
    faqs,
    sections,
  };

  if (existing.length > 0) {
    await db
      .update(servicePages)
      .set({ content })
      .where(eq(servicePages.id, existing[0].id));
  } else {
    await db.insert(servicePages).values({
      locationId,
      serviceKey,
      status: "draft",
      content,
    });
  }

  revalidatePath("/admin/service-pages");
  revalidatePath("/sitemap.xml");
  revalidatePath(
    `/services/${def.category}/${def.serviceSlug}/${locationSlug}`,
  );
  revalidatePath(`/services/${def.category}/${def.serviceSlug}`);
}
