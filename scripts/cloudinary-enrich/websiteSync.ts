// websiteSync.ts — keeps the website in sync when public_ids are renamed.
// The site hardcodes Cloudinary public_ids in src/lib/cloudinary.ts (and a few
// in src/lib/site.ts). After an apply run renames assets, this rewrites any
// occurrences of old → new public_id so no on-page images break.
//
// SAFETY: only literal string replacements of known public_ids; writes a diff
// summary and (by default) requires write=true to touch files.

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { resolve, join } from "node:path";
import type { ApplyResult } from "./apply.js";

// Files that may contain hardcoded Cloudinary public_ids.
const SITE_FILES = ["src/lib/cloudinary.ts", "src/lib/site.ts"];

export type SyncChange = { file: string; from: string; to: string; count: number };

export function syncWebsite(
  renames: ApplyResult[],
  opts: { repoRoot: string; write: boolean }
): SyncChange[] {
  const map = renames
    .map((r) => r.rename)
    .filter((x): x is NonNullable<ApplyResult["rename"]> => !!x && x.done && x.from !== x.to);
  if (!map.length) return [];

  const changes: SyncChange[] = [];
  for (const rel of SITE_FILES) {
    const path = resolve(opts.repoRoot, rel);
    let src: string;
    try {
      src = readFileSync(path, "utf8");
    } catch {
      continue;
    }
    let updated = src;
    for (const { from, to } of map) {
      // Replace the public_id only inside quotes ("id" or 'id') to avoid
      // accidental substring hits.
      for (const q of ['"', "'"]) {
        const needle = `${q}${from}${q}`;
        const repl = `${q}${to}${q}`;
        const count = updated.split(needle).length - 1;
        if (count > 0) {
          updated = updated.split(needle).join(repl);
          changes.push({ file: rel, from, to, count });
        }
      }
    }
    if (updated !== src && opts.write) writeFileSync(path, updated, "utf8");
  }
  return changes;
}

/**
 * Post-rename verification. Walks the entire src/ tree and asserts that:
 *   • no renamed OLD public_id still appears anywhere (would be a broken image)
 *   • every renamed NEW public_id is present somewhere (rename actually synced)
 * Returns lists of problems; empty arrays == clean. This turns a silent
 * sync-miss into a loud, actionable failure before deploy.
 *
 * Only the OLD ids that were ACTUALLY referenced in code matter for the
 * "still present" check — an asset that was never hardcoded won't (and
 * shouldn't) appear. So we first scan the pre-rename tree to learn which old
 * ids were referenced; callers pass that set in.
 */
export function verifySync(
  renames: ApplyResult[],
  opts: { repoRoot: string; referencedOldIds: Set<string> }
): { staleOldIds: { id: string; files: string[] }[]; missingNewIds: string[] } {
  const map = renames
    .map((r) => r.rename)
    .filter((x): x is NonNullable<ApplyResult["rename"]> => !!x && x.done && x.from !== x.to);

  const srcRoot = resolve(opts.repoRoot, "src");
  const files: string[] = [];
  (function walk(dir: string) {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      const st = statSync(p);
      if (st.isDirectory()) walk(p);
      else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(name)) files.push(p);
    }
  })(srcRoot);

  const contents = new Map(files.map((f) => [f, readFileSync(f, "utf8")]));

  const staleOldIds: { id: string; files: string[] }[] = [];
  const missingNewIds: string[] = [];

  for (const { from, to } of map) {
    // Only flag stale OLD ids that were genuinely referenced in code.
    if (opts.referencedOldIds.has(from)) {
      const hit = files.filter(
        (f) => contents.get(f)!.includes(`"${from}"`) || contents.get(f)!.includes(`'${from}'`)
      );
      if (hit.length) staleOldIds.push({ id: from, files: hit.map((f) => f.replace(opts.repoRoot + "/", "")) });
    }
    // Every NEW id for a referenced asset must now be present.
    if (opts.referencedOldIds.has(from)) {
      const present = files.some(
        (f) => contents.get(f)!.includes(`"${to}"`) || contents.get(f)!.includes(`'${to}'`)
      );
      if (!present) missingNewIds.push(to);
    }
  }

  return { staleOldIds, missingNewIds };
}

/** Which of these old public_ids are referenced (quoted) anywhere under src/? */
export function findReferencedIds(repoRoot: string, oldIds: string[]): Set<string> {
  const srcRoot = resolve(repoRoot, "src");
  const found = new Set<string>();
  (function walk(dir: string) {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      const st = statSync(p);
      if (st.isDirectory()) walk(p);
      else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(name)) {
        const src = readFileSync(p, "utf8");
        for (const id of oldIds) {
          if (src.includes(`"${id}"`) || src.includes(`'${id}'`)) found.add(id);
        }
      }
    }
  })(srcRoot);
  return found;
}
