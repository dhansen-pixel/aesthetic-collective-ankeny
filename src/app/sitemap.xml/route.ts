// Custom sitemap route (instead of the metadata `sitemap.ts`) so we can attach an
// XSLT stylesheet (<?xml-stylesheet?>) — Next's MetadataRoute.Sitemap can't emit
// that processing instruction. The stylesheet (/sitemap.xsl) only affects how the
// file looks in a browser; crawlers ignore it and read the raw XML. Output is the
// same sitemaps.org urlset as before. Entries are still generated from the data
// layer so the sitemap stays in sync as pages are added.

import { NEUROMODULATOR_GUIDE_PATH, PRELAUNCH_SERVICES, STANDALONE_PRELAUNCH_PAGES } from "@/lib/prelaunch";
import { CATEGORIES, SERVICES, SITE_URL, TEAM } from "@/lib/site";
import { IS_OPEN } from "@/lib/site-config";

type Entry = {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
};

// Coming Soon mode: the home page, /about, the pre-opening service pages,
// medical weight loss, the neuromodulator guide, and llms.txt.
// Open mode: every page of the full site, including /about and the guide.
function buildEntries(): Entry[] {
  const guide: Entry = { path: NEUROMODULATOR_GUIDE_PATH, changefreq: "monthly", priority: 0.6 };
  if (!IS_OPEN) {
    return [
      { path: "/", changefreq: "weekly", priority: 1.0 },
      { path: "/about", changefreq: "monthly", priority: 0.6 },
      { path: "/services", changefreq: "monthly", priority: 0.8 },
      ...PRELAUNCH_SERVICES.map(
        (service): Entry => ({
          path: `/services/${service.id}`,
          changefreq: "monthly",
          priority: 0.7,
        })
      ),
      ...STANDALONE_PRELAUNCH_PAGES.map(
        (page): Entry => ({
          path: `/services/${page.id}`,
          changefreq: "monthly",
          priority: 0.7,
        })
      ),
      guide,
      { path: "/llms.txt", changefreq: "monthly", priority: 0.3 },
    ];
  }

  const core: Entry[] = [
    { path: "/", changefreq: "weekly", priority: 1.0 },
    { path: "/about", changefreq: "monthly", priority: 0.7 },
    { path: "/services", changefreq: "monthly", priority: 0.9 },
    { path: "/contact", changefreq: "monthly", priority: 0.8 },
  ];
  const categories: Entry[] = CATEGORIES.map((c) => ({
    path: `/services/${c.slug}`,
    changefreq: "monthly",
    priority: 0.8,
  }));
  const services: Entry[] = SERVICES.map((s) => ({
    path: `/services/${s.cat}/${s.slug}`,
    changefreq: "monthly",
    priority: 0.8,
  }));
  const team: Entry[] = [
    { path: "/team", changefreq: "monthly", priority: 0.7 },
    ...TEAM.map((m) => ({ path: `/team/${m.slug}`, changefreq: "monthly" as const, priority: 0.5 })),
  ];
  return [...core, ...categories, ...services, ...team, guide];
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const dynamic = "force-static";

export async function GET() {
  const lastmod = new Date().toISOString();
  const entries = buildEntries();

  const urls = entries
    .map(
      (e) =>
        `  <url>\n` +
        `    <loc>${escapeXml(SITE_URL + e.path)}</loc>\n` +
        `    <lastmod>${lastmod}</lastmod>\n` +
        `    <changefreq>${e.changefreq}</changefreq>\n` +
        `    <priority>${e.priority.toFixed(1)}</priority>\n` +
        `  </url>`
    )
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
