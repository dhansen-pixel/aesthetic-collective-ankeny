// sections.tsx — reusable, SEO-structured page sections.
// Ported from the design's sections.jsx. Background-photo divs are replaced
// with next/image (Cloudinary) cover layers; the hero uses an autoplay video.

import Link from "next/link";
import type { ReactNode } from "react";
import ReactDOM from "react-dom";
import {
  CreditCard,
  Gift,
  ShieldCheck,
  Star,
  Check,
} from "lucide-react";
import {
  CATEGORIES,
  LOCATIONS,
  NAP,
  SERVICE_BY_SLUG,
} from "@/lib/site";
import { INTERIOR, MARBLE, PROVIDER, VIDEO, cld, cldVideoPoster } from "@/lib/cloudinary";
import { getReviews, getReviewStats } from "@/lib/featurable";
import { Btn, Eyebrow, Rule } from "./ui";
import { BookButton } from "./BookButton";
import { CldCover } from "./CldImage";
import { HeroVideo } from "./HeroVideo";
import { FAQAccordion } from "./FAQAccordion";
import { ReviewCard } from "./ReviewCard";
import { PayBadges } from "./PayBadges";
import { MapEmbed } from "./MapEmbed";

export { ReviewCard };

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

export async function Hero() {
  const { totalCount } = await getReviewStats();
  // Preload the hero poster (the LCP element). It's painted as a CSS
  // background-image in HeroVideo, which the browser's preload scanner can't
  // see — so emit an explicit high-priority <link rel="preload" as="image">.
  // Must match HeroVideo's poster URL exactly so it's the same fetch.
  ReactDOM.preload(cldVideoPoster(VIDEO.heroLoop, 2), {
    as: "image",
    fetchPriority: "high",
  });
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
      <HeroVideo />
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
            Botox &amp; Med Spa Treatments in West Des Moines, IA
          </h1>
          <p
            style={{
              font: "var(--ac-lead)",
              color: "rgba(255,255,255,.92)",
              margin: 0,
              maxWidth: 600,
            }}
          >
            Expert care from ICU-trained nurses and advanced nurse practitioners.
            Natural results, every time.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <BookButton variant="primary">Book a Free Consultation</BookButton>
            <Btn variant="secondary" href="/services">Explore Treatments</Btn>
          </div>
          <PayBadges
            size="sm"
            label="Buy now, pay later with"
            labelColor="rgba(255,255,255,0.9)"
          />
          <div
            style={{
              display: "flex",
              gap: 22,
              alignItems: "center",
              marginTop: 10,
              font: "var(--ac-small)",
              color: "rgba(255,255,255,.85)",
            }}
          >
            <span style={{ color: "var(--ac-gold)", letterSpacing: 2 }}>★★★★★</span>
            <span>5.0 from {totalCount}+ Google reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function TrustBar() {
  const { totalCount, averageRating } = await getReviewStats();
  const items = [
    { Icon: ShieldCheck, h: "ICU-trained injectors", s: "Nurses & nurse practitioners" },
    { Icon: Star, h: `${averageRating.toFixed(1)} ★ · ${totalCount} reviews`, s: "Live Google rating" },
    { Icon: Gift, h: "Complimentary consults", s: "Personalized treatment plans" },
    { Icon: CreditCard, h: "Flexible financing", s: "Cherry · gift cards · referrals" },
  ];
  return (
    <section style={{ background: "var(--ac-cream)", borderBottom: "1px solid var(--ac-border)" }}>
      <div
        className="ac-grid-4"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "30px var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 30,
        }}
      >
        {items.map(({ Icon, h, s }) => (
          <div key={h} style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Icon size={26} color="var(--ac-gold)" strokeWidth={1.5} style={{ flex: "none" }} />
            <div>
              <div style={{ font: "600 15px/1.2 var(--ac-font)", color: "var(--ac-ink)" }}>{h}</div>
              <div style={{ font: "var(--ac-meta)", color: "var(--ac-muted)" }}>{s}</div>
            </div>
          </div>
        ))}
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
          From injectables to advanced laser and functional medicine — every service is tailored to you
          and performed by expert providers.
        </p>
      </div>
      <div className="ac-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }}>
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
  const picks = ["botox-dysport-xeomin", "bbl-photofacial", "hormone-therapy"]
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

export async function SafetyStory() {
  const { totalCount } = await getReviewStats();
  return (
    <section
      className="ac-split"
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: "var(--ac-space-7) var(--ac-gutter)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 70,
        alignItems: "center",
      }}
    >
      <div style={{ position: "relative", minHeight: 480, overflow: "hidden" }}>
        <CldCover
          publicId={PROVIDER.injecting1}
          alt="An ICU-trained nurse injector performing a treatment at Aesthetic Collective"
          sizes="(max-width: 900px) 100vw, 620px"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <Eyebrow>Why Aesthetic Collective</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
          You deserve to know who&apos;s holding the needle
        </h2>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 480 }}>
          Most injectable complications come down to one thing: a provider who was trained to follow a
          pattern, not to read a patient. Aesthetic Collective is a safety-first medical spa where clinical
          judgment comes first. Our injectors are exclusively{" "}
          <strong style={{ color: "var(--ac-ink)", fontWeight: 600 }}>ICU-trained nurses</strong> and
          advanced-trained nurse practitioners, led by{" "}
          <strong style={{ color: "var(--ac-ink)", fontWeight: 600 }}>Dr. Darya Hansen, DNP, ARNP</strong>,
          because we believe aesthetic medicine deserves the same standard of care as any other branch of
          medicine.
        </p>
        <blockquote
          style={{
            margin: 0,
            padding: "18px 24px",
            borderLeft: "3px solid var(--ac-gold)",
            background: "var(--ac-cream)",
            font: "italic 300 19px/1.5 var(--ac-font)",
            color: "var(--ac-ink)",
            maxWidth: 480,
          }}
        >
          &ldquo;I didn&apos;t want to run a med spa that just followed a checklist. I wanted one where every
          provider could tell you exactly why they&apos;re making the choices they&apos;re making, because
          they&apos;ve been trained to think, not just to inject.&rdquo;
          <footer style={{ marginTop: 12, font: "var(--ac-meta)", color: "var(--ac-muted)", fontStyle: "normal" }}>
            — Dr. Darya Hansen, DNP, ARNP
          </footer>
        </blockquote>
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 480 }}>
          ICU training teaches something standard aesthetics courses don&apos;t: how to recognize a problem
          before it becomes one, and how to act when the body doesn&apos;t respond the way a textbook says it
          should. Every provider here brings that judgment into every appointment, whether it&apos;s a first
          Botox visit or a more complex filler correction. The result is natural-looking outcomes,
          conservative dosing, and care you can actually trust.
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            "ICU-trained nurse injectors",
            "Personalized, facial-balancing approach",
            "Conservative, natural-looking dosing",
            `${totalCount}+ five-star reviews`,
          ].map((f) => (
            <li key={f} style={{ display: "flex", gap: 12, alignItems: "center", font: "var(--ac-body-f)", color: "var(--ac-ink)" }}>
              <Check size={18} color="var(--ac-gold)" style={{ flex: "none" }} />
              {f}
            </li>
          ))}
        </ul>
        <Btn variant="outline" href="/about" style={{ alignSelf: "flex-start", marginTop: 6 }}>
          Meet the Team
        </Btn>
      </div>
    </section>
  );
}

