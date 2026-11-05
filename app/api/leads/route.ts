// ─────────────────────────────────────────────────────────────────────────────
// Google Sheet forwarding. Keep the Apps Script URL secret-keyed behind the
// App's own API route (/api/leads), never client-side.
// ─────────────────────────────────────────────────────────────────────────────
const SHEET_URL =
  process.env.LEADS_SHEET_URL ??
  "https://script.google.com/macros/s/AKfycby6CnCpbLBXwEpAHrmNkxsEV7EmxZ4Fb5S7SEacOvhfnu3GUaXBZGYyKatDLnrnBdQ/exec";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const payload = {
    ...(body as Record<string, unknown>),
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.error("Sheet append failed:", res.status, await res.text());
      return Response.json({ ok: false }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Sheet append error:", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
