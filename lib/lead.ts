"use client";

export type LeadSource =
  | "contact"
  | "visit-popup"
  | "footer-phone"
  | "floating-cta";

export type LeadPayload = {
  source: LeadSource;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  services?: string | string[];
  page?: string;
  createdAt?: string;
};

/**
 * Single capture point for every lead on the site.
 * POSTs to /api/leads — wire the Google Sheet append in that route later;
 * every form (contact, visit popup, footer phone, floating CTA) funnels here.
 */
export async function submitLead(
  source: LeadSource,
  payload: Omit<LeadPayload, "source">,
) {
  const body: LeadPayload = {
    source,
    ...payload,
    page: typeof window !== "undefined" ? window.location.pathname : undefined,
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error("Lead capture failed:", await res.text());
    }
  } catch (err) {
    console.error("Lead capture error:", err);
  }
}
