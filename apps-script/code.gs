// ─────────────────────────────────────────────────────────────────────────────
// S-Sense Media — Leads to Google Sheet
// ─────────────────────────────────────────────────────────────────────────────
// One Sheet, two tabs: "Inquiry" and "Refer & Earn".
// Paste this whole file into Extensions → Apps Script, then:
//   1. Run `createSheet()` once (approve permissions).
//   2. Deploy → New deployment → Web app →
//      Execute as: Me   |   Who has access: Anyone → Deploy →
//      copy the /exec URL.
//   3. Put that URL into `.env.local` / Coolify env: LEADS_SHEET_URL
//      (the app's /api/leads route forwards every form submission here).

const INQUIRY_TAB = "Inquiry";
const REFER_TAB = "Refer & Earn";

const INQUIRY_HEADERS = [
  "Time stamp",
  "Name",
  "Email",
  "Phone",
  "Subject",
  "Message",
  "Services",
  "Source",
  "Page",
];

const REFER_HEADERS = [
  "Time stamp",
  "Your Name",
  "Your Email",
  "Your Phone",
  "Their Name",
  "Their Company",
  "Their Contact",
  "Service",
  "Budget",
  "Source",
  "Page",
];

function createSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
    ?? SpreadsheetApp.create("S-Sense Media Leads");
  ensureTab(ss, INQUIRY_TAB, INQUIRY_HEADERS);
  ensureTab(ss, REFER_TAB, REFER_HEADERS);
  Logger.log("Sheet ready: " + ss.getUrl());
  return ss.getUrl();
}

function ensureTab(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  const last = sh.getLastRow();
  if (last === 0) {
    sh.appendRow(headers);
    return;
  }
  const existing = sh.getRange(1, 1, 1, headers.length).getValues()[0];
  const mismatch = headers.some((h, i) => existing[i] !== h);
  if (mismatch) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const timestamp = new Date(); // server time, not client time
    if (body.source === "refer") {
      appendRow(REFER_TAB, [
        timestamp,
        body.refer?.yourName ?? "",
        body.refer?.yourEmail ?? "",
        body.refer?.yourPhone ?? "",
        body.refer?.theirName ?? "",
        body.refer?.theirCompany ?? "",
        body.refer?.theirContact ?? "",
        body.refer?.service ?? "",
        body.refer?.budget ?? "",
        friendlySource(body.source),
        body.page ?? "",
      ]);
    } else {
      appendRow(INQUIRY_TAB, [
        timestamp,
        body.name ?? "",
        body.email ?? "",
        body.phone ?? "",
        body.subject ?? "",
        body.message ?? "",
        joinList(body.services),
        friendlySource(body.source),
        body.page ?? "",
      ]);
    }
    return json({ ok: true });
  } catch (err) {
    Logger.log("doPost error: " + err);
    return json({ ok: false, error: String(err) });
  }
}

function appendRow(tabName, values) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(tabName) || ss.insertSheet(tabName);
  sh.appendRow(values);
}

function joinList(v) {
  if (!v) return "";
  return Array.isArray(v) ? v.join(", ") : String(v);
}

// Human-readable source labels for the sheet.
function friendlySource(source) {
  switch (source) {
    case "contact":
      return "form";
    case "visit-popup":
      return "popup";
    case "footer-phone":
      return "footer";
    case "floating-cta":
      return "floating cta";
    case "refer":
      return "refer";
    default:
      return source || "unknown";
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
