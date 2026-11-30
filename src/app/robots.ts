import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// robots.txt — allow full crawl (the Coming Soon page is meant to be indexed
// so Google starts finding the Ankeny site) and point at the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
