import type { Metadata } from "next";

// Isolated layout for paid (PPC) landing pages under /lp/*.
//
// CRITICAL — Google Ads policy isolation: these pages must NOT expose any path
// to the main site, whose menu surfaces services that violate Google Ads
// healthcare policy. SiteChrome already omits the Header/Footer/popup/booking
// script on /lp/* paths; this layout adds nothing back. No nav, and NO links
// out to the main site. The only actions a visitor can take are the conversion
// actions on the page itself (call, or the on-page lead form). Each landing
// page supplies its own minimal, self-contained chrome.
//
// SEO: these PPC pages are NOINDEX. They target the same West Des Moines
// keywords as the main site, so indexing them would cannibalize the main
// site's organic rankings. They're reached via paid ads (direct URL), not
// organic search — so noindex,nofollow is correct, they're excluded from the
// sitemap, and robots.txt disallows /lp/.

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function LpLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
