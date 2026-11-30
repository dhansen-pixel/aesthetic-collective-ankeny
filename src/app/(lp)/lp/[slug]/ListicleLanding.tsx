import { NAP, LP_TALLY_FORM_ID, type LandingPage } from "@/lib/site";
import { cld, INTERIOR } from "@/lib/cloudinary";
import { PayBadges } from "@/components/PayBadges";
import type { LiveReview } from "@/lib/featurable";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { TallyEmbed } from "@/components/TallyEmbed";
import { LpFaq } from "./LpFaq";
import { LpHeroVideo } from "./LpHeroVideo";
import { LpVideo } from "./LpVideo";

// ListicleLanding — the numbered "Top 5" PPC landing page (design: "listicle").
// Same isolation rules as ClassicLanding: NO links to the main site; the only
// links are tel:, #lead-form anchors, and the LP's own privacy/terms routes.
// Structure: hero (copy | form card) → numbered Top-5 items, each with media +
// CTA → live reviews → consultation + #lead-form → FAQ → footer.

const CONSULT_POINTS = ["Meet your licensed injector", "A personalized treatment plan", "Clear, upfront pricing"];
const SECTION_PAD = "clamp(52px, 8vw, 104px) clamp(20px, 5vw, 40px)";
const phoneHref = `tel:${NAP.phoneRaw}`;
const orchidImg = cld(INTERIOR.room1, { w: 1600, h: 1000, crop: "fill", gravity: "auto" });