export function LocalArea() {
  return (
    <section style={{ background: "var(--ac-ink)", color: "#fff" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            marginBottom: 50,
          }}
        >
          <Eyebrow color="var(--ac-blush)">Serving the Des Moines Metro</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "#fff", margin: 0 }}>Your neighborhood med spa</h2>
          <Rule style={{ margin: "0 auto" }} />
          <p style={{ font: "var(--ac-body-f)", color: "rgba(255,255,255,.78)", margin: 0, maxWidth: 620 }}>
            Conveniently located on Westown Parkway in West Des Moines — an easy drive from across the metro.
          </p>
        </div>
        <div className="ac-geo-grid" style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 14 }}>
          <Link href="/west-des-moines-med-spa" className="ac-geo-tile ac-geo-tile--primary">
            <span className="ac-geo-tile__kicker">Our Location</span>
            <span className="ac-geo-tile__city">West Des Moines</span>
          </Link>
          {LOCATIONS.map((l) => (
            <Link key={l.slug} href={`/locations/${l.slug}`} className="ac-geo-tile">
              <span className="ac-geo-tile__kicker">Driving from</span>
              <span className="ac-geo-tile__city">{l.name}, Iowa</span>
            </Link>
          ))}
        </div>
        {/* Google Map embed — important for "near me" local search. */}
        <div style={{ marginTop: 40, borderRadius: 4, overflow: "hidden" }}>
          <MapEmbed height={360} />
        </div>
      </div>
    </section>
  );
}

export async function ReviewsStrip({ count = 3, showCta = true }: { count?: number; showCta?: boolean }) {
  const { reviews, totalCount } = await getReviews();
  const shown = reviews.slice(0, count);
  return (
    <section
      style={{
        position: "relative",
        backgroundImage: `url(${MARBLE})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            marginBottom: 48,
          }}
        >
          <Eyebrow>What People Are Saying</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            5.0 ★ from {totalCount}+ reviews
          </h2>
        </div>
        <div
          className="ac-grid-3"
          style={{ display: "grid", gridTemplateColumns: `repeat(${count},1fr)`, gap: 28 }}
        >
          {shown.map((r) => (
            <ReviewCard key={r.id} name={r.name} text={r.text} avatarUrl={r.avatarUrl} />
          ))}
        </div>
        {showCta && (
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Btn variant="outline" href="/reviews">Read All Reviews</Btn>
          </div>
        )}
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
          <Eyebrow color="#fff">Complimentary Consultation</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "#fff", margin: 0 }}>{heading}</h2>
          <p style={{ font: "var(--ac-body-f)", color: "rgba(255,255,255,.95)", margin: 0 }}>
            {sub ||
              "Book your free consultation in West Des Moines and we'll build a personalized plan around your goals."}
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <BookButton variant="secondary">Book Your Visit</BookButton>
            <a href={`tel:${NAP.phoneRaw}`} className="ac-btn ac-btn--outline-light" style={{ borderColor: "#fff", color: "#fff" }}>
              Call {NAP.phone}
            </a>
          </div>
          <PayBadges
            size="sm"
            label="Split it into easy payments with"
            labelColor="rgba(255,255,255,0.92)"
          />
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
            <a
              href={`tel:${NAP.phoneRaw}`}
              className="ac-btn ac-btn--outline-light"
              style={{ borderColor: "#fff", color: "#fff" }}
            >
              Call {NAP.phone}
            </a>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** Home FAQ block (re-uses the accordion + a "see all" link). */
export function HomeFAQ({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section style={{ maxWidth: 980, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginBottom: 44,
        }}
      >
        <Eyebrow>Good to Know</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>Frequently asked questions</h2>
        <Rule style={{ margin: "0 auto" }} />
      </div>
      <FAQAccordion faqs={faqs} />
      <div style={{ textAlign: "center", marginTop: 32 }}>
        <Btn variant="text" href="/faq">See all FAQs ›</Btn>
      </div>
    </section>
  );
}

// Re-export categories helper for the marble swatch usage elsewhere.
export { cld, INTERIOR };
