import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Btn, Eyebrow, Rule, TwoLine } from "@/components/ui";
import { GUIDE_NAV_LABEL as DURATION_GUIDE_NAV_LABEL } from "@/lib/botox-duration-guide";
import { GUIDE_NAV_LABEL, NEUROMODULATOR_GUIDE_PATH } from "@/lib/neuromodulator-guide";
import { BOTOX_DURATION_GUIDE_PATH, PRELAUNCH_SERVICES, STANDALONE_PRELAUNCH_PAGES } from "@/lib/prelaunch";
import { FOOTER_LOCATION_LINE, NAP } from "@/lib/site";
import { IS_OPEN, OPENING, WDM } from "@/lib/site-config";

const ADDRESS = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;

// not-found cannot rely on the root layout's homepage canonical. A 404 that
// points canonical at "/" is the duplicate-URL signal this page exists to stop.
export const metadata: Metadata = {
  title: { absolute: "Page not found | Aesthetic Collective" },
  description: `This page isn't part of the Aesthetic Collective Ankeny site. Opening ${OPENING} at ${ADDRESS}.`,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

const linkStyle: CSSProperties = {
  color: "var(--ac-navy)",
  font: "var(--ac-body-f)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
  minHeight: 44,
  display: "inline-flex",
  alignItems: "center",
};

function ComingSoonNotFound() {
  const pages = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
    { href: "/services", label: "Services" },
    ...PRELAUNCH_SERVICES.map((service) => ({
      href: `/services/${service.id}`,
      label: service.name,
    })),
    ...STANDALONE_PRELAUNCH_PAGES.map((page) => ({
      href: `/services/${page.id}`,
      label: page.name,
    })),
    { href: NEUROMODULATOR_GUIDE_PATH, label: GUIDE_NAV_LABEL },
    { href: BOTOX_DURATION_GUIDE_PATH, label: DURATION_GUIDE_NAV_LABEL },
    { href: "/#opening-list", label: "Opening list" },
  ];

  return (
    <main id="main-content" tabIndex={-1} style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <section className="ac-on-dark" style={{ background: "var(--ac-ink)", color: "var(--ac-porcelain)" }}>
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "64px var(--ac-gutter) 56px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <Image
            src="/brand/logo-ac-blush.svg"
            alt="Aesthetic Collective"
            width={64}
            height={55}
            style={{ height: 64, width: "auto" }}
            priority
            unoptimized
          />
          <Eyebrow color="var(--ac-rose-taupe)">404</Eyebrow>
          <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-porcelain)", margin: 0 }}>
            <TwoLine text="Page not found" />
          </h1>
          <Rule style={{ margin: "0 auto" }} />
          <p style={{ font: "var(--ac-lead)", color: "rgba(250,246,245,.85)", margin: 0, maxWidth: 560 }}>
            This page isn&apos;t part of the Ankeny site. Aesthetic Collective is opening here in {OPENING}.
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-cream-2)", margin: 0 }}>{ADDRESS}</p>
        </div>
      </section>

      <section style={{ background: "var(--ac-cream)", flex: 1 }}>
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "var(--ac-space-7) var(--ac-gutter)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 28,
          }}
        >
          <nav aria-label="Available pages">
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} style={linkStyle}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <Btn variant="primary" href={WDM.bookUrl} external>
              Book in West Des Moines
            </Btn>
            <a
              href={`tel:${WDM.phoneRaw}`}
              className="ac-btn ac-btn--outline"
              style={{ whiteSpace: "normal", textAlign: "center", maxWidth: "100%" }}
            >
              West Des Moines {WDM.phone}
            </a>
          </div>
        </div>
      </section>

      <footer
        className="ac-on-dark"
        style={{
          background: "var(--ac-ink)",
          color: "var(--ac-on-ink)",
          font: "var(--ac-small)",
          textAlign: "center",
          padding: "26px var(--ac-gutter)",
        }}
      >
        <p style={{ margin: "8px 0 0" }}>{FOOTER_LOCATION_LINE}</p>
        <p style={{ margin: "8px 0 0" }}>© 2026 Aesthetic Collective · Ankeny, IA</p>
      </footer>
    </main>
  );
}

function OpenNotFound() {
  return (
    <section
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 22,
        padding: "var(--ac-space-7) var(--ac-gutter)",
        background: "var(--ac-cream)",
      }}
    >
      <Eyebrow>404</Eyebrow>
      <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>
        <TwoLine text="Page not found" />
      </h1>
      <p style={{ font: "var(--ac-lead)", color: "var(--ac-body)", margin: 0, maxWidth: 520 }}>
        The page you&apos;re looking for has moved or no longer exists. Let&apos;s get you back to caring for
        your skin.
      </p>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <Btn variant="primary" href="/">
          Back Home
        </Btn>
        <Btn variant="outline" href="/about">
          About
        </Btn>
        <Btn variant="outline" href="/services">
          Browse Treatments
        </Btn>
        <Btn variant="outline" href="/contact">
          Contact
        </Btn>
        {NAP.phoneRaw ? (
          <Btn variant="text" href={`tel:${NAP.phoneRaw}`} external>
            Call {NAP.phone}
          </Btn>
        ) : null}
      </div>
    </section>
  );
}

export default function NotFound() {
  if (!IS_OPEN) return <ComingSoonNotFound />;
  return <OpenNotFound />;
}
