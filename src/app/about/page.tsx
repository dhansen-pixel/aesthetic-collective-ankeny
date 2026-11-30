import type { Metadata } from "next";
import { Check, MapPin, Phone } from "lucide-react";
import { PageHero, ReviewsStrip, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { CldCover } from "@/components/CldImage";
import { TeamSlider } from "@/components/TeamSlider";
import { MapEmbed } from "@/components/MapEmbed";
import { Btn, Eyebrow, Rule } from "@/components/ui";
import { BookButton } from "@/components/BookButton";
import { DARYA_PORTRAIT, PROVIDER } from "@/lib/cloudinary";
import { NAP, TEAM } from "@/lib/site";
import { getReviewStats } from "@/lib/featurable";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, jsonLd, personSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "About Aesthetic Collective | Botox & Med Spa in West Des Moines, IA",
  titleAbsolute: true, // brief title already includes the brand
  description:
    "Meet the ICU-trained nurses and nurse practitioners behind Aesthetic Collective in West Des Moines, IA. Safety-first med spa care led by Dr. Darya Hansen, DNP, ARNP.",
  canonical: "/about",
});

export default async function AboutPage() {
  const { totalCount } = await getReviewStats();
  const STATS: [string, string][] = [
    [`${totalCount}+`, "Five-star reviews"],
    ["ICU", "Trained injectors"],
    ["1", "Trusted destination"],
    ["100%", "Personalized plans"],
  ];
  return (
    <>
      <JsonLd
        data={jsonLd(
          ...TEAM.map((m) => personSchema(m)),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
          ])
        )}
      />
      <PageHero
        eyebrow="About Us"
        title="About Aesthetic Collective | Botox & Med Spa in West Des Moines, IA"
        sub="ICU-trained nurses and nurse practitioners committed to safe, natural results."
        publicId={PROVIDER.injecting2}
        trail={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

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
        <div style={{ position: "relative", minHeight: 520, overflow: "hidden" }}>
          <CldCover publicId={DARYA_PORTRAIT} alt="Dr. Darya Hansen, DNP, ARNP — founder of Aesthetic Collective" sizes="(max-width: 900px) 100vw, 620px" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Eyebrow>Dr. Darya Hansen, DNP, ARNP</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            Our Story
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            Dr. Darya Hansen, DNP, ARNP spent years in intensive care before moving into aesthetics — first
            in a plastic surgery office in West Des Moines, then in the med spa world. What she saw convinced
            her that aesthetic medicine deserved a higher clinical standard than it was getting.
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            She founded Aesthetic Collective to build that standard from the ground up. Every injector here is
            ICU-trained, because we believe the same judgment that matters in a hospital matters when a needle
            is involved anywhere.
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            Today, that standard shows up in every appointment — from a first-time Botox visit to a more
            complex treatment plan — delivered by a team trained to think clinically, not just follow a
            pattern.
          </p>
          <BookButton variant="primary" style={{ alignSelf: "flex-start" }}>
            Book a Consultation
          </BookButton>
        </div>
      </section>

      <section style={{ background: "var(--ac-ink)", color: "#fff" }}>
        <div
          className="ac-grid-4"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "var(--ac-space-6) var(--ac-gutter)",
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 30,
          }}
        >
          {STATS.map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ font: "300 52px/1 var(--ac-font)", color: "var(--ac-blush)" }}>{n}</div>
              <div
                style={{
                  font: "500 12px/1.4 var(--ac-font)",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.6)",
                  marginTop: 12,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet Our Team — slideshow kept as-is per the brief. */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter) 0" }}>
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            marginBottom: 8,
          }}
        >
          <Eyebrow>The injectors &amp; providers behind your results</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>Meet Our Team</h2>
          <Rule style={{ margin: "0 auto" }} />
          <p style={{ font: "var(--ac-lead)", color: "var(--ac-body)", margin: 0, maxWidth: 680 }}>
            Every treatment at Aesthetic Collective is performed by ICU-trained nurses, nurse practitioners
            and licensed specialists. Get to know the team you can trust.
          </p>
        </div>
      </section>

      <TeamSlider members={TEAM} />

      {/* Our Commitment to Safety */}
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
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Eyebrow>Our Commitment to Safety</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            Aesthetic medicine is medicine
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            Every injector at Aesthetic Collective is ICU-trained before they ever pick up a needle here. That
            means emergency response training, advanced anatomy expertise, and the ability to act with
            precision under pressure — the same standard you&apos;d expect from any medical specialty.
            Aesthetic medicine is medicine, and we treat it that way.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "ICU-trained injectors only",
              "Advanced anatomy and complication training",
              "Conservative, natural-looking results",
            ].map((f) => (
              <li key={f} style={{ display: "flex", gap: 12, alignItems: "center", font: "var(--ac-body-f)", color: "var(--ac-ink)" }}>
                <Check size={18} color="var(--ac-gold)" style={{ flex: "none" }} />
                {f}
              </li>
            ))}
          </ul>
          <Btn variant="outline" href="/services" style={{ alignSelf: "flex-start", marginTop: 6 }}>
            Explore Treatments
          </Btn>
        </div>
        <div style={{ position: "relative", minHeight: 460, overflow: "hidden" }}>
          <CldCover
            publicId={PROVIDER.injecting1}
            alt="An ICU-trained nurse injector at Aesthetic Collective in West Des Moines"
            sizes="(max-width: 900px) 100vw, 620px"
          />
        </div>
      </section>

      {/* Book a Visit in West Des Moines (with map embed) */}
      <section style={{ background: "var(--ac-cream)" }}>
        <div
          className="ac-split"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "var(--ac-space-7) var(--ac-gutter)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Eyebrow>Visit Us</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              Book a Visit in West Des Moines, IA
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 460 }}>
              Ready to meet the team? Book a free consultation at our West Des Moines location.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, font: "var(--ac-body-f)", color: "var(--ac-ink)" }}>
              <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <MapPin size={17} color="var(--ac-gold)" />{" "}
                <a
                  href={NAP.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--ac-ink)", textDecoration: "none" }}
                >
                  {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
                </a>
              </span>
              <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <Phone size={17} color="var(--ac-gold)" /> {NAP.phone}
              </span>
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 4 }}>
              <BookButton variant="primary">Book Your Visit</BookButton>
              <a href={`tel:${NAP.phoneRaw}`} className="ac-btn ac-btn--outline">Call {NAP.phone}</a>
            </div>
          </div>
          <div style={{ overflow: "hidden", borderRadius: 4 }}>
            <MapEmbed height={380} />
          </div>
        </div>
      </section>

      <ReviewsStrip count={3} />
      <BookCTA />
    </>
  );
}
