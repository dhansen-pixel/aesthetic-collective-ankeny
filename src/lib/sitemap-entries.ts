// Sitemap URL list. Shared by the XML route and the lastmod prebuild so a
// new public page is dated from git instead of being stamped with build time.

import {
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

// Coming Soon: home, /about, the pre-opening service pages, medical weight
// loss, and the neuromodulator guide. Open: the full site, including /about
// and the guide. /llms.txt is a text file, not a page, so it is not listed.
export function sitemapEntries(isOpen: boolean): SitemapEntry[] {
  const guide: SitemapEntry = {
    path: NEUROMODULATOR_GUIDE_PATH,
    changefreq: "monthly",
    priority: 0.6,
  };
  if (!isOpen) {
    return [
      { path: "/", changefreq: "weekly", priority: 1.0 },
      { path: "/about", changefreq: "monthly", priority: 0.6 },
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
      guide,
    ];
  }

  const core: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: 1.0 },
    { path: "/about", changefreq: "monthly", priority: 0.7 },
    { path: "/services", changefreq: "monthly", priority: 0.9 },
    { path: "/contact", changefreq: "monthly", priority: 0.8 },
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
  return [...core, ...categories, ...services, ...team, guide];
}
