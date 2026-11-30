// cloudinaryClient.ts — wraps the Cloudinary Admin/Upload SDK (write-back) and
// the AI Vision Analyze REST endpoint (analysis). The Analyze API is not in the
// Node SDK, so we call it directly with HTTP basic auth (key:secret).

import { v2 as cloudinary } from "cloudinary";
import { ANALYZE_BASE, API_KEY, API_SECRET, CLOUD_NAME, TagDef } from "./config.js";

cloudinary.config({
  cloud_name: CLOUD_NAME,
  api_key: API_KEY,
  api_secret: API_SECRET,
  secure: true,
});

export { cloudinary };

export function assertCredentials(): void {
  if (!API_KEY || !API_SECRET) {
    throw new Error(
      "Missing Cloudinary credentials. Set CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET " +
        "(and optionally CLOUDINARY_CLOUD_NAME) in .env.local. The API key + secret are " +
        "required for both the AI Vision Analyze endpoint and write-back."
    );
  }
}

export type CloudAsset = {
  asset_id: string;
  public_id: string;
  format: string;
  resource_type: string;
  width?: number;
  height?: number;
  bytes?: number;
  secure_url: string;
  display_name?: string;
  tags?: string[];
};

/** List ALL image assets (paginated). Videos are intentionally excluded —
 *  AI Vision supports images only. */
export async function listAllImages(limit = Infinity): Promise<CloudAsset[]> {
  const out: CloudAsset[] = [];
  let next: string | undefined;
  do {
    const res = await cloudinary.api.resources({
      resource_type: "image",
      type: "upload",
      max_results: 500,
      next_cursor: next,
      tags: true,
      context: true,
    });
    for (const r of res.resources as CloudAsset[]) {
      out.push(r);
      if (out.length >= limit) return out;
    }
    next = res.next_cursor;
  } while (next);
  return out;
}

// ---- AI Vision quota tracking (from each response's limits.addons_quota) ----
export type Quota = { used_by_request: number; remaining: number; limit: number } | null;
let lastQuota: Quota = null;
export function getLastQuota(): Quota {
  return lastQuota;
}

type AnalyzeResponse = {
  limits?: { addons_quota?: Array<{ type: string; used_by_request: number; remaining: number; limit: number }> };
  request_id?: string;
  data?: { analysis?: { responses?: { value: string }[]; tags?: { name: string }[]; model_version?: number } };
  error?: { message?: string };
};

function authHeader(): string {
  return "Basic " + Buffer.from(`${API_KEY}:${API_SECRET}`).toString("base64");
}

async function analyze(method: string, body: object): Promise<AnalyzeResponse> {
  const res = await fetch(`${ANALYZE_BASE}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: authHeader() },
    body: JSON.stringify(body),
  });
  const json = (await res.json()) as AnalyzeResponse;
  const q = json.limits?.addons_quota?.find((a) => a.type === "ai_vision");
  if (q) lastQuota = { used_by_request: q.used_by_request, remaining: q.remaining, limit: q.limit };
  if (!res.ok) {
    throw new Error(
      `AI Vision ${method} failed (${res.status}): ${json?.error?.message || JSON.stringify(json).slice(0, 300)}`
    );
  }
  return json;
}

/** General mode — free-text answers. We send a single strict-JSON prompt. */
export async function aiVisionGeneral(uri: string, prompts: string[]): Promise<string[]> {
  const json = await analyze("ai_vision_general", { source: { uri }, prompts });
  return (json.data?.analysis?.responses || []).map((r) => r.value);
}

/** Tagging mode — returns the subset of provided tag names that matched. */
export async function aiVisionTagging(uri: string, defs: TagDef[]): Promise<string[]> {
  const json = await analyze("ai_vision_tagging", {
    source: { uri },
    tag_definitions: defs.map((d) => ({ name: d.name, description: d.description })),
  });
  return (json.data?.analysis?.tags || []).map((t) => t.name);
}