export function ListicleLanding({
  lp,
  reviews,
  totalCount,
  averageRating,
  kw,
  location,
}: {
  lp: LandingPage;
  reviews: LiveReview[];
  totalCount: number;
  averageRating: number;
  kw: string;
  location: string;
}) {
  const h1 = kw ? `${kw} in ${location}` : lp.defaultHeadline;
  const ratingStr = averageRating.toFixed(1);
  const items = lp.treatmentBlocks ?? [];

  const formSource = `lp_${lp.slug.replace(/-/g, "_")}`;
  const formCard = (
    <div className="lp-formcard" style={{ background: "#fff", boxShadow: "0 18px 60px rgba(41,42,38,0.28)", overflow: "hidden" }}>
      <div style={{ background: "var(--ac-ink)", padding: "20px 24px 18px", textAlign: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-ac-blush.svg" alt="Aesthetic Collective" style={{ height: 38, width: "auto", margin: "0 auto 12px", display: "block" }} />
        {lp.offer ? (
          <>
            <div style={{ fontWeight: 700, fontSize: 10.5, letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--ac-blush)", marginBottom: 7 }}>{lp.offer.badge}</div>
            <div style={{ fontWeight: 700, fontSize: "clamp(19px, 4.6vw, 23px)", lineHeight: 1.15, color: "#fff" }}>{lp.offer.headline}</div>
          </>
        ) : (
          <div style={{ fontWeight: 600, fontSize: 13, letterSpacing: "2px", textTransform: "uppercase", color: "var(--ac-blush)" }}>Book your consultation</div>
        )}
      </div>
      <div style={{ padding: "clamp(22px, 3vw, 30px) clamp(20px, 3vw, 30px) clamp(24px, 3vw, 32px)" }}>
        {lp.offer?.consentNote && (
          <p style={{ fontWeight: 400, fontSize: 12.5, lineHeight: 1.5, color: "var(--ac-muted)", margin: "0 0 16px" }}>{lp.offer.consentNote}</p>
        )}
        <TallyEmbed
          formId={lp.tallyFormId ?? LP_TALLY_FORM_ID}
          defaultSource={formSource}
          title={`Request a consultation — Aesthetic Collective, ${NAP.city}`}
          initialHeight={600}
        />
      </div>
    </div>
  );

  return (
    <div className="lp-root" style={{ fontFamily: "var(--ac-font)", color: "var(--ac-ink)", WebkitFontSmoothing: "antialiased", background: "#fff" }}>
      {/* HEADER — logo non-linked; only the phone number. No site nav. */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.96)", backdropFilter: "saturate(1.2) blur(6px)", borderBottom: "1px solid var(--ac-border)" }}>
        <div className="lp-header-inner" style={{ maxWidth: 1180, margin: "0 auto", padding: "12px clamp(20px, 5vw, 40px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-ac-mono.svg" alt="Aesthetic Collective" style={{ height: 38, width: "auto", display: "block" }} />
            <div className="lp-brand-text" style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
              <span style={{ fontWeight: 600, fontSize: 14, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--ac-ink)", whiteSpace: "nowrap" }}>Aesthetic Collective</span>
              <span style={{ fontWeight: 600, fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "var(--ac-gold)" }}>West Des Moines, IA</span>
            </div>
          </div>
          <a href={phoneHref} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: "clamp(14px, 3.6vw, 15px)", color: "var(--ac-ink)", whiteSpace: "nowrap", flex: "none" }}>
            <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: 999, background: "var(--ac-gold)" }} />
            {NAP.phone}
          </a>
        </div>
      </header>

      {/* HERO — full-bleed background video; listicle headline left, form right. */}
      <section className="lp-hero" style={{ position: "relative", overflow: "hidden", display: "flex", minHeight: "min(82vh, 760px)" }}>
        <LpHeroVideo />
        <div className="lp-hero-overlay" style={{ position: "absolute", inset: 0 }} />
        <div className="lp-hero-grid" style={{ position: "relative", width: "100%", maxWidth: 1180, margin: "0 auto", padding: "clamp(40px, 7vw, 92px) clamp(20px, 5vw, 40px)" }}>
          <div className="lp-hero-copy" style={{ display: "flex", flexDirection: "column", color: "#fff" }}>
            <span className="ac-eyebrow" style={{ color: "var(--ac-blush)", marginBottom: 18 }}>Aesthetic Collective · West Des Moines</span>
            <h1 style={{ fontWeight: 300, fontSize: "clamp(32px, 4.8vw, 50px)", lineHeight: 1.08, letterSpacing: "-0.5px", color: "#fff", margin: "0 0 18px" }}>{h1}</h1>
            <p style={{ fontWeight: 400, fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.5, color: "rgba(255,255,255,0.88)", margin: "0 0 26px", maxWidth: "32em" }}>
              {lp.offer ? lp.offer.sub : lp.areasIntro}
            </p>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "9px 16px", border: "1px solid rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.10)", color: "#fff", alignSelf: "flex-start" }}>
              <span style={{ color: "var(--ac-blush)", letterSpacing: 2, fontSize: 14 }}>★★★★★</span>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{ratingStr} from {totalCount}+ Google reviews</span>
            </span>
          </div>
          <div className="lp-hero-form">{formCard}</div>
        </div>
      </section>

      {/* THE TOP 5 — numbered listicle items. */}
      <section style={{ background: "var(--ac-cream)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: SECTION_PAD }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20, marginBottom: 44 }}>
            <div style={{ maxWidth: 560 }}>
              <span className="ac-eyebrow">{lp.areasEyebrow}</span>
              <h2 style={{ fontWeight: 300, fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: 1.15, color: "var(--ac-ink)", margin: "14px 0 0" }}>{lp.areasTitle}</h2>
            </div>
            <p style={{ fontWeight: 400, fontSize: 15.5, lineHeight: 1.6, color: "var(--ac-body)", maxWidth: 340, margin: 0 }}>{lp.areasIntro}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px, 3vw, 36px)" }}>
            {items.map((b, i) => (
              <div key={b.title} className={`lp-tx-block${i % 2 === 1 ? " lp-tx-block--reverse" : ""}`}>
                <div className={`lp-tx-media${b.media.kind === "image" ? " lp-tx-media--contain" : ""}`}>
                  {b.media.kind === "video" ? (
                    <LpVideo id={b.media.id} label={b.media.alt ?? `${b.title} before and after`} />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={cld(b.media.id, { w: 800, crop: "limit" })} alt={b.media.alt ?? `${b.title} — lip filler before and after at Aesthetic Collective in West Des Moines, IA`} width={1080} height={1080} loading={i === 0 ? "eager" : "lazy"} style={{ display: "block", width: "auto", maxWidth: "100%", height: "auto", maxHeight: 560, objectFit: "contain", margin: "0 auto" }} />
                  )}
                </div>
                <div className="lp-tx-copy">
                  <span style={{ fontWeight: 300, fontSize: "clamp(40px, 5vw, 56px)", lineHeight: 1, color: "var(--ac-gold)", marginBottom: 14 }}>0{i + 1}</span>
                  <h3 style={{ fontWeight: 300, fontSize: "clamp(22px, 2.6vw, 30px)", lineHeight: 1.2, color: "var(--ac-ink)", margin: "0 0 14px" }}>{b.title}</h3>
                  <p style={{ fontWeight: 400, fontSize: 16, lineHeight: 1.6, color: "var(--ac-body)", margin: "0 0 22px" }}>{b.body}</p>
                  <a href="#lead-form" className="ac-btn ac-btn--primary" style={{ padding: "14px 28px", fontSize: 12, alignSelf: "flex-start" }}>Claim the {lp.offer?.headline ?? "Offer"}</a>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontWeight: 400, fontSize: 12.5, lineHeight: 1.6, color: "var(--ac-muted)", textAlign: "center", maxWidth: 720, margin: "36px auto 0" }}>
            Before-and-after photos reflect individual patients and are shared with permission. Individual results vary and are not guaranteed.
          </p>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ background: "#fff" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: SECTION_PAD }}>
          <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 44px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <span className="ac-eyebrow">Patient experiences</span>
            <h2 style={{ fontWeight: 300, fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: 1.15, color: "var(--ac-ink)", margin: 0 }}>{ratingStr} stars from {totalCount}+ Google reviews</h2>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
              <span style={{ color: "var(--ac-gold)", letterSpacing: 3, fontSize: 20 }}>★★★★★</span>
              <span style={{ fontWeight: 600, fontSize: 13, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--ac-muted)" }}>Verified on Google</span>
            </div>
          </div>
          <ReviewsCarousel reviews={reviews} />
          <p style={{ fontWeight: 400, fontSize: 12.5, lineHeight: 1.6, color: "var(--ac-muted)", textAlign: "center", maxWidth: 720, margin: "36px auto 0" }}>
            Reviews are sourced live from our Google Business Profile and reflect individual experiences. Individual experiences vary and results are not guaranteed.
          </p>
        </div>
      </section>

      {/* CONSULTATION + LEAD FORM (the #lead-form anchor every CTA targets) */}
      <section style={{ background: "var(--ac-ink)" }}>
        <div className="lp-consult-grid" style={{ maxWidth: 1180, margin: "0 auto", padding: SECTION_PAD }}>
          <div className="lp-consult-copy">
            <span className="ac-eyebrow" style={{ color: "var(--ac-blush)" }}>Free consultation</span>
            <h2 style={{ fontWeight: 300, fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: 1.14, color: "#fff", margin: "14px 0 18px" }}>Start with a consultation</h2>
            <p style={{ fontWeight: 400, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.74)", margin: "0 0 32px", maxWidth: "30em" }}>
              {lp.offer
                ? `Fill out the form to claim the ${lp.offer.headline.toLowerCase()} special. Every treatment begins with a one-on-one consultation — we'll talk through your goals and answer your questions, no pressure.`
                : `Every treatment begins with a one-on-one consultation. We'll talk through your goals, review your options, and answer your questions — no pressure, no obligation.`}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {CONSULT_POINTS.map((p) => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ flex: "none", width: 26, height: 26, border: "1px solid var(--ac-gold)", color: "var(--ac-gold)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✓</span>
                  <span style={{ fontWeight: 500, fontSize: 16, color: "#fff" }}>{p}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 30, display: "inline-flex", alignItems: "center", gap: 12, alignSelf: "flex-start", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", padding: "10px 16px" }}>
              <span style={{ color: "var(--ac-blush)", letterSpacing: 2, fontSize: 14 }}>★★★★★</span>
              <span style={{ fontWeight: 600, fontSize: 13, color: "#fff" }}>{ratingStr} · {totalCount}+ Google reviews</span>
            </div>
            <div style={{ marginTop: 24 }}>
              <PayBadges size="sm" label="Buy now, pay later" labelColor="rgba(255,255,255,.75)" />
            </div>
          </div>
          <div id="lead-form" className="lp-consult-form" style={{ scrollMarginTop: "var(--lp-anchor-offset, 84px)" }}>{formCard}</div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#fff" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: SECTION_PAD }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <span className="ac-eyebrow">Common questions</span>
            <h2 style={{ fontWeight: 300, fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: 1.15, color: "var(--ac-ink)", margin: "14px 0 0" }}>Good to know before you book</h2>
          </div>
          <LpFaq items={lp.faqs} />
        </div>
      </section>

      {/* SECONDARY CTA */}
      <section style={{ position: "relative", background: "var(--ac-ink)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={orchidImg} alt="" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.16 }} />
        <div style={{ position: "relative", maxWidth: 1180, margin: "0 auto", padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 40px)", textAlign: "center" }}>
          <span className="ac-eyebrow" style={{ color: "var(--ac-blush)" }}>West Des Moines, IA</span>
          <h2 style={{ fontWeight: 300, fontSize: "clamp(30px, 4.4vw, 50px)", lineHeight: 1.1, color: "#fff", margin: "16px auto 18px", maxWidth: "18em" }}>Ready when you are</h2>
          <p style={{ fontWeight: 400, fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,0.74)", margin: "0 auto 34px", maxWidth: "30em" }}>
            Book a consultation with Aesthetic Collective in West Des Moines and take the first step on your terms.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <a href="#lead-form" className="ac-btn ac-btn--primary" style={{ padding: "17px 40px" }}>Book a Consultation</a>
          </div>
        </div>
      </section>

      {/* FOOTER — Privacy/Terms are isolated LP routes; NO link to the main site. */}
      <footer style={{ background: "var(--ac-navy-deep)", color: "rgba(255,255,255,0.72)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(44px, 6vw, 72px) clamp(20px, 5vw, 40px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 280px", minWidth: 240 }}>
              <div style={{ fontWeight: 600, fontSize: 15, letterSpacing: "1.5px", textTransform: "uppercase", color: "#fff", marginBottom: 16 }}>Aesthetic Collective – West Des Moines</div>
              <div style={{ fontWeight: 400, fontSize: 14.5, lineHeight: 1.7 }}>{NAP.street}<br />{NAP.city}, {NAP.state} {NAP.zip}</div>
              <a href={phoneHref} style={{ display: "inline-block", marginTop: 12, fontWeight: 500, fontSize: 14.5, color: "var(--ac-blush)" }}>{NAP.phone}</a>
            </div>
            <div style={{ flex: "0 1 auto" }}>
              <div style={{ fontWeight: 600, fontSize: 12, letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>Legal</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href={`/lp/${lp.slug}/privacy`} style={{ fontWeight: 500, fontSize: 14.5, color: "rgba(255,255,255,0.82)" }}>Privacy Policy</a>
                <a href={`/lp/${lp.slug}/terms`} style={{ fontWeight: 500, fontSize: 14.5, color: "rgba(255,255,255,0.82)" }}>Terms of Use</a>
              </div>
            </div>
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.14)", margin: "36px 0 28px" }} />
          <p style={{ fontWeight: 400, fontSize: 12.5, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", margin: "0 0 14px", maxWidth: 940 }}>
            The information on this page is provided for general educational purposes only and is not medical advice. It does not create a provider–patient relationship. Aesthetic treatments are not appropriate for everyone; a consultation is required to determine whether a treatment is right for you. Potential risks and side effects will be reviewed during your visit. Individual experiences vary and results are not guaranteed.
          </p>
          <p style={{ fontWeight: 400, fontSize: 12.5, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", margin: "0 0 22px", maxWidth: 940 }}>
            Product names are registered trademarks of their respective manufacturers. Aesthetic Collective is an independent practice and is not affiliated with, sponsored by, or endorsed by any product manufacturer.
          </p>
          {lp.offer && (
            <p style={{ fontWeight: 400, fontSize: 12.5, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", margin: "0 0 22px", maxWidth: 940 }}>
              <strong style={{ color: "rgba(255,255,255,0.7)" }}>Offer terms:</strong> {lp.offer.terms}
            </p>
          )}
          <div style={{ fontWeight: 400, fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>© 2026 Aesthetic Collective – West Des Moines. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
