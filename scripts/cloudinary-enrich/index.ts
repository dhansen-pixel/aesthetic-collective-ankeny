#!/usr/bin/env tsx
// index.ts — CLI for the Cloudinary AI Vision enrichment tool.
//
// MODES
//   analyze   Read-only. Inventory images, run AI Vision, write a report JSON.
//             Never writes to Cloudinary. (default)
//   apply     Write tags + alt (context) + structured metadata back to Cloudinary.
//             Dry-run unless --write is passed. Optional --rename-public-ids.
//
// USAGE
//   npx tsx scripts/cloudinary-enrich [analyze|apply] [flags]
//
// FLAGS
//   --limit N            Only process the first N images (default: all)
//   --no-taxonomy        Skip ai_vision_tagging (cheaper; general analysis only)
//   --report PATH        Report output path (default: scripts/cloudinary-enrich/output/report.json)
//   --from-report PATH   apply: use a prior analyze report instead of re-analyzing
//   --write              apply: actually write to Cloudinary (otherwise dry-run)
//   --min-confidence N   apply: skip assets below this confidence 0-1 (default 0.5)
//   --rename-public-ids  apply: rename public_ids to SEO suggestions + sync website
//
// SAFETY: never deletes assets. apply is dry-run by default. Videos are skipped
// (AI Vision is images-only). Token quota is reported after each run.

