#!/usr/bin/env tsx
// Writes src/lib/sitemap-lastmod.json: sitemap path → git committer date.
//
// Each date is `git log -1 --format=%cI` for that page's source. Static pages
// use their page module (and a content file that belongs to that URL).
// Coming-soon /services/<id> pages share one template, so each id uses
// `git log -L` on its own copy in src/lib/prelaunch-pages.ts. A shared
// template edit then does not stamp every service as changed.
//
// The JSON is committed. Vercel clones are shallow and cannot see older
// commits; `git log` there would report the tip commit for every file and
// recreate the "every deploy touches every page" bug. On a shallow clone, or
// when git is unavailable, this script leaves the committed file alone.
// A path with no date is omitted from the map, and the sitemap omits
// <lastmod> for it. Build time is never used.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sitemapEntries } from "../src/lib/sitemap-entries";
import { IS_OPEN } from "../src/lib/site-config";
import {
  BOTOX_DURATION_GUIDE_PATH,
  NEUROMODULATOR_GUIDE_PATH,
  PRELAUNCH_SERVICES,
  STANDALONE_PRELAUNCH_PAGES,
} from "../src/lib/prelaunch";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/lib/sitemap-lastmod.json");
const COPY_FILE = "src/lib/prelaunch-pages.ts";

// `git log --format=%cI`
const COMMITTER_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;

const PRELAUNCH_IDS = new Set<string>([
  ...PRELAUNCH_SERVICES.map((service) => service.id),
  ...STANDALONE_PRELAUNCH_PAGES.map((page) => page.id),
]);

type Range = { file: string; start: number; end: number };

function git(args: string[]): string {
  return execFileSync("git", ["--no-pager", ...args], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });
}

function fullHistory(): boolean {
  try {
    if (git(["rev-parse", "--is-inside-work-tree"]).trim() !== "true") return false;
    return git(["rev-parse", "--is-shallow-repository"]).trim() === "false";
  } catch {
    return false;
  }
}

function committerDate(logArgs: string[]): string | null {
  try {
    const out = git(["log", "-1", "--format=%cI", ...logArgs]);
    const first = out
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.length > 0);
    return first && COMMITTER_ISO.test(first) ? first : null;
  } catch {
    return null;
  }
}

function fileDate(file: string): string | null {
  return committerDate(["--", file]);
}

function rangeDate(range: Range): string | null {
  return committerDate(["-L", `${range.start},${range.end}:${range.file}`]);
}

function latest(dates: Array<string | null>): string | null {
  let best: string | null = null;
  let bestMs = Number.NEGATIVE_INFINITY;
  for (const date of dates) {
    if (!date) continue;
    const ms = Date.parse(date);
    if (Number.isNaN(ms) || ms <= bestMs) continue;
    best = date;
    bestMs = ms;
  }
  return best;
}

function readLines(file: string): string[] {
  return readFileSync(resolve(ROOT, file), "utf8").split("\n");
}

function copyRanges(slug: string): Range[] {
  const lines = readLines(COPY_FILE);
  const keys: { slug: string; index: number }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^  (?:"([a-z0-9-]+)"|([a-z0-9-]+)): \{$/);
    if (match) keys.push({ slug: match[1] ?? match[2], index: i });
  }
  const index = keys.findIndex((key) => key.slug === slug);
  if (index === -1) return [];

  const startIndex = keys[index].index;
  let endIndex = lines.findIndex((line, i) => i > startIndex && line === "};");
  if (index + 1 < keys.length) endIndex = keys[index + 1].index - 1;
  if (endIndex < startIndex) return [];

  const ranges: Range[] = [{ file: COPY_FILE, start: startIndex + 1, end: endIndex + 1 }];

  const hrefAt = lines.findIndex((line) => line.startsWith("const WDM_SERVICE_HREF"));
  if (hrefAt !== -1) {
    for (let i = hrefAt + 1; i < lines.length; i++) {
      if (lines[i] === "};") break;
      const quoted = lines[i].includes(`"${slug}"`);
      const bare = lines[i].startsWith(`  ${slug}:`);
      if (quoted || bare) {
        ranges.push({ file: COPY_FILE, start: i + 1, end: i + 1 });
        break;
      }
    }
  }

  if (slug === "medical-weight-loss") {
    for (const file of [COPY_FILE, "src/lib/prelaunch.ts"]) {
      const source = readLines(file);
      for (const marker of ["MEDICAL_WEIGHT_LOSS_PRICE =", "MEDICAL_WEIGHT_LOSS_COST_QUESTION ="]) {
        const at = source.findIndex((line) => line.includes(marker));
        if (at !== -1) ranges.push({ file, start: at + 1, end: at + 1 });
      }
    }
  }

  return ranges;
}

