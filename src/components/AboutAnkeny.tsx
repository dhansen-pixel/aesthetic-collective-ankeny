// About Aesthetic Collective Ankeny.
// Coming-soon mode uses the same minimal chrome as the service pages (no
// Ankeny phone or booking placeholder). Open mode sits in the site header
// and footer. Copy and JSON-LD live in src/lib/about-page.ts.

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "./snippets";
import { Btn, Eyebrow, Rule, TwoLine } from "./ui";
import {
  ABOUT_CRUMB,
  ABOUT_EYEBROW,
  ABOUT_H1,
  ABOUT_META_DESCRIPTION,
  ABOUT_PATH,
  ANKENY_HEADING,
  ANKENY_INTRO,
  BOOK_LABEL,
  BOOK_TEXT,
  FOUNDER_SENTENCE,
  OPENING_LIST_TEXT,
  SERVICES_LINK_LABEL,
  TEAM_SENTENCE,
  WHERE_HEADING,
  WDM_LOCATION,
  aboutJsonLd,
  ankenyAddressLine,
  plannedServiceLines,
  profileLinks,
  type IdentityLink,
} from "@/lib/about-page";
import { FOOTER_LOCATION_LINE, NAP } from "@/lib/site";
import { IS_OPEN, WDM } from "@/lib/site-config";

const sectionPad: CSSProperties = {
  maxWidth: 1100,
  margin: "0 auto",
  padding: "var(--ac-space-7) var(--ac-gutter)",
};

const prose: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 16,
  maxWidth: 720,
};

const contentLink: CSSProperties = {
  color: "var(--ac-navy)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
};

const navLink: CSSProperties = {
  color: "var(--ac-porcelain)",
  fontFamily: "var(--ac-font)",
  fontWeight: 500,
  fontSize: 13,
  lineHeight: "20px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  textDecoration: "none",
  minHeight: 44,
  display: "inline-flex",
  alignItems: "center",
};

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} style={contentLink} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="ac-sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function WithUrl({ text, url }: { text: string; url: string }) {
  const [before, after] = text.split(url);
  if (after === undefined) return <>{text}</>;
  return (
    <>
      {before}
      <ExternalLink href={url}>{url}</ExternalLink>
      {after}
    </>
  );
}

function Crumbs() {
  return (
    <nav aria-label="Breadcrumb" style={{ font: "var(--ac-small)", color: "var(--ac-muted)" }}>
      <Link href="/" style={contentLink}>
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{ABOUT_CRUMB}</span>
    </nav>
  );
}

function LocationCard({
  heading,
  linkLabel,
  href,
  address,
  phone,
  phoneRaw,
  phoneNote,
}: {
  heading: string;
  linkLabel: string;
  href: string;
  address: string;
  phone: string;
  phoneRaw: string;
  phoneNote: string;
}) {
  return (
    <article
      style={{
        background: "var(--ac-porcelain)",
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <h3 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>{heading}</h3>
      <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
        <ExternalLink href={href}>{linkLabel}</ExternalLink>
      </p>
      <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{address}</p>
      <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
        <a href={`tel:${phoneRaw}`} style={contentLink}>
          {phone}
        </a>
      </p>
      <p style={{ font: "var(--ac-small)", color: "var(--ac-muted)", margin: 0 }}>{phoneNote}</p>
    </article>
  );
}

function ProfileLinks({ links }: { links: readonly IdentityLink[] }) {
  if (links.length === 0) return null;
  return (
    <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? " · " : null}
          <ExternalLink href={link.href}>{link.label}</ExternalLink>
        </span>
      ))}
    </p>
  );
}

