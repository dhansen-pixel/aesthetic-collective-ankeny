"use client";

// Header.tsx — utility bar + sticky charcoal nav with a Services mega-menu,
// Locations dropdown, click-to-call, and a mobile drawer.
// Ported from the design's chrome.jsx; routes mapped to real /services/... URLs.

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusTrap } from "@/lib/useFocusTrap";
import {
  AtSign,
  ChevronDown,
  MapPin,
  Menu as MenuIcon,
  Phone,
  X,
} from "lucide-react";
import { CATEGORIES, NAP, servicesInCat, telHref } from "@/lib/site";
import { Btn } from "./ui";
import { BookButton } from "./BookButton";

// Ankeny: the open site is home, services, about, providers, and contact/location.
const NAV_LINKS: { label: string; href: string; menu?: "services" | "locations" }[] = [
  { label: "Services", href: "/services", menu: "services" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Providers", href: "/team" },
  { label: "Contact & Location", href: "/contact" },
];

function UtilityBar() {
  return (
    <div
      className="ac-on-dark"
      style={{
        background: "var(--ac-navy-deep)",
        color: "rgba(250,246,245,.8)",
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
            href={telHref()}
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
            <MapPin size={14} color="rgba(250,246,245,.6)" strokeWidth={1.8} />
            Ankeny, IA
          </span>
        </div>
        <div className="ac-utility-right" style={{ display: "flex", gap: 18, alignItems: "center" }}>
          {NAP.instagram && (
          <a
            href={NAP.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (opens in a new tab)"
            style={{ color: "rgba(250,246,245,.7)", display: "inline-flex" }}
          >
            <AtSign size={15} color="rgba(250,246,245,.7)" strokeWidth={1.8} />
          </a>
          )}
        </div>
      </div>
    </div>
  );
}

function MegaMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      id="ac-menu-services"
      className="ac-on-light"
      onMouseLeave={onClose}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "100%",
        background: "var(--ac-porcelain)",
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
                font: "600 12px/1 var(--ac-font)",
                letterSpacing: "0.3em",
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

export function Header() {
  const [menu, setMenu] = useState<"services" | "locations" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // While the mobile drawer is open, keep Tab inside the header + drawer (the
  // page behind is covered), close on Escape, and return focus to the menu
  // button (WCAG 2.1.2, 2.4.3).
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  useFocusTrap(headerRef, mobileOpen, closeMobile, toggleRef);
  // Set when a desktop menu is opened from the keyboard, so focus moves into it.
  const kbMenu = useRef<"services" | "locations" | null>(null);
  useEffect(() => {
    if (!menu || kbMenu.current !== menu) return;
    kbMenu.current = null;
    document.querySelector<HTMLElement>(`#ac-menu-${menu} a`)?.focus();
  }, [menu]);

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
    <header ref={headerRef} style={{ position: "sticky", top: 0, zIndex: 50 }}>
      <UtilityBar />
      <div
        style={{
          position: "relative",
          background: "var(--ac-ink)",
          borderBottom: "1px solid rgba(250,246,245,0.10)",
        }}
        onMouseLeave={() => setMenu(null)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            const which = menu;
            setMenu(null);
            document.querySelector<HTMLElement>(`[aria-controls="ac-menu-${which}"]`)?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu(null);
        }}
      >
        <div
          className="ac-on-dark"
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
              width={56}
              height={48}
              style={{ height: 48, width: "auto" }}
              loading="eager"
              unoptimized
            />
            <span
              style={{
                fontFamily: "var(--ac-font)",
                fontWeight: 500,
                fontSize: 15,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--ac-porcelain)",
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
                      color: "rgba(250,246,245,0.85)",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    {l.label}
                  </Link>
                  {l.menu === "services" && (
                    <button
                      type="button"
                      aria-expanded={menu === l.menu}
                      aria-controls={`ac-menu-${l.menu}`}
                      aria-label={`${l.label} menu`}
                      onClick={() => {
                        const m = l.menu ?? null;
                        if (menu === m) setMenu(null);
                        else {
                          kbMenu.current = m;
                          setMenu(m);
                        }
                      }}
                      style={{
                        background: "none",
                        border: 0,
                        padding: "4px 2px",
                        marginLeft: 2,
                        color: "rgba(250,246,245,0.85)",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                      }}
                    >
                      <ChevronDown size={12} style={{ opacity: 0.8 }} aria-hidden="true" />
                    </button>
                  )}
                </span>
              );
            })}
          </nav>

          <div className="ac-nav-desktop" style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <a
              href={telHref()}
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
            ref={toggleRef}
            type="button"
            className="ac-nav-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="ac-mobile-menu"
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
    letterSpacing: "0.3em",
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
      id="ac-mobile-menu"
      className="ac-mobile-drawer ac-on-dark"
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

        <button
          type="button"
          aria-expanded={open === "services"}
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
                  <Link key={s.slug} href={`/services/${c.slug}/${s.slug}`} onClick={onClose} style={{ ...linkStyle, padding: "7px 0", fontSize: 15, color: "rgba(250,246,245,.8)" }}>
                    {s.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}

        <Link href="/about" onClick={onClose} style={linkStyle}>About</Link>
        <Link href="/team" onClick={onClose} style={linkStyle}>Providers</Link>
        <Link href="/contact" onClick={onClose} style={linkStyle}>Contact &amp; Location</Link>

        <div style={{ display: "flex", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
          <BookButton variant="primary" style={{ flex: 1 }}>Book Now</BookButton>
          <Btn variant="outline-light" href={telHref()} external style={{ flex: 1 }}>Call Us</Btn>
        </div>
      </div>
    </div>
  );
}
