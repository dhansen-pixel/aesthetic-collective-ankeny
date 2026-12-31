// Footer.tsx — NAP-rich charcoal footer (ported from the design's chrome.jsx).
// Real /services/... routes; NAP pulled from the data layer.

import Link from "next/link";
import Image from "next/image";
import { AtSign, Mail, Phone } from "lucide-react";
import { CATEGORIES, FOOTER_LOCATION_LINE, NAP, OTHER_LOCATIONS, telHref } from "@/lib/site";
import { LAUNCH } from "@/lib/site-config";

const linkStyle: React.CSSProperties = {
  font: "var(--ac-small)",
  color: "rgba(250,246,245,0.7)",
  textDecoration: "none",
};

const colTitle: React.CSSProperties = {
  font: "600 12px/1 var(--ac-font)",
  letterSpacing: "0.3em",
  textTransform: "uppercase",
  color: "var(--ac-gold)",
  marginBottom: 20,
};

const EXPLORE: [string, string][] = [
  ["About", "/about"],
  ["FAQ", "/faq"],
  ["Our Providers", "/team"],
  ["All Services", "/services"],
  ["Contact & Location", "/contact"],
];

export function Footer() {
  return (
    <footer className="ac-on-dark" style={{ background: "var(--ac-ink)", color: "var(--ac-porcelain)" }}>
      <div
        className="ac-footer-grid"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "80px var(--ac-gutter) 40px",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1.2fr",
          gap: 56,
        }}
      >
        <div>
          <Image
            src="/brand/logo-ac-blush.svg"
            alt="Aesthetic Collective"
            width={56}
            height={48}
            style={{ height: 56, width: "auto", marginBottom: 22 }}
              unoptimized
          />
          <p
            style={{
              font: "var(--ac-small)",
              color: "rgba(250,246,245,0.75)",
              maxWidth: 300,
              margin: "0 0 20px",
            }}
          >
            Aesthetic Collective Ankeny — injectables, facials &amp; skin treatments, and
            functional medicine &amp; wellness.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            {NAP.instagram && (
              <a href={NAP.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" style={{ color: "var(--ac-blush)" }}>
                <AtSign size={20} color="var(--ac-blush)" strokeWidth={1.7} />
              </a>
            )}
            <a href={telHref()} aria-label="Call us" style={{ color: "var(--ac-blush)" }}>
              <Phone size={20} color="var(--ac-blush)" strokeWidth={1.7} />
            </a>
            {LAUNCH.email && (
              <a href={`mailto:${LAUNCH.email}`} aria-label="Email us" style={{ color: "var(--ac-blush)" }}>
                <Mail size={20} color="var(--ac-blush)" strokeWidth={1.7} />
              </a>
            )}
          </div>

        </div>

        <div>
          <div style={colTitle}>Treatments</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/services/${c.slug}`} style={linkStyle}>
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" style={{ ...linkStyle, color: "var(--ac-blush)" }}>
                All Services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div style={colTitle}>Explore</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {EXPLORE.map(([label, href]) => (
              <li key={href}>
                <Link href={href} style={linkStyle}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div style={colTitle}>Visit Us</div>
          <a
            href={NAP.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ font: "var(--ac-small)", color: "rgba(250,246,245,0.7)", display: "block", margin: "0 0 14px", lineHeight: 1.7, textDecoration: "none" }}
          >
            {NAP.street}
            <br />
            {NAP.city}, {NAP.state} {NAP.zip}
            <span className="ac-sr-only"> (opens in a new tab)</span>
          </a>
          <a href={telHref()} style={{ ...linkStyle, color: "var(--ac-blush)", display: "block", marginBottom: 16 }}>
            {NAP.phone}
          </a>
          <div style={{ font: "var(--ac-small)", color: "rgba(250,246,245,0.75)", lineHeight: 1.8 }}>
            {NAP.hours.map((h) => (
              <div key={h}>{h}</div>
            ))}
          </div>
          <div style={{ ...colTitle, marginTop: 26 }}>Our Locations</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            {OTHER_LOCATIONS.map((l) => (
              <li key={l.href}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                    {l.label} ↗
                    <span className="ac-sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={l.href} style={linkStyle}>
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="ac-footer-legal"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "26px var(--ac-gutter)",
          borderTop: "1px solid rgba(250,246,245,0.12)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          font: "var(--ac-small)",
          color: "rgba(250,246,245,0.75)",
        }}
      >
        <span>
          {FOOTER_LOCATION_LINE}
          <br />
          © 2026 Aesthetic Collective · Ankeny, IA
        </span>
        <span style={{ display: "flex", gap: 18 }}>
          {/* TODO: Ankeny privacy policy page (the WDM policy names the WDM practice). */}
          <Link href="/contact" style={{ ...linkStyle, color: "rgba(250,246,245,0.75)" }}>Contact</Link>
          <Link href="/accessibility" style={{ ...linkStyle, color: "rgba(250,246,245,0.75)" }}>Accessibility</Link>
        </span>
      </div>
    </footer>
  );
}
