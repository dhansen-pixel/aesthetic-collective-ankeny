// proxy.ts — the Coming Soon gate (Next 16 "proxy", formerly middleware).
//
// While SITE_STATUS is "coming-soon" (src/lib/site-config.ts), every page URL
// except the home page temporarily redirects (307) to "/", so the full site —
// already built — stays hidden. The opening-list form (/api/opening-list) and
// its confirmation pages (/opening-list) stay reachable. Flip SITE_STATUS to
// "open" and this does nothing; no other code changes needed.

import { NextResponse, type NextRequest } from "next/server";
import { IS_OPEN } from "@/lib/site-config";

export function proxy(request: NextRequest) {
  if (IS_OPEN) return NextResponse.next();
  return NextResponse.redirect(new URL("/", request.url), 307);
}

export const config = {
  // Everything except: the home page itself, Next internals, metadata files
  // (robots/sitemap/icons/manifest) and static assets in /public.
  matcher: [
    "/((?!_next/|api/|opening-list(?:/|$)|robots\\.txt$|sitemap\\.xml$|sitemap\\.xsl$|manifest\\.webmanifest$|favicon\\.ico$|icon|apple-icon|brand/|.*\\.[a-zA-Z0-9]+$).+)",
  ],
};
