#!/usr/bin/env tsx
// preflight.ts — READ-ONLY pre-apply audit for the rename step.
//
// Reads output/report.json and computes EXACTLY what each asset's public_id will
// become under --rename-public-ids, using the same collision-suffix scheme as
// apply.ts (append -2, -3, … when a target is already taken). It then reports:
//   • collisions (multiple assets suggesting the same id)
//   • any suggestion that collides with an EXISTING untouched asset id
//   • the final old→new map for every asset that would be renamed
//   • which of those old ids are referenced in src/lib/cloudinary.ts (sync hits)
//   • low-confidence / no-suggestion / unchanged assets (skipped by rename)
//
// Writes NOTHING to Cloudinary and NOTHING to source files. Pure audit.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { listAllImages } from "./cloudinaryClient.js";
import type { Enrichment } from "./enrich.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "../..");
const REPORT = resolve(HERE, "output/report.json");
const SYNC_FILE = resolve(REPO_ROOT, "src/lib/cloudinary.ts");
const MIN_CONF = Number(process.argv.includes("--min-confidence")
  ? process.argv[process.argv.indexOf("--min-confidence") + 1]
  : 0.5);

type Plan = {
  asset_id: string;
  from: string;
  to: string;
  suggestion: string;
  suffixed: boolean;
  confidence: number;
  inCode: boolean;
  category: string;
};

function main() {
  const report = JSON.parse(readFileSync(REPORT, "utf8")) as { enrichments: Enrichment[] };
  const enrichments = report.enrichments;
  const codeSrc = readFileSync(SYNC_FILE, "utf8");

  // Replicate apply.ts: start with the set of ALL existing public_ids, and as we
  // assign each rename target, reserve it so later collisions get a suffix.
  const existing = new Set(enrichments.map((e) => e.current_public_id));

  const plans: Plan[] = [];
  const skipped: { id: string; why: string }[] = [];

  for (const e of enrichments) {
    if ((e.confidence ?? 0) < MIN_CONF) {
      skipped.push({ id: e.current_public_id, why: `confidence ${(e.confidence ?? 0).toFixed(2)} < ${MIN_CONF}` });
      continue;
    }
    const sugg = e.public_id_suggestion;
    if (!sugg || sugg === e.current_public_id) {
      skipped.push({ id: e.current_public_id, why: !sugg ? "no suggestion" : "suggestion == current" });
      continue;
    }
    // Mirror apply.ts renameAsset() suffix logic exactly.
    let target = sugg;
    let n = 1;
    let suffixed = false;
    while (existing.has(target)) {
      target = `${sugg}-${++n}`;
      suffixed = true;
    }
    existing.add(target);

    plans.push({
      asset_id: e.asset_id,
      from: e.current_public_id,
      to: target,
      suggestion: sugg,
      suffixed,
      confidence: e.confidence ?? 0,
      inCode: codeSrc.includes(`"${e.current_public_id}"`) || codeSrc.includes(`'${e.current_public_id}'`),
      category: e.asset_category,
    });
  }

  // Collisions: same raw suggestion shared by >1 asset.
  const bySugg = new Map<string, Plan[]>();
  for (const p of plans) {
    const arr = bySugg.get(p.suggestion) ?? [];
    arr.push(p);
    bySugg.set(p.suggestion, arr);
  }
  const collisions = [...bySugg.entries()].filter(([, arr]) => arr.length > 1);

  // ---- Report ----
  console.log(`PRE-FLIGHT RENAME AUDIT  (min-confidence ${MIN_CONF})`);
  console.log(`  enrichments in report : ${enrichments.length}`);
  console.log(`  will rename           : ${plans.length}`);
  console.log(`  skipped (no rename)   : ${skipped.length}`);
  console.log(`  referenced in code    : ${plans.filter((p) => p.inCode).length}`);
  console.log("");

  console.log(`COLLISIONS (same suggestion → numeric suffixes): ${collisions.length} group(s)`);
  for (const [sugg, arr] of collisions) {
    console.log(`  "${sugg}" ×${arr.length}:`);
    for (const p of arr) console.log(`     ${p.from}  →  ${p.to}`);
  }
  console.log("");

  console.log("CODE-REFERENCED ASSETS THAT WILL BE RENAMED (must sync cleanly):");
  const inCode = plans.filter((p) => p.inCode);
  if (!inCode.length) console.log("  (none)");
  for (const p of inCode) console.log(`  ${p.from}  →  ${p.to}   [${p.category} conf=${p.confidence.toFixed(2)}]`);
  console.log("");

  console.log(`SKIPPED (not renamed): ${skipped.length}`);
  for (const s of skipped.slice(0, 40)) console.log(`  – ${s.id}: ${s.why}`);
  if (skipped.length > 40) console.log(`  …and ${skipped.length - 40} more`);

  // Persist the full map for the record / later diffing.
  const out = resolve(HERE, "output/rename-plan.json");
  writeFileSync(out, JSON.stringify({ minConfidence: MIN_CONF, plans, skipped, collisions: collisions.map(([s, a]) => ({ suggestion: s, ids: a.map((p) => ({ from: p.from, to: p.to })) })) }, null, 2));
  console.log(`\nFull plan written: ${out}`);
}

main();
