// Sitemap URL list. Shared by the XML route and the lastmod prebuild so a
// new public page is dated from git instead of being stamped with build time.

import {
  BOTOX_DURATION_GUIDE_PATH,
  NEUROMODULATOR_GUIDE_PATH,
  PRELAUNCH_SERVICES,
  STANDALONE_PRELAUNCH_PAGES,
} from "./prelaunch";
import { CATEGORIES, SERVICES, TEAM } from "./site";

export type SitemapEntry = {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
};

// Coming Soon: home, /about, /faq, the pre-opening service pages, medical
// weight loss, and the guides. Open: the full site, including /about, /faq,
// and the guides. /llms.txt is a text file, not a page, so it is not listed.
export function sitemapEntries(isOpen: boolean): SitemapEntry[] {
  const guides: SitemapEntry[] = [NEUROMODULATOR_GUIDE_PATH, BOTOX_DURATION_GUIDE_PATH].map(
    (path) => ({
      path,
      changefreq: "monthly",
      priority: 0.6,
    })
  );
  if (!isOpen) {
    return [
      { path: "/", changefreq: "weekly", priority: 1.0 },
      { path: "/about", changefreq: "monthly", priority: 0.6 },
      { path: "/faq", changefreq: "monthly", priority: 0.6 },
      { path: "/accessibility", changefreq: "yearly", priority: 0.2 },
      { path: "/services", changefreq: "monthly", priority: 0.8 },
      ...PRELAUNCH_SERVICES.map(
        (service): SitemapEntry => ({
          path: `/services/${service.id}`,
          changefreq: "monthly",
          priority: 0.7,
        })
      ),
      ...STANDALONE_PRELAUNCH_PAGES.map(
        (page): SitemapEntry => ({
          path: `/services/${page.id}`,
          changefreq: "monthly",
          priority: 0.7,
        })
      ),
      ...guides,
    ];
  }

  const core: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: 1.0 },
    { path: "/about", changefreq: "monthly", priority: 0.7 },
    { path: "/faq", changefreq: "monthly", priority: 0.6 },
    { path: "/services", changefreq: "monthly", priority: 0.9 },
    { path: "/contact", changefreq: "monthly", priority: 0.8 },
    { path: "/accessibility", changefreq: "yearly", priority: 0.2 },
  ];
  const categories: SitemapEntry[] = CATEGORIES.map((c) => ({
    path: `/services/${c.slug}`,
    changefreq: "monthly",
    priority: 0.8,
  }));
  const services: SitemapEntry[] = SERVICES.map((s) => ({
    path: `/services/${s.cat}/${s.slug}`,
    changefreq: "monthly",
    priority: 0.8,
  }));
  const team: SitemapEntry[] = [
    { path: "/team", changefreq: "monthly", priority: 0.7 },
    ...TEAM.map((m) => ({
      path: `/team/${m.slug}`,
      changefreq: "monthly" as const,
      priority: 0.5,
    })),
  ];
  return [...core, ...categories, ...services, ...team, ...guides];
}

/** Coming-soon URLs that must be listed. Kept next to the generator so a new public page is not forgotten. */
export const COMING_SOON_SITEMAP_PATHS: readonly string[] = [
  "/",
  "/about",
  "/faq",
  "/accessibility",
  "/services",
  ...PRELAUNCH_SERVICES.map((service) => `/services/${service.id}`),
  ...STANDALONE_PRELAUNCH_PAGES.map((page) => `/services/${page.id}`),
  NEUROMODULATOR_GUIDE_PATH,
  BOTOX_DURATION_GUIDE_PATH,
];

function assertComingSoonSitemap() {
  const listed = sitemapEntries(false).map((entry) => entry.path);
  for (const path of COMING_SOON_SITEMAP_PATHS) {
    if (!listed.includes(path)) throw new Error(`Coming-soon sitemap is missing ${path}`);
  }
  if (listed.length !== COMING_SOON_SITEMAP_PATHS.length) {
    throw new Error("Coming-soon sitemap has a URL that is not a live Ankeny page");
  }
  const open = new Set(sitemapEntries(true).map((entry) => entry.path));
  for (const path of [NEUROMODULATOR_GUIDE_PATH, BOTOX_DURATION_GUIDE_PATH]) {
    if (!open.has(path)) throw new Error(`Open sitemap is missing ${path}`);
  }
}

assertComingSoonSitemap();
