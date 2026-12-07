// Opening-list signup. Validates the coming-soon form and describes the JSON
// posted to OPENING_LIST_WEBHOOK_URL. Nothing is stored in this app.
//
// Darya's destination is a Google Sheet behind an Apps Script web app:
// https://script.google.com/macros/s/<id>/exec?k=<key>
// doPost appends a row, then Apps Script answers 302 to script.googleusercontent.com.
// That redirect is a successful save. The route does not follow it.

export const OPENING_LIST_SOURCE = "ankeny_opening_list";

export const OPENING_LIST_CONSENT = "I'm joining the Ankeny opening list.";

export const OPENING_LIST_WEBHOOK_ENV = "OPENING_LIST_WEBHOOK_URL";

export const OPENING_LIST_INTERESTS = [
  { id: "injectables", label: "Injectables" },
  { id: "fillers", label: "Fillers" },
  { id: "facials", label: "Facials & skin" },
  { id: "wellness", label: "Wellness" },
] as const;

export type OpeningListInterestId = (typeof OPENING_LIST_INTERESTS)[number]["id"];

const INTEREST_IDS = new Set<string>(OPENING_LIST_INTERESTS.map((i) => i.id));

export const OPENING_LIST_RESULTS = {
  thanks: "/opening-list/thanks",
  check: "/opening-list/check",
  unavailable: "/opening-list/unavailable",
  error: "/opening-list/error",
} as const;

export type OpeningListStatus = keyof typeof OPENING_LIST_RESULTS;

export type OpeningListLead = {
  name: string;
  email: string;
  phone: string | null;
  interests: OpeningListInterestId[];
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function interestValues(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((v): v is string => typeof v === "string");
  if (typeof value === "string" && value.trim()) return [value];
  return [];
}

export type ParsedOpeningList =
  | { ok: true; spam: true }
  | { ok: true; spam: false; lead: OpeningListLead }
  | { ok: false };

/**
 * Accept a form post or a JSON body already flattened to strings / string[].
 * A filled honeypot is treated as success and is not delivered.
 */
export function parseOpeningList(input: {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  interests?: unknown;
  consent?: unknown;
  honeypot?: unknown;
}): ParsedOpeningList {
  if (asString(input.honeypot).trim()) return { ok: true, spam: true };

  const consent = input.consent;
  const consented = consent === true || consent === "yes" || consent === "on";
  if (!consented) return { ok: false };

  const name = asString(input.name).replace(/[\r\n]+/g, " ").trim();
  if (name.length < 1 || name.length > 80) return { ok: false };
  if (/[<>]/.test(name) || /https?:/i.test(name)) return { ok: false };

  const email = asString(input.email).trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) return { ok: false };

  const phoneRaw = asString(input.phone).trim();
  let phone: string | null = null;
  if (phoneRaw) {
    if (phoneRaw.length > 30 || !/^[0-9+().\-\s]+$/.test(phoneRaw)) return { ok: false };
    const digits = phoneRaw.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) return { ok: false };
    phone = phoneRaw;
  }

  const ids = [...new Set(interestValues(input.interests).map((id) => id.trim()).filter(Boolean))];
  if (ids.length < 1 || ids.length > OPENING_LIST_INTERESTS.length) return { ok: false };
  if (!ids.every((id) => INTEREST_IDS.has(id))) return { ok: false };

  return {
    ok: true,
    spam: false,
    lead: { name, email, phone, interests: ids as OpeningListInterestId[] },
  };
}

export type OpeningListPayload = {
  source: typeof OPENING_LIST_SOURCE;
  location: "Ankeny";
  name: string;
  email: string;
  phone: string | null;
  interests: string[];
  consent: true;
  consentText: typeof OPENING_LIST_CONSENT;
  page_url: string;
  referrer: string;
  submittedAt: string;
};

export function openingListPayload(
  lead: OpeningListLead,
  meta: { pageUrl: string; referrer: string; submittedAt?: string }
): OpeningListPayload {
  const labels = lead.interests.map((id) => OPENING_LIST_INTERESTS.find((i) => i.id === id)?.label ?? id);
  return {
    source: OPENING_LIST_SOURCE,
    location: "Ankeny",
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    interests: labels,
    consent: true,
    consentText: OPENING_LIST_CONSENT,
    page_url: meta.pageUrl,
    referrer: meta.referrer,
    submittedAt: meta.submittedAt ?? new Date().toISOString(),
  };
}

function blockedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal"
  ) {
    return true;
  }
  if (host === "::1" || host.startsWith("fe80:") || host.startsWith("fc") || host.startsWith("fd")) return true;

  const match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) return false;
  const parts = match.slice(1).map(Number);
  if (parts.some((n) => n > 255)) return true;
  const a = parts[0] ?? 0;
  const b = parts[1] ?? 0;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

/**
 * HTTPS webhook from the environment. Empty, invalid, or private targets
 * count as "not configured" so the form never pretends a signup was saved.
 * script.google.com is allowed. The query string, including Apps Script's `k`,
 * is kept.
 */
export function openingListWebhookUrl(env: NodeJS.ProcessEnv = process.env): string | null {
  const raw = env[OPENING_LIST_WEBHOOK_ENV]?.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (blockedHost(url.hostname)) return null;
  return url.href;
}

/**
 * Whether a webhook response means the signup was saved.
 * Any 2xx counts. Apps Script's doPost then 302s to script.googleusercontent.com;
 * that redirect counts only when the webhook host is script.google.com.
 * Callers keep redirect: "manual" and do not follow Location.
 */
export function isOpeningListWebhookSuccess(webhookUrl: string, status: number, location: string | null): boolean {
  if (status >= 200 && status < 300) return true;
  if (status < 300 || status >= 400) return false;

  let webhookHost: string;
  try {
    webhookHost = new URL(webhookUrl).hostname.toLowerCase();
  } catch {
    return false;
  }
  if (webhookHost !== "script.google.com") return false;
  if (!location) return false;

  try {
    const redirected = new URL(location);
    return redirected.hostname.toLowerCase().endsWith(".googleusercontent.com");
  } catch {
    return false;
  }
}
