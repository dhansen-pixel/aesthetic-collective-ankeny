"use client";

// SiteChrome.tsx — renders the main-site header/footer/welcome-popup around page
// content, EXCEPT on /lp/* landing pages, which are intentionally standalone
// (no main-site nav/footer/links) per the landing-page guardrails. Future /lp/*
// routes automatically get the clean, chrome-free shell.

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WelcomePopup } from "./WelcomePopup";
import { BoulevardScript } from "./BoulevardScript";

/** True for landing-page routes that must render without site chrome. */
function isLandingPage(pathname: string | null): boolean {
  return !!pathname && (pathname === "/lp" || pathname.startsWith("/lp/"));
}

export function SiteChrome({
  reviewCount,
  children,
}: {
  reviewCount: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const bare = isLandingPage(pathname);

  if (bare) {
    return <main>{children}</main>;
  }

  return (
    <>
      <BoulevardScript />
      <WelcomePopup />
      <Header reviewCount={reviewCount} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
