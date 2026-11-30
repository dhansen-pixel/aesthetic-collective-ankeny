// apply.ts — writes enrichment results back to Cloudinary (the "apply mode").
// SAFETY: never deletes; only adds/updates tags, context (alt), and structured
// metadata. public_id renames are OFF by default and, when enabled, emit a
// website-sync map so no on-page images break.

import { cloudinary, type CloudAsset } from "./cloudinaryClient.js";
import type { Enrichment } from "./enrich.js";

export type ApplyOptions = {
  /** If false (default), nothing is written — just report what WOULD change. */
  write: boolean;
  /** Skip assets whose analysis confidence is below this (0-1). */
  minConfidence: number;
  /** Also rename public_ids to the SEO suggestion (writes a sync map). Default false. */
  renamePublicIds: boolean;
  /** Structured-metadata external_ids that exist on the account (else metadata is skipped). */
  metadataFields: Set<string>;
};

export type ApplyResult = {
  asset_id: string;
  public_id: string;
  applied: boolean;
  skipped?: string;
  wrote?: { tags?: number; alt?: boolean; metadata?: string[] };
  rename?: { from: string; to: string; done: boolean; error?: string };
  error?: string;
};

/** Update tags + context(alt) + metadata for one asset (Admin API `update`). */
async function writeEnrichment(e: Enrichment, opts: ApplyOptions): Promise<ApplyResult["wrote"]> {
  const wrote: ApplyResult["wrote"] = {};

  // Only set metadata keys that actually exist as structured-metadata fields,
  // otherwise the Admin API rejects the call.
  const metaPairs: Record<string, string> = {};
  for (const [k, v] of Object.entries(e.metadata)) {
    if (v && opts.metadataFields.has(k)) metaPairs[k] = v;
  }

  await cloudinary.api.update(e.current_public_id, {
    resource_type: "image",
    type: "upload",
    tags: e.tags, // additive set of taxonomy tags
    context: { alt: e.alt_text, caption: e.alt_text },
    ...(Object.keys(metaPairs).length ? { metadata: metaPairs } : {}),
  });

  if (e.tags.length) wrote.tags = e.tags.length;
  wrote.alt = true;
  if (Object.keys(metaPairs).length) wrote.metadata = Object.keys(metaPairs);
  return wrote;
}

/** Optional: rename the public_id to the SEO suggestion (Admin API `rename`).
 *  invalidate:true refreshes the CDN. Collisions get a numeric suffix. */
async function renameAsset(
  e: Enrichment,
  existing: Set<string>
): Promise<NonNullable<ApplyResult["rename"]>> {
  let target = e.public_id_suggestion;
  if (!target || target === e.current_public_id) {
    return { from: e.current_public_id, to: e.current_public_id, done: false };
  }
  let n = 1;
  while (existing.has(target)) target = `${e.public_id_suggestion}-${++n}`;
  try {
    await cloudinary.uploader.rename(e.current_public_id, target, {
      resource_type: "image",
      invalidate: true,
      overwrite: false,
    });
    existing.add(target);
    return { from: e.current_public_id, to: target, done: true };
  } catch (err) {
    return { from: e.current_public_id, to: target, done: false, error: (err as Error).message };
  }
}

export async function applyAll(
  enrichments: Enrichment[],
  assets: CloudAsset[],
  opts: ApplyOptions
): Promise<ApplyResult[]> {
  const existing = new Set(assets.map((a) => a.public_id));
  const results: ApplyResult[] = [];

  for (const e of enrichments) {
    const r: ApplyResult = { asset_id: e.asset_id, public_id: e.current_public_id, applied: false };

    if (e.confidence < opts.minConfidence) {
      r.skipped = `confidence ${e.confidence.toFixed(2)} < min ${opts.minConfidence}`;
      results.push(r);
      continue;
    }
    if (!e.tags.length && !e.alt_text) {
      r.skipped = "nothing to write";
      results.push(r);
      continue;
    }

    if (!opts.write) {
      // Dry-run: report intended writes without calling the API.
      r.wrote = {
        tags: e.tags.length || undefined,
        alt: !!e.alt_text,
        metadata: Object.entries(e.metadata)
          .filter(([k, v]) => v && opts.metadataFields.has(k))
          .map(([k]) => k),
      };
      if (opts.renamePublicIds && e.public_id_suggestion !== e.current_public_id) {
        r.rename = { from: e.current_public_id, to: e.public_id_suggestion, done: false };
      }
      results.push(r);
      continue;
    }

    try {
      r.wrote = await writeEnrichment(e, opts);
      if (opts.renamePublicIds) r.rename = await renameAsset(e, existing);
      r.applied = true;
    } catch (err) {
      r.error = (err as Error).message;
    }
    results.push(r);
  }

  return results;
}
