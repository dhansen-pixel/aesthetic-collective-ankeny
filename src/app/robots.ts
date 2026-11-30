import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// robots.txt — allow full crawl, except /lp/* landing pages. Those are paid-ad
// destinations (and conversion/thank-you pages) that should not be crawled or
// indexed organically. (Legacy WordPress disallow paths /portfolio/,
// /services-west-des-moines/, /cherry-payment-west-des-moines-test/ were removed
// 2026-06-07: those URLs don't exist on this Next.js site.)
// Host + sitemap point at the canonical apex domain (SITE_URL).

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/lp/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
