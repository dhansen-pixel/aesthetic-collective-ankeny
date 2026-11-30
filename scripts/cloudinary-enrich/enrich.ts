// enrich.ts — per-image enrichment pipeline. Combines ai_vision_general (a
// single strict-JSON analysis) + ai_vision_tagging (taxonomy matches) into the
// five deliverables: SEO tags, alt text, public_id suggestion, structured
// metadata, and asset category.

import {
  ALT_MAX,
  ASSET_CATEGORIES,
  AssetCategory,
  BRAND,
  GENERAL_PROMPT,
  TAG_BATCH_SIZE,
  TAG_TAXONOMY,
} from "./config.js";
import { aiVisionGeneral, aiVisionTagging, CloudAsset } from "./cloudinaryClient.js";

export type GeneralAnalysis = {
  primary_subject: string;
  service: string;
  treatment_type: string;
  location_context: string;
  before_after: boolean;
  is_interior: boolean;
  is_exterior: boolean;
  is_product: boolean;
  is_team_or_provider: boolean;
  is_lifestyle: boolean;
  is_procedure: boolean;
  is_marketing: boolean;
  asset_category: AssetCategory;
  alt_text: string;
  public_id_suggestion: string;
  confidence: number;
};

export type Enrichment = {
  asset_id: string;
  current_public_id: string;
  secure_url: string;
  tags: string[]; // SEO taxonomy tags (high-confidence)
  alt_text: string; // <=125 chars
  public_id_suggestion: string;
  metadata: {
    service: string;
    treatment_type: string;
    content_type: string;
    provider_type: string;
    location: string;
    seo_category: string;
  };
  asset_category: AssetCategory;
  confidence: number;
  raw_general?: string; // raw model text, for debugging
  notes: string[];
};

function clampAlt(s: string): string {
  const t = (s || "").replace(/\s+/g, " ").trim();
  if (t.length <= ALT_MAX) return t;
  // trim at a word boundary under the limit
  return t.slice(0, ALT_MAX - 1).replace(/\s+\S*$/, "").trim() + "…";
}

function kebab(s: string): string {
  return (s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function safeParseJson(text: string): GeneralAnalysis | null {
  if (!text) return null;
  // Strip code fences / stray prose; grab the first {...} block.
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try {
    return JSON.parse(m[0]) as GeneralAnalysis;
  } catch {
    return null;
  }
}

/** Derive the structured-metadata "content_type" + "provider_type" from flags+tags. */
function deriveContentType(g: GeneralAnalysis | null, tags: string[]): string {
  if (g?.before_after || tags.includes("before-after")) return "before-after";
  if (g?.is_procedure || tags.includes("injector")) return "procedure";
  if (g?.is_team_or_provider || tags.includes("team-photo") || tags.includes("provider")) return "team-provider";
  if (g?.is_product || tags.includes("skincare-product")) return "product";
  if (g?.is_exterior || tags.includes("clinic-exterior")) return "exterior";
  if (g?.is_interior || tags.includes("clinic-interior") || tags.includes("treatment-room")) return "interior";
  if (g?.is_lifestyle || tags.includes("lifestyle")) return "lifestyle";
  if (g?.is_marketing) return "marketing";
  return "other";
}

function deriveProviderType(g: GeneralAnalysis | null, tags: string[]): string {
  if (tags.includes("injector") || g?.is_procedure) return "injector";
  if (tags.includes("team-photo")) return "team";
  if (tags.includes("provider")) return "provider";
  if (tags.includes("patient")) return "patient";
  return "";
}

/** Run the full taxonomy through ai_vision_tagging in batches of <=10. */
async function tagWithTaxonomy(uri: string): Promise<string[]> {
  const matched: string[] = [];
  for (let i = 0; i < TAG_TAXONOMY.length; i += TAG_BATCH_SIZE) {
    const batch = TAG_TAXONOMY.slice(i, i + TAG_BATCH_SIZE);
    const hits = await aiVisionTagging(uri, batch);
    matched.push(...hits);
  }
  // de-dupe, preserve taxonomy order
  return TAG_TAXONOMY.filter((t) => matched.includes(t.name)).map((t) => t.name);
}

/** Build a fallback alt text if the model's is empty/too generic. */
function fallbackAlt(g: GeneralAnalysis | null, tags: string[]): string {
  const subj = g?.primary_subject?.trim();
  if (subj) return clampAlt(`${subj} at ${BRAND.name}, a ${BRAND.city}, ${BRAND.region} med spa.`);
  if (tags.includes("clinic-interior") || tags.includes("treatment-room"))
    return clampAlt(`Inside ${BRAND.name}, a luxury med spa in ${BRAND.city}, ${BRAND.region}.`);
  return clampAlt(`${BRAND.name} — med spa in ${BRAND.city}, ${BRAND.region}.`);
}

export async function enrichAsset(asset: CloudAsset, opts: { taxonomy: boolean }): Promise<Enrichment> {
  const notes: string[] = [];
  const uri = asset.secure_url;

  // 1) General analysis (1 prompt → strict JSON).
  let g: GeneralAnalysis | null = null;
  let rawGeneral = "";
  try {
    const [text] = await aiVisionGeneral(uri, [GENERAL_PROMPT]);
    rawGeneral = text || "";
    g = safeParseJson(rawGeneral);
    if (!g) notes.push("general: could not parse JSON; used fallbacks");
  } catch (e) {
    notes.push(`general: ${(e as Error).message}`);
  }

  // 2) Taxonomy tagging (batched). Optional (costs extra tokens).
  let tags: string[] = [];
  if (opts.taxonomy) {
    try {
      tags = await tagWithTaxonomy(uri);
    } catch (e) {
      notes.push(`tagging: ${(e as Error).message}`);
    }
  }

  // 3) Compose outputs.
  const alt = clampAlt(g?.alt_text || "") || fallbackAlt(g, tags);
  const category: AssetCategory =
    g?.asset_category && ASSET_CATEGORIES.includes(g.asset_category) ? g.asset_category : "other";
  const pid = kebab(g?.public_id_suggestion || g?.primary_subject || asset.public_id);

  const metadata = {
    service: g?.service && g.service !== "none" ? g.service : "",
    treatment_type: g?.treatment_type || "",
    content_type: deriveContentType(g, tags),
    provider_type: deriveProviderType(g, tags),
    location: g?.location_context || "",
    seo_category: category,
  };

  return {
    asset_id: asset.asset_id,
    current_public_id: asset.public_id,
    secure_url: uri,
    tags,
    alt_text: alt,
    public_id_suggestion: pid,
    metadata,
    asset_category: category,
    confidence: typeof g?.confidence === "number" ? g.confidence : 0,
    raw_general: rawGeneral || undefined,
    notes,
  };
}
