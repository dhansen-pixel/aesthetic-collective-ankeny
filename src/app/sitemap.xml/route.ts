// Custom sitemap route (instead of the metadata `sitemap.ts`) so we can attach an
// XSLT stylesheet (<?xml-stylesheet?>) — Next's MetadataRoute.Sitemap can't emit
// that processing instruction. The stylesheet (/sitemap.xsl) only affects how the
// file looks in a browser; crawlers ignore it and read the raw XML. Output is the
// same sitemaps.org urlset as before. Entries are still generated from the data
// layer so the sitemap stays in sync as pages are added.

import { CATEGORIES, LOCATIONS, POSTS, SERVICES, SITE_URL, TEAM } from "@/lib/site";

type Entry = {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
};

function buildEntries(): Entry[] {
  const core: Entry[] = [
    { path: "/", changefreq: "weekly", priority: 1.0 },
    { path: "/about", changefreq: "monthly", priority: 0.8 },
    { path: "/contact", changefreq: "monthly", priority: 0.8 },
    { path: "/book", changefreq: "monthly", priority: 0.8 },
    { path: "/reviews", changefreq: "weekly", priority: 0.7 },
    { path: "/faq", changefreq: "monthly", priority: 0.6 },
    { path: "/services", changefreq: "monthly", priority: 0.9 },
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
    ...TEAM.map((m) => ({
      path: `/team/${m.slug}`,
      changefreq: "monthly" as const,
      priority: 0.5,
    })),
  ];

  const locations: Entry[] = [
    { path: "/west-des-moines-med-spa", changefreq: "monthly", priority: 0.9 },
    ...LOCATIONS.map((l) => ({
      path: `/locations/${l.slug}`,
      changefreq: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const blog: Entry[] = [
    { path: "/blog", changefreq: "weekly", priority: 0.6 },
    ...POSTS.map((p) => ({
      path: `/blog/${p.slug}`,
      changefreq: "yearly" as const,
      priority: 0.5,
    })),
  ];

  const utility: Entry[] = [
    { path: "/financing", changefreq: "yearly", priority: 0.5 },
    { path: "/referral-program", changefreq: "yearly", priority: 0.5 },
    { path: "/gift-cards", changefreq: "yearly", priority: 0.5 },
    { path: "/privacy-policy", changefreq: "yearly", priority: 0.2 },
  ];

  return [...core, ...categories, ...services, ...team, ...locations, ...blog, ...utility];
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
