import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { GoogleTagManager, GTM_ID } from "@/components/GoogleTagManager";
import { PRELAUNCH_META_DESCRIPTION } from "@/lib/prelaunch";
import { NAP, SITE_URL } from "@/lib/site";
import { IS_OPEN } from "@/lib/site-config";
import { OG_IMAGE_ALT, OG_IMAGE_URL } from "@/lib/cloudinary";

// Latin variable Figtree (weights 300–700), vendored in src/fonts.
// next/font/google fetches the files from Google during `next build`, which
// failed a Vercel build on 2026-12-07. Local files keep that fetch out of the build.
const figtree = localFont({
  src: "../fonts/Figtree-Variable.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-figtree",
  adjustFontFallback: "Arial",
  preload: true,
});

const DEFAULT_TITLE = "Med Spa in Ankeny, IA | Aesthetic Collective";
const DEFAULT_DESCRIPTION = IS_OPEN
  ? "Aesthetic Collective Ankeny at 1345 SW Park Square Dr — injectables, facials & skin treatments, and functional medicine & wellness."
  : PRELAUNCH_META_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${NAP.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: NAP.name,
  authors: [{ name: NAP.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: NAP.locationName,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  // Indexable in BOTH modes — the Coming Soon page should be discoverable.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  themeColor: "#33342F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body>
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <GoogleTagManager />
        {/* SITE_STATUS (src/lib/site-config.ts): Coming Soon renders its own
            minimal page from app/page.tsx; the open site gets the full chrome. */}
        {IS_OPEN ? <SiteChrome>{children}</SiteChrome> : children}
      </body>
    </html>
  );
}