function servicesIndexRange(): Range | null {
  const lines = readLines(COPY_FILE);
  const start = lines.findIndex((line) => line.startsWith("export const PRELAUNCH_SERVICES_INDEX"));
  if (start === -1) return null;
  const end = lines.findIndex((line, i) => i > start && line === "};");
  if (end === -1) return null;
  return { file: COPY_FILE, start: start + 1, end: end + 1 };
}

function pageModule(path: string): string | null {
  if (path === "/") return "src/app/page.tsx";
  const exact = `src/app${path}/page.tsx`;
  if (existsSync(resolve(ROOT, exact))) return exact;
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "services" && parts.length === 2) return "src/app/services/[category]/page.tsx";
  if (parts[0] === "services" && parts.length === 3) {
    return "src/app/services/[category]/[service]/page.tsx";
  }
  if (parts[0] === "team" && parts.length === 2) return "src/app/team/[slug]/page.tsx";
  return null;
}

function dateFor(path: string): string | null {
  // Coming-soon service URLs share src/app/services/[category]/page.tsx.
  // Date the copy that belongs to this id, not the shared template.
  if (!IS_OPEN && path.startsWith("/services/")) {
    const slug = path.slice("/services/".length);
    if (PRELAUNCH_IDS.has(slug)) {
      const fromCopy = latest(copyRanges(slug).map(rangeDate));
      if (fromCopy) return fromCopy;
    }
  }

  if (path === "/services") {
    const dates: Array<string | null> = [fileDate("src/app/services/page.tsx")];
    if (!IS_OPEN) {
      const index = servicesIndexRange();
      if (index) dates.push(rangeDate(index));
    }
    return latest(dates);
  }

  if (path === "/") {
    const files = ["src/app/page.tsx"];
    // Coming-soon home body and FAQ copy. The open home does not render them.
    if (!IS_OPEN) files.push("src/components/ComingSoon.tsx", "src/lib/prelaunch.ts");
    return latest(files.map(fileDate));
  }

  if (path === "/about") {
    return latest([fileDate("src/app/about/page.tsx"), fileDate("src/lib/about-page.ts")]);
  }

  if (path === "/faq") {
    return latest([
      fileDate("src/app/faq/page.tsx"),
      fileDate("src/lib/faq-page.ts"),
      fileDate("src/components/FaqAnkeny.tsx"),
    ]);
  }

  const guideCopy: Record<string, string> = {
    [NEUROMODULATOR_GUIDE_PATH]: "src/lib/neuromodulator-guide.ts",
    [BOTOX_DURATION_GUIDE_PATH]: "src/lib/botox-duration-guide.ts",
  };
  if (guideCopy[path]) {
    return latest([fileDate(`src/app${path}/page.tsx`), fileDate(guideCopy[path])]);
  }

  const page = pageModule(path);
  return page ? fileDate(page) : null;
}

function main() {
  if (!fullHistory()) {
    console.log(
      "sitemap-lastmod: git history is shallow or unavailable; keeping the committed date map"
    );
    return;
  }

  const dates: Record<string, string> = {};
  for (const entry of sitemapEntries(IS_OPEN)) {
    const date = dateFor(entry.path);
    if (!date) {
      console.warn(`sitemap-lastmod: no git date for ${entry.path}; sitemap will omit <lastmod>`);
      continue;
    }
    dates[entry.path] = date;
  }

  if (Object.keys(dates).length === 0 && existsSync(OUT)) {
    console.warn("sitemap-lastmod: git returned no dates; leaving the committed map in place");
    return;
  }

  const ordered = Object.fromEntries(Object.keys(dates).sort().map((path) => [path, dates[path]]));
  const json = `${JSON.stringify(ordered, null, 2)}\n`;
  if (!existsSync(OUT) || readFileSync(OUT, "utf8") !== json) {
    writeFileSync(OUT, json);
  }
  const distinct = new Set(Object.values(ordered)).size;
  console.log(
    `sitemap-lastmod: ${Object.keys(ordered).length} pages, ${distinct} distinct commit dates`
  );
}

main();
