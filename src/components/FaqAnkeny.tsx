// Pre-launch FAQ page for Aesthetic Collective Ankeny.
// Coming-soon mode uses the same minimal chrome as About (no Ankeny phone or
// booking placeholder). Open mode sits in the site header and footer.

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "./snippets";
import { Eyebrow, Rule, TwoLine } from "./ui";
import {
  FAQ_CRUMB,
  FAQ_EYEBROW,
  FAQ_H1,
  FAQ_INTRO,
  FAQ_PATH,
  FAQ_SERVICES_URL,
  ankenyFaqs,
  faqPageJsonLd,
} from "@/lib/faq-page";
import { PRELAUNCH_MWL_URL, PRELAUNCH_OPENING_LIST_URL } from "@/lib/prelaunch";
import { FOOTER_LOCATION_LINE } from "@/lib/site";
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

/**
 * Visible answer text stays identical to the FAQPage string. Known URLs and
 * the West Des Moines phone are wrapped as links. Longer URLs are matched
 * first so the booking URL is not split on the site root.
 */
const FAQ_LINKS: readonly { text: string; href: string; external?: boolean }[] = [
  { text: WDM.bookUrl, href: WDM.bookUrl, external: true },
  { text: WDM.url, href: WDM.url, external: true },
  { text: WDM.phone, href: `tel:${WDM.phoneRaw}` },
  { text: PRELAUNCH_MWL_URL, href: "/services/medical-weight-loss" },
  { text: PRELAUNCH_OPENING_LIST_URL, href: "/#opening-list" },
  { text: FAQ_SERVICES_URL, href: "/services" },
  { text: "opening list", href: "/#opening-list" },
].sort((a, b) => b.text.length - a.text.length);

function FaqAnswer({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < text.length) {
    const link = FAQ_LINKS.find((item) => text.startsWith(item.text, i));
    if (link) {
      nodes.push(
        <a
          key={key++}
          href={link.href}
          style={contentLink}
          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link.text}
        </a>
      );
      i += link.text.length;
      continue;
    }
    let j = i + 1;
    while (j < text.length && !FAQ_LINKS.some((item) => text.startsWith(item.text, j))) j++;
    nodes.push(text.slice(i, j));
    i = j;
  }
  return <p style={{ margin: 0 }}>{nodes}</p>;
}

function Crumbs() {
  return (
    <nav aria-label="Breadcrumb" style={{ font: "var(--ac-small)", color: "var(--ac-muted)" }}>
      <Link href="/" style={contentLink}>
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{FAQ_CRUMB}</span>
    </nav>
  );
}

function FaqArticle() {
  const faqs = ankenyFaqs();
  return (
    <article style={{ background: "var(--ac-porcelain)" }}>
      <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 22 }}>
        <Crumbs />
        <div style={{ ...prose, gap: 18 }}>
          <Eyebrow>{FAQ_EYEBROW}</Eyebrow>
          <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text={FAQ_H1} />
          </h1>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{FAQ_INTRO}</p>
        </div>
        <div>
          {faqs.map((faq, i) => (
            <details key={faq.q} className="ac-faq" {...(i === 0 ? { open: true } : {})}>
              <summary>{faq.q}</summary>
              <div style={{ padding: "0 0 22px", font: "var(--ac-body-f)", color: "var(--ac-body)", maxWidth: 680 }}>
                <FaqAnswer text={faq.a} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </article>
  );
}

function FaqFrame({ children }: { children: ReactNode }) {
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
            <Link href="/about" style={navLink}>
              About
            </Link>
            <Link href={FAQ_PATH} style={navLink} aria-current="page">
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
            {FAQ_EYEBROW}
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
          <Link href={FAQ_PATH} style={navLink} aria-current="page">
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

export function FaqAnkeny() {
  const structuredData = <JsonLd data={faqPageJsonLd()} />;
  const article = <FaqArticle />;
  if (IS_OPEN) {
    return (
      <>
        {structuredData}
        {article}
      </>
    );
  }
  return (
    <FaqFrame>
      {structuredData}
      <main id="main-content" tabIndex={-1}>{article}</main>
    </FaqFrame>
  );
}
