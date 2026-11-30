// BlogArticle.tsx — typographic building blocks for long-form blog posts.
// Used by the full-article pages (e.g. /blog/what-is-botox); the generic
// /blog/[slug] stub does not use these. All styling stays inline + token-based
// to match the rest of the site.

import type { ReactNode } from "react";
import { BookButton } from "./BookButton";

/** Article column wrapper. */
export function Article({ children }: { children: ReactNode }) {
  return (
    <article
      style={{
        maxWidth: 760,
        margin: "0 auto",
        padding: "var(--ac-space-7) var(--ac-gutter)",
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      {children}
    </article>
  );
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-10-06" → "October 6, 2026" (parsed manually to avoid timezone drift). */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[(m ?? 1) - 1]} ${d}, ${y}`;
}

/**
 * Visible publish date for a post (freshness signal for readers + search).
 * Pairs with the Article/BlogPosting schema's datePublished, which must use
 * the same ISO date so JSON-LD matches visible copy.
 */
export function PostDate({ date }: { date: string }) {
  return (
    <p
      style={{
        font: "700 12px/1 var(--ac-font)",
        letterSpacing: "2px",
        textTransform: "uppercase",
        color: "var(--ac-body)",
        margin: 0,
      }}
    >
      Published <time dateTime={date}>{formatPostDate(date)}</time>
    </p>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "18px 0 0" }}>{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 style={{ font: "300 22px/1.3 var(--ac-font)", color: "var(--ac-ink)", margin: "8px 0 0" }}>
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{children}</p>;
}

/** Inline text link inside article copy. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      style={{ color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** Bulleted list with the site's gold-dash markers. */
export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
      {items.map((item, i) => (
        <li key={i} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", display: "flex", gap: 12 }}>
          <span style={{ color: "var(--ac-gold)", flex: "none" }}>—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Simple data table (header row + body rows). Scrolls horizontally on mobile. */
export function DataTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const cell: React.CSSProperties = {
    padding: "12px 14px",
    borderBottom: "1px solid var(--ac-cream)",
    font: "var(--ac-small)",
    color: "var(--ac-body)",
    textAlign: "left",
    verticalAlign: "top",
  };
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 520 }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th
                key={h}
                style={{
                  ...cell,
                  font: "700 12px/1.4 var(--ac-font)",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "var(--ac-ink)",
                  borderBottom: "2px solid var(--ac-gold)",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={j === 0 ? { ...cell, color: "var(--ac-ink)", fontWeight: 600 } : cell}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * In-article booking CTA card. Colors are per the content team's spec
 * (cream #F6F2E9 panel, #BA9A87 accent border/heading, #6B6668 body).
 */
export function CtaBox({ headline, sub, button }: { headline: string; sub: string; button: string }) {
  return (
    <aside
      style={{
        background: "#F6F2E9",
        border: "1px solid #BA9A87",
        borderLeft: "4px solid #BA9A87",
        borderRadius: 10,
        padding: "26px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        margin: "10px 0",
      }}
    >
      <h3 style={{ font: "400 24px/1.25 var(--ac-font)", color: "#BA9A87", margin: 0 }}>{headline}</h3>
      <p style={{ font: "var(--ac-body-f)", color: "#6B6668", margin: 0 }}>{sub}</p>
      <div>
        <BookButton variant="primary">{button}</BookButton>
      </div>
    </aside>
  );
}

/** Visible FAQ block (pairs with FAQPage schema emitted by the page). */
export function FaqList({ faqs }: { faqs: { q: string; a: ReactNode }[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {faqs.map((f) => (
        <div key={f.q} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <h3 style={{ font: "600 18px/1.35 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>{f.q}</h3>
          <P>{f.a}</P>
        </div>
      ))}
    </div>
  );
}
