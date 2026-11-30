// sections.tsx — reusable, SEO-structured page sections.
// Ported from the design's sections.jsx. Background-photo divs are replaced
// with next/image (Cloudinary) cover layers; the hero uses an autoplay video.

import Link from "next/link";
import type { ReactNode } from "react";
import { CATEGORIES, NAP, SERVICE_BY_SLUG, telHref } from "@/lib/site";
import { INTERIOR, PROVIDER, cld } from "@/lib/cloudinary";
import { Btn, Eyebrow, Rule } from "./ui";
import { BookButton } from "./BookButton";
import { CldCover } from "./CldImage";
import { MapEmbed } from "./MapEmbed";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ trail, light }: { trail: Crumb[]; light?: boolean }) {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        font: "var(--ac-meta)",
        color: light ? "rgba(255,255,255,.7)" : "var(--ac-muted)",
      }}
    >
      {trail.map((t, i) => (
        <span key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {i > 0 && <span style={{ opacity: 0.6 }}>/</span>}
          {i < trail.length - 1 && t.href ? (
            <Link
              href={t.href}
              style={{
                color: light ? "var(--ac-blush)" : "var(--ac-navy)",
                textDecoration: "none",
              }}
            >
              {t.label}
            </Link>
          ) : (
            <span style={{ color: light ? "#fff" : "var(--ac-ink)" }}>{t.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: 660,
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
      }}
    >
      {/* Ankeny: a treatment photo instead of the West Des Moines hero video
          (that footage is the WDM clinic interior). TODO: Ankeny photo/video. */}
      <CldCover
        publicId={PROVIDER.injecting2}
        alt="A nurse injector performing a lip treatment at Aesthetic Collective"
        priority
        quality={60}
        sizes="100vw"
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(51,52,47,.82) 0%, rgba(51,52,47,.5) 55%, rgba(51,52,47,.22) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          maxWidth: 1400,
          margin: "0 auto",
          padding: "70px var(--ac-gutter) 56px",
          width: "100%",
        }}
      >
        <div
          className="reveal"
          style={{
            maxWidth: 720,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            color: "#fff",
          }}
        >
          {/* Prominent H1 + subhead per the SEO brief. */}
          <h1
            style={{
              font: "var(--ac-h1)",
              color: "#fff",
              margin: 0,
              textShadow: "0 2px 18px rgba(0,0,0,.35)",
            }}
          >
            Botox &amp; Med Spa Treatments in Ankeny, IA
          </h1>
          <p
            style={{
              font: "var(--ac-lead)",
              color: "rgba(255,255,255,.92)",
              margin: 0,
              maxWidth: 600,
            }}
          >
            Injectables, facials &amp; skin treatments, and functional medicine &amp;
            wellness at Aesthetic Collective Ankeny.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <BookButton variant="primary">Book a Free Consultation</BookButton>
            <Btn variant="secondary" href="/services">Explore Treatments</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A photo card slot (fixed height) with a Cloudinary cover image + zoom hover. */
function PhotoSlot({
  publicId,
  alt,
  height = 200,
  sizes = "(max-width: 700px) 100vw, 350px",
}: {
  publicId: string;
  alt: string;
  height?: number;
  sizes?: string;
}) {
  return (
    <div className="ac-photo-slot" style={{ position: "relative", height, overflow: "hidden" }}>
      <CldCover publicId={publicId} alt={alt} sizes={sizes} />
    </div>
  );
}

export function CategoryGrid() {
  return (
    <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          marginBottom: 60,
        }}
      >
        <Eyebrow>What We Offer</Eyebrow>
        <h2 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>
          Services Our Medical Spa Offers
        </h2>
        <h3 style={{ font: "var(--ac-lead)", color: "var(--ac-ink)", margin: 0, fontWeight: 400 }}>
          Treatments &amp; wellness, all in one place
        </h3>
        <Rule style={{ margin: "0 auto" }} />
        <p style={{ font: "var(--ac-lead)", color: "var(--ac-body)", margin: 0, maxWidth: 640 }}>
          From injectables to facials and functional medicine — every service is tailored to you
          and performed by expert providers.
        </p>
      </div>
      <div className="ac-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/services/${c.slug}`}
            className="ac-card ac-hover-card"
            style={{
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
            }}
          >
            <PhotoSlot publicId={c.img} alt={`${c.name} at Aesthetic Collective`} />
            <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
              <h3 style={{ font: "300 22px/1.2 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>
                {c.name}
              </h3>
              <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0, flex: 1 }}>{c.blurb}</p>
              <span
                style={{
                  font: "700 12px/1 var(--ac-font)",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--ac-navy)",
                }}
              >
                Explore →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FeaturedTreatments() {
  const picks = ["botox-dysport-xeomin", "dermal-fillers", "hormone-therapy"]
    .map((s) => SERVICE_BY_SLUG[s])
    .filter(Boolean);
  return (
    <section style={{ background: "var(--ac-surface-2)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 50,
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Eyebrow>Patient Favorites</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>Most-requested treatments</h2>
            <Rule />
          </div>
          <Btn variant="outline" href="/services">View All Treatments</Btn>
        </div>
        <div className="ac-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30 }}>
          {picks.map((s) => (
            <div key={s.slug} className="ac-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <Link href={`/services/${s.cat}/${s.slug}`} style={{ textDecoration: "none" }}>
                <PhotoSlot publicId={s.img} alt={s.name} height={220} />
              </Link>
              <div style={{ padding: 30, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <h3 style={{ font: "300 24px/1.2 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>{s.name}</h3>
                <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0, flex: 1 }}>{s.tagline}</p>
                <div style={{ display: "flex", gap: 10, marginTop: 6, alignItems: "center" }}>
                  <BookButton variant="primary" style={{ padding: "11px 22px", fontSize: 12 }}>Book</BookButton>
                  <Btn variant="text" href={`/services/${s.cat}/${s.slug}`}>Details ›</Btn>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Ankeny location block: address, phone, hours (TODOs until set) + map. */
export function LocationSection({ heading = "Visit us in Ankeny" }: { heading?: string }) {
  return (
    <section style={{ background: "var(--ac-ink)", color: "#fff" }}>
      <div
        className="ac-split"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "1fr 1.3fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Eyebrow color="var(--ac-blush)">Our Location</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "#fff", margin: 0 }}>{heading}</h2>
          <Rule />
          <a
            href={NAP.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ font: "var(--ac-body-f)", color: "rgba(255,255,255,.85)", textDecoration: "none" }}
          >
            {NAP.street}
            <br />
            {NAP.city}, {NAP.state} {NAP.zip}
          </a>
          <a href={telHref()} style={{ font: "var(--ac-body-f)", color: "var(--ac-blush)", textDecoration: "none" }}>
            {NAP.phone}
          </a>
          <div style={{ font: "var(--ac-small)", color: "rgba(255,255,255,.65)", lineHeight: 1.8 }}>
            {NAP.hours.map((h) => (
              <div key={h}>{h}</div>
            ))}
          </div>
        </div>
        <div style={{ borderRadius: 4, overflow: "hidden" }}>
          <MapEmbed height={360} />
        </div>
      </div>
    </section>
  );
}

export function BookCTA({
  heading = "Ready to look and feel your best?",
  sub,
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: 380,
        display: "flex",
        alignItems: "center",
      }}
    >
      <CldCover
        publicId={PROVIDER.consult}
        alt="A provider reviewing a personalized treatment plan with a client at Aesthetic Collective"
        sizes="100vw"
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(186,154,135,.96) 0%, rgba(186,154,135,.8) 45%, rgba(186,154,135,0) 82%)",
        }}
      />
      <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto", padding: "0 var(--ac-gutter)", width: "100%" }}>
        <div style={{ maxWidth: 560, display: "flex", flexDirection: "column", gap: 22, color: "#fff" }}>
          <Eyebrow color="#fff">{NAP.locationName}</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "#fff", margin: 0 }}>{heading}</h2>
          <p style={{ font: "var(--ac-body-f)", color: "rgba(255,255,255,.95)", margin: 0 }}>
            {sub ||
              "Book your visit at Aesthetic Collective Ankeny."}
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <BookButton variant="secondary">Book Your Visit</BookButton>
            <a href={telHref()} className="ac-btn ac-btn--outline-light" style={{ borderColor: "#fff", color: "#fff" }}>
              Call {NAP.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
  publicId,
  trail,
  children,
  showBookCta = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  publicId: string;
  trail?: Crumb[];
  children?: ReactNode;
  /** Render a "Book a Consultation" CTA in the hero (ensures a visible booking
   *  action above the fold, notably on mobile where side-rail CTAs stack far down). */
  showBookCta?: boolean;
}) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        minHeight: 380,
      }}
    >
      {/* Hero photo sits behind a dark gradient, so a lower quality is visually
          imperceptible but meaningfully lighter for LCP. */}
      <CldCover publicId={publicId} alt={title} priority quality={55} sizes="100vw" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(rgba(51,52,47,.35), rgba(51,52,47,.72))",
        }}
      />
      <div
        className="reveal"
        style={{
          position: "relative",
          maxWidth: 1400,
          margin: "0 auto",
          width: "100%",
          padding: "0 var(--ac-gutter) 56px",
          color: "#fff",
        }}
      >
        {trail && <div style={{ marginBottom: 20 }}><Breadcrumbs trail={trail} light /></div>}
        <Eyebrow color="var(--ac-blush)">{eyebrow}</Eyebrow>
        <h1 style={{ font: "var(--ac-h1)", color: "#fff", margin: "16px 0 0", maxWidth: 820 }}>{title}</h1>
        {sub && (
          <p style={{ font: "var(--ac-lead)", color: "rgba(255,255,255,.9)", margin: "18px 0 0", maxWidth: 640 }}>
            {sub}
          </p>
        )}
        {showBookCta && (
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <BookButton variant="primary">Book a Consultation</BookButton>
            <a href={telHref()} className="ac-btn ac-btn--outline-light" style={{ borderColor: "#fff", color: "#fff" }}>
              Call {NAP.phone}
            </a>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

// Re-export categories helper for the marble swatch usage elsewhere.
export { cld, INTERIOR };
