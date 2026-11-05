"use client";

export type LeadSource =
  | "contact"
  | "visit-popup"
  | "footer-phone"
  | "floating-cta"
  | "refer";

export type LeadPayload = {
  source: LeadSource;
  /** Timestamp (ISO) set client-side; the API route also stamps server time. */
  createdAt?: string;
  page?: string;
  /** Refer & Earn fields (from ReferralForm). */
  refer?: {
    yourName?: string;
    yourEmail?: string;
    yourPhone?: string;
    theirName?: string;
    theirCompany?: string;
    theirContact?: string;
    service?: string;
    budget?: string;
  };
} & {
  // Inquiry fields (LeadForm / floating CTA / footer).
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  services?: string | string[];
};

/**
 * Single capture point for every lead on the site.
 * POSTs to /api/leads — which forwards to the Google Sheet
 * (see `apps-script/code.gs` and `app/api/leads/route.ts`).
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
