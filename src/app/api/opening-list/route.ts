// POST /api/opening-list
//
// Validates the coming-soon opening-list form and forwards one JSON object to
// OPENING_LIST_WEBHOOK_URL. TODO (Darya): set that variable in the Vercel
// project for Production and Preview, to an https:// endpoint you control that
// accepts a JSON POST. Until it is set, this route does not store the
// submission.
//
// Do not point it at the West Des Moines Tally form (J9GGGJ) or the Plano
// Tally form (7RjEKZ). Those inboxes are for those locations, and a Tally
// embed URL does not accept this JSON body.
//
// Each delivered body includes source: "ankeny_opening_list".

import { NextResponse } from "next/server";
import {
  OPENING_LIST_RESULTS,
  openingListPayload,
  openingListWebhookUrl,
  parseOpeningList,
  type OpeningListStatus,
} from "@/lib/opening-list";

export const dynamic = "force-dynamic";

const MAX_BODY = 20_000;

function requestHosts(request: Request): Set<string> {
  const hosts = new Set<string>();
  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = request.headers.get("host")?.trim();
  if (forwarded) hosts.add(forwarded);
  if (host) hosts.add(host);
  try {
    hosts.add(new URL(request.url).host);
  } catch {
    // ignore
  }
  return hosts;
}

function sameOrigin(request: Request): boolean {
  const candidate = request.headers.get("origin") || request.headers.get("referer");
  if (!candidate) return false;
  try {
    return requestHosts(request).has(new URL(candidate).host);
  } catch {
    return false;
  }
}

function publicOrigin(request: Request): string {
  const proto =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
    new URL(request.url).protocol.replace(":", "") ||
    "https";
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim() ||
    new URL(request.url).host;
  return `${proto}://${host}`;
}

function respond(request: Request, status: OpeningListStatus, httpStatus: number) {
  const ct = request.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    const ok = status === "thanks";
    return NextResponse.json(
      ok ? { ok: true } : { ok: false, error: status },
      { status: httpStatus, headers: { "cache-control": "no-store" } }
    );
  }
  return NextResponse.redirect(new URL(OPENING_LIST_RESULTS[status], publicOrigin(request)), 303);
}

async function readInput(request: Request) {
  const ct = request.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return null;
    const record = body as Record<string, unknown>;
    return {
      name: record.name,
      email: record.email,
      phone: record.phone,
      interests: record.interests ?? record.interest,
      consent: record.consent,
      honeypot: record.company_website,
    };
  }

  const form = await request.formData();
  return {
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone"),
    interests: form.getAll("interest"),
    consent: form.get("consent"),
    honeypot: form.get("company_website"),
  };
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return respond(request, "error", 403);

  const declared = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declared) && declared > MAX_BODY) return respond(request, "check", 400);

  let input: Parameters<typeof parseOpeningList>[0];
  try {
    const raw = await readInput(request);
    if (!raw) return respond(request, "check", 400);
    input = raw;
  } catch {
    return respond(request, "check", 400);
  }

  const parsed = parseOpeningList(input);
  if (!parsed.ok) return respond(request, "check", 400);
  if (parsed.spam) return respond(request, "thanks", 200);

  const webhook = openingListWebhookUrl();
  if (!webhook) {
    console.error("[opening-list] OPENING_LIST_WEBHOOK_URL is not set to an https URL. Submission was not stored.");
    return respond(request, "unavailable", 503);
  }

  const pageUrl = new URL("/", publicOrigin(request)).toString();
  const payload = openingListPayload(parsed.lead, {
    pageUrl,
    referrer: request.headers.get("referer") || "",
  });

  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 8000);
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/plain;q=0.9, */*;q=0.8",
        "user-agent": "ac-ankeny-opening-list",
      },
      body: JSON.stringify(payload),
      redirect: "manual",
      cache: "no-store",
      signal: ac.signal,
    });
    if (res.status < 200 || res.status >= 300) {
      console.error(`[opening-list] webhook responded ${res.status}. Submission was not confirmed.`);
      return respond(request, "error", 502);
    }
  } catch {
    console.error("[opening-list] webhook request failed. Submission was not confirmed.");
    return respond(request, "error", 502);
  } finally {
    clearTimeout(timer);
  }

  return respond(request, "thanks", 200);
}
