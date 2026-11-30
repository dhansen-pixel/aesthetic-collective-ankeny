"use client";

// Header.tsx — utility bar + sticky charcoal nav with a Services mega-menu,
// Locations dropdown, click-to-call, and a mobile drawer.
// Ported from the design's chrome.jsx; routes mapped to real /services/... URLs.

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AtSign,
  ChevronDown,
  MapPin,
  Menu as MenuIcon,
  Phone,
  X,
} from "lucide-react";
import { CATEGORIES, LOCATIONS, NAP, servicesInCat } from "@/lib/site";
import { Btn } from "./ui";
import { BookButton } from "./BookButton";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", menu: "services" as const },
  { label: "Location", href: "/west-des-moines-med-spa", menu: "locations" as const },
  { label: "Reviews", href: "/reviews" },
  { label: "Financing", href: "/financing" },
  { label: "Blog", href: "/blog" },
];

function UtilityBar({ reviewCount }: { reviewCount: number }) {
  return (
    <div
      style={{
        background: "var(--ac-navy-deep)",
        color: "rgba(255,255,255,.8)",
        fontSize: 13,
        fontFamily: "var(--ac-font)",
      }}
    >
      <div
        className="ac-utilitybar"
        style={{
          maxWidth: 1600,
          margin: "0 auto",
          padding: "0 var(--ac-gutter)",
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div className="ac-utility-left" style={{ display: "flex", gap: 24, alignItems: "center", minWidth: 0 }}>
          <a
            href={`tel:${NAP.phoneRaw}`}
            style={{
              color: "var(--ac-blush)",
              textDecoration: "none",
              display: "flex",
              gap: 7,
              alignItems: "center",
              letterSpacing: ".5px",
              whiteSpace: "nowrap",
            }}
          >
            <Phone size={14} color="var(--ac-blush)" strokeWidth={1.8} />
            {NAP.phone}
          </a>
          <span className="ac-utility-dot" style={{ opacity: 0.5 }}>·</span>
          <span className="ac-utility-location" style={{ display: "flex", gap: 7, alignItems: "center", whiteSpace: "nowrap" }}>
            <MapPin size={14} color="rgba(255,255,255,.6)" strokeWidth={1.8} />
            West Des Moines, IA
          </span>
        </div>
        <div className="ac-utility-right" style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <span
            className="ac-utility-rating"
            style={{
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              fontSize: 12,
              whiteSpace: "nowrap",
            }}
          >
            5.0 ★ · {reviewCount} reviews
          </span>
          <a
            href={NAP.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{ color: "rgba(255,255,255,.7)", display: "inline-flex" }}
          >
            <AtSign size={15} color="rgba(255,255,255,.7)" strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </div>
  );
}

function MegaMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      onMouseLeave={onClose}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "100%",
        background: "#fff",
        borderTop: "2px solid var(--ac-gold)",
        boxShadow: "var(--ac-shadow-float)",
        zIndex: 60,
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "40px var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 40,
        }}
      >
        {CATEGORIES.map((c) => (
          <div key={c.slug}>
            <Link
              href={`/services/${c.slug}`}
              onClick={onClose}
              style={{
                font: "600 13px/1 var(--ac-font)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--ac-gold)",
                marginBottom: 16,
                display: "block",
                textDecoration: "none",
              }}
            >
              {c.name}
            </Link>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {servicesInCat(c.slug).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${c.slug}/${s.slug}`}
                    onClick={onClose}
                    className="ac-mega-link"
                    style={{
                      font: "var(--ac-small)",
                      color: "var(--ac-ink)",
                      textDecoration: "none",
                    }}
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocationsMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      onMouseLeave={onClose}
      style={{
        // Anchored directly under the "Location" nav item (its parent <span>
        // is position:relative). top spans the bar's bottom padding so there's
        // no dead gap between the link and the menu — the mouse can travel down
        // onto the links without the menu closing.
        position: "absolute",
        top: "calc(100% + 22px)",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#fff",
        borderTop: "2px solid var(--ac-gold)",
        boxShadow: "var(--ac-shadow-float)",
        zIndex: 60,
        minWidth: 240,
        padding: "18px 0",
      }}
    >
      {/* Transparent hover bridge: fills the gap between the trigger and the
          menu so onMouseLeave doesn't fire while crossing into the dropdown. */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "100%",
          height: 24,
        }}
      />
      <Link
        href="/west-des-moines-med-spa"
        onClick={onClose}
        style={{
          display: "block",
          padding: "10px 26px",
          font: "600 14px/1 var(--ac-font)",
          color: "var(--ac-ink)",
          textDecoration: "none",
        }}
      >
        West Des Moines (Main)
      </Link>
      <div style={{ height: 1, background: "var(--ac-border)", margin: "8px 26px" }} />
      {LOCATIONS.map((l) => (
        <Link
          key={l.slug}
          href={`/locations/${l.slug}`}
          onClick={onClose}
          className="ac-mega-link"
          style={{
            display: "block",
            padding: "9px 26px",
            font: "var(--ac-small)",
            color: "var(--ac-ink)",
            textDecoration: "none",
          }}
        >
          Driving from {l.name}, Iowa
        </Link>
      ))}
    </div>
  );
}

export function Header({ reviewCount = NAP.reviewCount }: { reviewCount?: number }) {
  const [menu, setMenu] = useState<"services" | "locations" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock background scroll while the mobile drawer is open. `overflow:hidden`
  // alone does NOT stop touch scrolling on mobile (esp. iOS Safari) — the page
  // scrolls behind the overlay. Pinning the body with position:fixed and
  // preserving the scroll offset reliably locks it on all mobile browsers; the
  // drawer's own overflowY:auto then handles its internal scrolling.
  useEffect(() => {
    if (!mobileOpen) return;
    const scrollY = window.scrollY;
    const { body } = document;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50 }}>
      <UtilityBar reviewCount={reviewCount} />
      <div
        style={{
          position: "relative",
          background: "var(--ac-ink)",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
        }}
        onMouseLeave={() => setMenu(null)}
      >
        <div
          style={{
            maxWidth: 1600,
            margin: "0 auto",
            padding: "0 var(--ac-gutter)",
            height: 84,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 30,
          }}
        >
          <Link
            href="/"
            style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/brand/logo-ac-blush.svg"
              alt="Aesthetic Collective"
              width={44}
              height={38}
              style={{ height: 44, width: "auto" }}
              priority
              unoptimized
            />
            <span
              style={{
                fontFamily: "var(--ac-font)",
                fontWeight: 300,
                fontSize: 19,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "var(--ac-cream-2)",
                lineHeight: 1.05,
              }}
            >
              Aesthetic
              <br />
              Collective
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="ac-nav-desktop" style={{ display: "flex", gap: 30, alignItems: "center" }}>
            {NAV_LINKS.map((l) => {
              // The "Location" item owns a compact dropdown anchored directly
              // beneath it (with a hover bridge so the menu doesn't close while
              // the mouse travels from the link to the list). "Services" uses the
              // full-width mega menu rendered below the bar.
              const isLocations = l.menu === "locations";
              return (
                <span
                  key={l.href}
                  style={isLocations ? { position: "relative", display: "inline-flex" } : undefined}
                  onMouseEnter={() => setMenu(l.menu ?? null)}
                >
                  <Link
                    href={l.href}
                    className="ac-toplink"
                    style={{
                      fontFamily: "var(--ac-font)",
                      fontWeight: 500,
                      fontSize: 14,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.85)",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    {l.label}
                    {l.menu && <ChevronDown size={12} style={{ opacity: 0.8 }} />}
                  </Link>
                  {isLocations && menu === "locations" && (
                    <LocationsMenu onClose={() => setMenu(null)} />
                  )}
                </span>
              );
            })}
          </nav>

          <div className="ac-nav-desktop" style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <a
              href={`tel:${NAP.phoneRaw}`}
              className="ac-nav-link"
              style={{
                color: "var(--ac-cream-2)",
                fontWeight: 600,
                fontSize: 14,
                whiteSpace: "nowrap",
              }}
            >
              {NAP.phone}
            </a>
            <BookButton variant="primary" style={{ padding: "12px 24px" }}>
              Book Now
            </BookButton>
          </div>

          {/* Mobile toggle */}
          <button
            className="ac-nav-mobile-toggle"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
            style={{
              display: "none",
              background: "none",
              border: 0,
              color: "var(--ac-cream-2)",
              cursor: "pointer",
              padding: 6,
            }}
          >
            {mobileOpen ? <X size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>

        {menu === "services" && <MegaMenu onClose={() => setMenu(null)} />}
      </div>

      {mobileOpen && <MobileDrawer onClose={() => setMobileOpen(false)} />}
    </header>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>("services");
  const sectionTitle = {
    font: "600 12px/1 var(--ac-font)",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    color: "var(--ac-gold)",
    padding: "8px 0",
  };
  const linkStyle = {
    display: "block",
    padding: "10px 0",
    color: "var(--ac-cream-2)",
    textDecoration: "none",
    font: "var(--ac-body-f)",
  };
  return (
    <div
      className="ac-mobile-drawer"
      style={{
        position: "fixed",
        inset: "124px 0 0 0",
        background: "var(--ac-ink)",
        zIndex: 49,
        overflowY: "auto",
        // Smooth momentum scroll on iOS, and keep scroll contained to the drawer
        // so it never chains to the (now locked) page behind it.
        WebkitOverflowScrolling: "touch",
        overscrollBehavior: "contain",
        padding: "20px var(--ac-gutter) 60px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Link href="/about" onClick={onClose} style={linkStyle}>About</Link>

        <button
          onClick={() => setOpen(open === "services" ? null : "services")}
          style={{ ...linkStyle, background: "none", border: 0, textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between" }}
        >
          Services <ChevronDown size={18} style={{ transform: open === "services" ? "rotate(180deg)" : "none", transition: "transform .3s" }} />
        </button>
        {open === "services" && (
          <div style={{ paddingLeft: 14, marginBottom: 8 }}>
            {CATEGORIES.map((c) => (
              <div key={c.slug} style={{ marginBottom: 10 }}>
                <Link href={`/services/${c.slug}`} onClick={onClose} style={sectionTitle as React.CSSProperties}>{c.name}</Link>
                {servicesInCat(c.slug).map((s) => (
                  <Link key={s.slug} href={`/services/${c.slug}/${s.slug}`} onClick={onClose} style={{ ...linkStyle, padding: "7px 0", fontSize: 15, color: "rgba(255,255,255,.8)" }}>
                    {s.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => setOpen(open === "locations" ? null : "locations")}
          style={{ ...linkStyle, background: "none", border: 0, textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between" }}
        >
          Location <ChevronDown size={18} style={{ transform: open === "locations" ? "rotate(180deg)" : "none", transition: "transform .3s" }} />
        </button>
        {open === "locations" && (
          <div style={{ paddingLeft: 14, marginBottom: 8 }}>
            <Link href="/west-des-moines-med-spa" onClick={onClose} style={{ ...linkStyle, padding: "7px 0", fontSize: 15 }}>West Des Moines (Main)</Link>
            {LOCATIONS.map((l) => (
              <Link key={l.slug} href={`/locations/${l.slug}`} onClick={onClose} style={{ ...linkStyle, padding: "7px 0", fontSize: 15, color: "rgba(255,255,255,.8)" }}>Driving from {l.name}, Iowa</Link>
            ))}
          </div>
        )}

        <Link href="/reviews" onClick={onClose} style={linkStyle}>Reviews</Link>
        <Link href="/financing" onClick={onClose} style={linkStyle}>Financing</Link>
        <Link href="/blog" onClick={onClose} style={linkStyle}>Blog</Link>
        <Link href="/faq" onClick={onClose} style={linkStyle}>FAQ</Link>
        <Link href="/contact" onClick={onClose} style={linkStyle}>Contact</Link>

        <div style={{ display: "flex", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
          <BookButton variant="primary" style={{ flex: 1 }}>Book Now</BookButton>
          <Btn variant="outline-light" href={`tel:${NAP.phoneRaw}`} external style={{ flex: 1 }}>Call Us</Btn>
        </div>
      </div>
    </div>
  );
}