function AboutArticle() {
  const services = plannedServiceLines();
  return (
    <>
      <article style={{ background: "var(--ac-porcelain)" }}>
        <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 22 }}>
          <Crumbs />
          <div style={{ ...prose, gap: 18 }}>
            <Eyebrow>{ABOUT_EYEBROW}</Eyebrow>
            <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text={ABOUT_H1} />
            </h1>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{ABOUT_META_DESCRIPTION}</p>
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{FOUNDER_SENTENCE}</p>
            <ProfileLinks links={profileLinks()} />
          </div>
        </div>
      </article>

      <section aria-labelledby="where-heading" style={{ background: "var(--ac-cream)" }}>
        <div style={sectionPad}>
          <div style={{ ...prose, marginBottom: 28 }}>
            <h2 id="where-heading" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text={WHERE_HEADING} />
            </h2>
            <Rule />
          </div>
          <div style={{ maxWidth: 520 }}>
            <LocationCard {...WDM_LOCATION} />
          </div>
        </div>
      </section>

      <section aria-labelledby="ankeny-heading" style={{ background: "var(--ac-porcelain)" }}>
        <div style={{ ...sectionPad, ...prose }}>
          <h2 id="ankeny-heading" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text={ANKENY_HEADING} />
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{ANKENY_INTRO}</p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            <a href={NAP.mapUrl} style={contentLink} target="_blank" rel="noopener noreferrer">
              {ankenyAddressLine()}
              <span className="ac-sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{TEAM_SENTENCE}</p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            <Link href="/services" style={contentLink}>
              {SERVICES_LINK_LABEL}
            </Link>
          </p>
          <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
            {services.map((service) => (
              <li key={service.href} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)" }}>
                <Link href={service.href} style={contentLink}>
                  {service.text}
                </Link>
              </li>
            ))}
          </ul>
          {IS_OPEN ? null : (
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              <Link href="/#opening-list" style={contentLink}>
                {OPENING_LIST_TEXT}
              </Link>
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="book-heading" style={{ background: "var(--ac-cream)" }}>
        <div style={{ ...sectionPad, ...prose }}>
          <h2 id="book-heading" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text={BOOK_LABEL} />
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            <WithUrl text={BOOK_TEXT} url={WDM.bookUrl} />
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
            <Btn variant="primary" href={WDM.bookUrl} external>
              {BOOK_LABEL}
            </Btn>
            <Btn variant="outline" href="/services">
              Services
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="ac-on-dark" style={{ background: "var(--ac-ink)", color: "var(--ac-porcelain)" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "18px var(--ac-gutter)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <Link href="/" style={{ display: "inline-flex", alignItems: "center" }}>
            <Image
              src="/brand/logo-ac-blush.svg"
              alt="Aesthetic Collective"
              width={48}
              height={41}
              style={{ height: 48, width: "auto" }}
              loading="eager"
              unoptimized
            />
          </Link>
          <nav aria-label="Primary" style={{ display: "flex", flexWrap: "wrap", gap: "0 18px" }}>
            <Link href="/" style={navLink}>
              Home
            </Link>
            <Link href="/services" style={navLink}>
              Services
            </Link>
            <Link href={ABOUT_PATH} style={navLink} aria-current="page">
              About
            </Link>
            <Link href="/faq" style={navLink}>
              FAQ
            </Link>
            <Link href="/#opening-list" style={navLink}>
              Opening list
            </Link>
          </nav>
          <p
            style={{
              fontFamily: "var(--ac-font)",
              fontWeight: 600,
              fontSize: 12,
              lineHeight: "20px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--ac-rose-taupe)",
              margin: 0,
            }}
          >
            {ABOUT_EYEBROW}
          </p>
        </div>
      </header>
      {children}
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
        <nav aria-label="Footer" style={{ display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" }}>
          <Link href="/" style={navLink}>
            Home
          </Link>
          <Link href="/services" style={navLink}>
            Services
          </Link>
          <Link href="/about" style={navLink}>
            About
          </Link>
          <Link href="/faq" style={navLink}>
            FAQ
          </Link>
          <Link href="/accessibility" style={navLink}>
            Accessibility
          </Link>
        </nav>
        <p style={{ margin: "8px 0 0" }}>{FOOTER_LOCATION_LINE}</p>
        <p style={{ margin: "8px 0 0" }}>© 2026 Aesthetic Collective · Ankeny, IA</p>
      </footer>
    </>
  );
}

export function AboutAnkeny() {
  const structuredData = <JsonLd data={aboutJsonLd()} />;
  const article = <AboutArticle />;
  if (IS_OPEN) {
    return (
      <>
        {structuredData}
        {article}
      </>
    );
  }
  return (
    <AboutFrame>
      {structuredData}
      <main id="main-content" tabIndex={-1}>{article}</main>
    </AboutFrame>
  );
}
