// Footer.tsx — NAP-rich charcoal footer (ported from the design's chrome.jsx).
// Real /services/... routes; NAP pulled from the data layer.

import Link from "next/link";
import Image from "next/image";
import { AtSign, Mail, Phone } from "lucide-react";
import { CATEGORIES, NAP, OTHER_LOCATIONS } from "@/lib/site";
import { PayBadges } from "./PayBadges";

const linkStyle: React.CSSProperties = {
  font: "var(--ac-small)",
  color: "rgba(255,255,255,0.7)",
  textDecoration: "none",
};

const colTitle: React.CSSProperties = {
  font: "600 13px/1 var(--ac-font)",
  letterSpacing: "2px",
  textTransform: "uppercase",
  color: "var(--ac-gold)",
  marginBottom: 20,
};

const EXPLORE: [string, string][] = [
  ["About Us", "/about"],
  ["Meet the Team", "/team"],
  ["West Des Moines", "/west-des-moines-med-spa"],
  ["Reviews", "/reviews"],
  ["Financing", "/financing"],
  ["Gift Cards", "/gift-cards"],
  ["Referral Program", "/referral-program"],
  ["FAQ", "/faq"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export function Footer() {
  return (
    <footer style={{ background: "var(--ac-ink)", color: "#fff" }}>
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
              color: "rgba(255,255,255,0.6)",
              maxWidth: 300,
              margin: "0 0 20px",
            }}
          >
            A safety-first medical spa in West Des Moines, led by ICU-trained nurses and
            nurse practitioners. Natural-looking results for the greater Des Moines metro.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <a href={NAP.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: "var(--ac-blush)" }}>
              <AtSign size={20} color="var(--ac-blush)" strokeWidth={1.7} />
            </a>
            <a href={`tel:${NAP.phoneRaw}`} aria-label="Call us" style={{ color: "var(--ac-blush)" }}>
              <Phone size={20} color="var(--ac-blush)" strokeWidth={1.7} />
            </a>
            <a href={`mailto:${NAP.email}`} aria-label="Email us" style={{ color: "var(--ac-blush)" }}>
              <Mail size={20} color="var(--ac-blush)" strokeWidth={1.7} />
            </a>
          </div>
          <div style={{ marginTop: 26 }}>
            <PayBadges
              size="sm"
              label="Buy now, pay later"
              labelColor="rgba(255,255,255,0.6)"
            />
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
            style={{ font: "var(--ac-small)", color: "rgba(255,255,255,0.7)", display: "block", margin: "0 0 14px", lineHeight: 1.7, textDecoration: "none" }}
          >
            {NAP.street}
            <br />
            {NAP.city}, {NAP.state} {NAP.zip}
          </a>
          <a href={`tel:${NAP.phoneRaw}`} style={{ ...linkStyle, color: "var(--ac-blush)", display: "block", marginBottom: 16 }}>
            {NAP.phone}
          </a>
          <div style={{ font: "var(--ac-small)", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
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
          borderTop: "1px solid rgba(255,255,255,0.12)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          font: "var(--ac-small)",
          color: "rgba(255,255,255,0.45)",
        }}
      >
        <span>© 2026 Aesthetic Collective · West Des Moines, IA</span>
        <span style={{ display: "flex", gap: 18 }}>
          <Link href="/faq" style={{ ...linkStyle, color: "rgba(255,255,255,0.45)" }}>FAQ</Link>
          <Link href="/privacy-policy" style={{ ...linkStyle, color: "rgba(255,255,255,0.45)" }}>Privacy Policy</Link>
          <Link href="/contact" style={{ ...linkStyle, color: "rgba(255,255,255,0.45)" }}>Contact</Link>
        </span>
      </div>
    </footer>
  );
}
