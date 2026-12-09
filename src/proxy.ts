// proxy.ts — the Coming Soon gate (Next 16 "proxy", formerly middleware).
//
// While SITE_STATUS is "coming-soon" (src/lib/site-config.ts):
// - /, /services, the home-preview service pages, and the neuromodulator
//   guide stay public
// - /about, /contact, /faq, /team, and /opening-list permanently redirect
//   (308) to the homepage or the matching section on it
// - every other matched URL is rewritten to a missing path so Next returns
//   not-found.tsx with a real 404 (the browser URL does not change)
//
// The old catch-all 307 to "/" made unknown URLs (for example /random-test-123)
// serve the homepage with 200, which Google treats as soft 404s.
// Flip SITE_STATUS to "open" and this does nothing.

import { NextResponse, type NextRequest } from "next/server";
import { isComingSoonPublicPath } from "@/lib/prelaunch";
import { IS_OPEN } from "@/lib/site-config";

/** Exact paths that should keep sending people to the coming-soon homepage. */
const COMING_SOON_REDIRECTS: Record<string, string> = {
  // No #about section — the homepage is the location intro.
  "/about": "/",
  // The address is in the homepage hero; there is no #contact section.
  "/contact": "/",
  "/faq": "/#faq",
  "/opening-list": "/#opening-list",
  "/team": "/#team",
};

function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function proxy(request: NextRequest) {
  if (IS_OPEN) return NextResponse.next();

  const path = normalizePath(request.nextUrl.pathname);
  if (isComingSoonPublicPath(path)) return NextResponse.next();

  const destination = COMING_SOON_REDIRECTS[path];
  if (destination) {
    // 308 is Next's permanent redirect. Google treats it the same as 301.
    return NextResponse.redirect(new URL(destination, request.url), 308);
  }

  // Rewrite, don't redirect. The requested URL stays in place and Next renders
  // not-found.tsx with a 404, instead of the homepage with a 200.
  const missing = request.nextUrl.clone();
  missing.pathname = "/__prelaunch-miss";
  return NextResponse.rewrite(missing);
}

export const config = {
  // Everything except: the home page itself, Next internals, metadata files
  // (robots/sitemap/icons/manifest), opening-list confirmation pages, and
  // static assets in /public. Exact /opening-list is matched so it can 308
  // to /#opening-list; /opening-list/thanks (and the other results) are not.
  matcher: [
    "/((?!_next/|api/|opening-list/|__prelaunch-miss$|robots\\.txt$|sitemap\\.xml$|sitemap\\.xsl$|manifest\\.webmanifest$|favicon\\.ico$|icon|apple-icon|brand/|.*\\.[a-zA-Z0-9]+$).+)",
  ],
};
