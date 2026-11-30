import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { GoogleTagManager, GTM_ID } from "@/components/GoogleTagManager";
import { NAP, SITE_URL } from "@/lib/site";
import { jsonLd, organizationSchema, websiteSchema } from "@/lib/schema";
import { getReviewStats } from "@/lib/featurable";
import { OG_IMAGE_URL } from "@/lib/cloudinary";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Med Spa & Wellness in West Des Moines, IA | ${NAP.name}`,
    template: `%s | ${NAP.name}`,
  },
  description:
    "Botox, fillers, laser, facials & hormone therapy by ICU-trained nurses at Aesthetic Collective in West Des Moines. Book your free consultation.",
  applicationName: NAP.name,
  keywords: [
    "med spa west des moines",
    "botox west des moines",
    "dermal fillers west des moines",
    "laser hair removal west des moines",
    "microneedling des moines",
    "hormone therapy des moines iowa",
    "med spa near me",
  ],
  authors: [{ name: NAP.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: NAP.name,
    title: `Med Spa & Wellness in West Des Moines, IA | ${NAP.name}`,
    description:
      "Botox, fillers, laser, facials & hormone therapy by ICU-trained nurses. Rated 5.0 on Google by West Des Moines patients.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: `Inside ${NAP.name} — our West Des Moines med spa`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Med Spa & Wellness in West Des Moines, IA | ${NAP.name}`,
    description:
      "Botox, fillers, laser, facials & hormone therapy by ICU-trained nurses in West Des Moines.",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  themeColor: "#33342F",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { totalCount } = await getReviewStats();
  return (
    <html lang="en" className={figtree.variable}>
      <head>
        {/* Resource hints for the critical third-party origins: Cloudinary (all
            imagery incl. the LCP hero) and Google Tag Manager. preconnect warms
            the TLS/DNS handshake; dns-prefetch is the fallback for older browsers. */}
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        {/* Google Tag Manager (noscript fallback) — must be immediately after
            <body> opens, per GTM's install requirements. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(organizationSchema(), websiteSchema()),
          }}
        />
        <GoogleTagManager />
        {/* Header / Footer / welcome popup / booking script — rendered by
            SiteChrome for main-site routes, and omitted on /lp/* landing pages
            so those stay standalone (no main-site nav or links). */}
        <SiteChrome reviewCount={totalCount}>{children}</SiteChrome>
      </body>
    </html>
  );
}
