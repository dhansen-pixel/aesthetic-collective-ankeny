// Custom sitemap route (instead of the metadata `sitemap.ts`) so we can attach an
// XSLT stylesheet (<?xml-stylesheet?>) — Next's MetadataRoute.Sitemap can't emit
// that processing instruction. The stylesheet (/sitemap.xsl) only affects how the
// file looks in a browser; crawlers ignore it and read the raw XML. Output is the
// same sitemaps.org urlset as before. Entries are still generated from the data
// layer so the sitemap stays in sync as pages are added.
//
// <lastmod> is the committed git committer date for that page
// (src/lib/sitemap-lastmod.json, written by scripts/sitemap-lastmod.ts). It is
// never the build time. A page with no committed date omits <lastmod>.

import lastmodByPath from "@/lib/sitemap-lastmod.json";
import { sitemapEntries } from "@/lib/sitemap-entries";
import { SITE_URL } from "@/lib/site";
import { IS_OPEN } from "@/lib/site-config";

// `git log --format=%cI` — W3C datetime with a numeric offset.
const COMMITTER_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;

function lastmodFor(path: string): string | null {
  const value = (lastmodByPath as Record<string, unknown>)[path];
  return typeof value === "string" && COMMITTER_ISO.test(value) ? value : null;
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const dynamic = "force-static";

export async function GET() {
  const urls = sitemapEntries(IS_OPEN)
    .map((entry) => {
      const lastmod = lastmodFor(entry.path);
      const lastmodLine = lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "";
      return (
        `  <url>\n` +
        `    <loc>${escapeXml(SITE_URL + entry.path)}</loc>\n` +
        lastmodLine +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority.toFixed(1)}</priority>\n` +
        `  </url>`
      );
    })
    .join("\n");

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urls}\n` +
    `</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