import { writeFileSync, readFileSync, mkdirSync, renameSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { assertCredentials, getLastQuota, listAllImages, cloudinary } from "./cloudinaryClient.js";
import { enrichAsset, type Enrichment } from "./enrich.js";
import { applyAll, type ApplyOptions, type ApplyResult } from "./apply.js";
import { syncWebsite, verifySync, findReferencedIds } from "./websiteSync.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "../..");

function arg(name: string, def?: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
function flag(name: string): boolean {
  return process.argv.includes(name);
}

async function getMetadataFields(): Promise<Set<string>> {
  // Structured metadata can only be written to fields that exist on the account.
  try {
    const res = await cloudinary.api.list_metadata_fields();
    const ids = (res.metadata_fields || []).map((f: { external_id: string }) => f.external_id);
    return new Set(ids);
  } catch {
    return new Set();
  }
}

function printQuota() {
  const q = getLastQuota();
  if (q) {
    console.log(
      `\nAI Vision quota — used this run: ${q.used_by_request} tokens · remaining: ${q.remaining}/${q.limit}`
    );
  }
}

/** Atomically persist the report (write temp + rename) so a kill never leaves
 *  a half-written JSON file. Called after every image (crash-safe). */
function saveReport(reportPath: string, enrichments: Enrichment[]) {
  mkdirSync(dirname(reportPath), { recursive: true });
  const tmp = reportPath + ".tmp";
  writeFileSync(tmp, JSON.stringify({ generatedAt: new Date().toISOString(), enrichments }, null, 2));
  renameSync(tmp, reportPath);
}

async function runAnalyze(
  limit: number,
  taxonomy: boolean,
  reportPath: string,
  resume = false
) {
  assertCredentials();
  console.log("Listing image assets…");
  const assets = await listAllImages(limit);
  console.log(`Found ${assets.length} image(s) to analyze.`);

  // Resume support: if a prior report exists, keep its good enrichments and skip
  // those assets. A "good" enrichment is one with confidence > 0 (i.e. the AI
  // Vision call actually succeeded — failed/quota-exceeded ones are conf 0).
  const enrichments: Enrichment[] = [];
  const done = new Set<string>();
  if (resume && existsSync(reportPath)) {
    try {
      const prior: Enrichment[] = JSON.parse(readFileSync(reportPath, "utf8")).enrichments || [];
      for (const e of prior) {
        if (e && e.current_public_id && (e.confidence ?? 0) > 0) {
          enrichments.push(e);
          done.add(e.current_public_id);
        }
      }
      console.log(`Resuming: ${done.size} image(s) already analyzed will be skipped.`);
    } catch {
      console.log("Resume requested but prior report unreadable — starting fresh.");
    }
  }
  console.log("");

  let i = 0;
  for (const a of assets) {
    i++;
    if (done.has(a.public_id)) {
      console.log(`[${i}/${assets.length}] ${a.public_id} … (cached, skip)`);
      continue;
    }
    process.stdout.write(`[${i}/${assets.length}] ${a.public_id} … `);
    try {
      const e = await enrichAsset(a, { taxonomy });
      enrichments.push(e);
      console.log(
        `cat=${e.asset_category} tags=${e.tags.length} conf=${e.confidence.toFixed(2)}${
          e.notes.length ? ` (${e.notes.length} note)` : ""
        }`
      );
    } catch (err) {
      console.log(`ERROR: ${(err as Error).message}`);
    }
    // Crash-safe: persist after every image so an interruption loses at most one.
    saveReport(reportPath, enrichments);
  }

  saveReport(reportPath, enrichments);
  console.log(`\nReport written: ${reportPath}`);
  printQuota();
  return enrichments;
}

async function runApply(opts: {
  limit: number;
  taxonomy: boolean;
  fromReport?: string;
  reportPath: string;
  write: boolean;
  minConfidence: number;
  renamePublicIds: boolean;
  resume?: boolean;
}) {
  assertCredentials();
  const assets = await listAllImages(opts.limit);

  let enrichments: Enrichment[];
  if (opts.fromReport) {
    enrichments = JSON.parse(readFileSync(opts.fromReport, "utf8")).enrichments;
    console.log(`Loaded ${enrichments.length} enrichments from ${opts.fromReport}`);
  } else {
    enrichments = await runAnalyze(opts.limit, opts.taxonomy, opts.reportPath, opts.resume);
  }

  const metadataFields = await getMetadataFields();
  if (metadataFields.size === 0) {
    console.log(
      "\n⚠ No structured-metadata fields found on the account. Tags + alt will be written; " +
        "structured metadata will be skipped until fields are created (see README)."
    );
  }

  const applyOpts: ApplyOptions = {
    write: opts.write,
    minConfidence: opts.minConfidence,
    renamePublicIds: opts.renamePublicIds,
    metadataFields,
  };

  console.log(
    `\n${opts.write ? "APPLYING" : "DRY-RUN (no writes)"} — ${enrichments.length} assets, ` +
      `min-confidence ${opts.minConfidence}, rename ${opts.renamePublicIds ? "ON" : "off"}\n`
  );

  const results = await applyAll(enrichments, assets, applyOpts);
  const applied = results.filter((r) => r.applied).length;
  const skipped = results.filter((r) => r.skipped).length;
  const errored = results.filter((r) => r.error).length;
  for (const r of results) {
    if (r.error) console.log(`  ✗ ${r.public_id}: ${r.error}`);
    else if (r.skipped) console.log(`  – ${r.public_id}: skipped (${r.skipped})`);
    else if (r.rename?.done) console.log(`  ✓ ${r.public_id} → ${r.rename.to}`);
    else console.log(`  ${opts.write ? "✓" : "·"} ${r.public_id}`);
  }

  // Website sync for any renames.
  if (opts.renamePublicIds) {
    // Learn which old ids are referenced in code BEFORE rewriting (for verify).
    const oldIds = results
      .map((r) => r.rename)
      .filter((x): x is NonNullable<ApplyResult["rename"]> => !!x && x.from !== x.to)
      .map((x) => x.from);
    const referencedOldIds = findReferencedIds(REPO_ROOT, oldIds);

    const changes = syncWebsite(results, { repoRoot: REPO_ROOT, write: opts.write });
    if (changes.length) {
      console.log(`\nWebsite sync (${opts.write ? "written" : "preview"}):`);
      for (const c of changes) console.log(`  ${c.file}: ${c.from} → ${c.to} (${c.count}×)`);
    } else {
      console.log(
        `\nWebsite sync: no hardcoded public_ids matched the renamed assets` +
          ` (${referencedOldIds.size} referenced id(s) detected).`
      );
    }

    // Post-rename verification — only meaningful after a real write.
    if (opts.write) {
      const v = verifySync(results, { repoRoot: REPO_ROOT, referencedOldIds });
      if (v.staleOldIds.length || v.missingNewIds.length) {
        console.log("\n🔴 SYNC VERIFICATION FAILED:");
        for (const s of v.staleOldIds)
          console.log(`  stale OLD id still in code: ${s.id} → ${s.files.join(", ")}`);
        for (const m of v.missingNewIds) console.log(`  NEW id not found in code: ${m}`);
        console.log("  → Fix these before deploying, or images will break.");
      } else {
        console.log(
          `\n✓ Sync verified: all ${referencedOldIds.size} code-referenced rename(s) updated, no stale ids remain.`
        );
      }
    }
  }

  const applyReport = opts.reportPath.replace(/\.json$/, "") + ".apply.json";
  writeFileSync(applyReport, JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2));
  console.log(
    `\n${opts.write ? "Applied" : "Would apply"}: ${applied || results.length - skipped - errored}` +
      ` · skipped: ${skipped} · errors: ${errored}`
  );
  console.log(`Apply report: ${applyReport}`);
  printQuota();
}

async function main() {
  const mode = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "analyze";
  const limit = Number(arg("--limit", String(Infinity)));
  const taxonomy = !flag("--no-taxonomy");
  const resume = flag("--resume");
  const reportPath = resolve(
    arg("--report", resolve(HERE, "output/report.json"))!
  );

  if (mode === "analyze") {
    await runAnalyze(limit, taxonomy, reportPath, resume);
  } else if (mode === "apply") {
    await runApply({
      limit,
      taxonomy,
      fromReport: arg("--from-report"),
      reportPath,
      write: flag("--write"),
      minConfidence: Number(arg("--min-confidence", "0.5")),
      renamePublicIds: flag("--rename-public-ids"),
      resume,
    });
  } else {
    console.error(`Unknown mode "${mode}". Use "analyze" or "apply".`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error("\nFatal:", (e as Error).message);
  process.exit(1);
});
