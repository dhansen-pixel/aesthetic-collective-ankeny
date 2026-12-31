// ComingSoon.tsx — the whole site while SITE_STATUS = "coming-soon".
//
// Brand mark, opening window, address, opening-list signup, service preview,
// team, FAQ, and a link to book at West Des Moines. No Ankeny phone, hours,
// or exact opening date. The only price in the FAQ is virtual medical weight loss.

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Btn, Eyebrow, Rule, TwoLine } from "./ui";
import { MapEmbed } from "./MapEmbed";
import { OpeningListForm } from "./OpeningListForm";
import { FacePortrait } from "./CldImage";
import { PrelaunchServiceCards } from "./PrelaunchServicePage";
import {
  PRELAUNCH_COMPARISON_GUIDE_URL,
  PRELAUNCH_DURATION_GUIDE_URL,
  PRELAUNCH_INJECTABLES_URL,
  PRELAUNCH_LIP_FILLER_URL,
  PRELAUNCH_MWL_URL,
  PRELAUNCH_OPENING_LIST_URL,
  OPENING_TEAM_SENTENCE,
  PRELAUNCH_TEAM,
  prelaunchDisplayName,
  prelaunchFaqs,
} from "@/lib/prelaunch";
import { FOOTER_LOCATION_LINE, NAP } from "@/lib/site";
import { openingListWebhookUrl } from "@/lib/opening-list";
import { OPENING, WDM } from "@/lib/site-config";

const sectionPad: CSSProperties = {
  maxWidth: 1100,
  margin: "0 auto",
  padding: "var(--ac-space-7) var(--ac-gutter)",
};

const faqLink: CSSProperties = { color: "var(--ac-navy)" };

function instagramHandle(url: string) {
  const handle = url.replace(/\/+$/, "").split("/").pop();
  return handle ? `@${handle}` : url;
}

/** Name, credentials, and role already shown on the card. */
function portraitAlt(person: (typeof PRELAUNCH_TEAM)[number]) {
  const name = prelaunchDisplayName(person);
  const detail = [person.credentials, person.role].filter(Boolean).join(", ");
  return detail ? `Portrait of ${name}, ${detail}` : `Portrait of ${name}`;
}

/**
 * Visible answer text stays identical to the FAQPage string. Known URLs and
 * the West Des Moines phone are wrapped as links. Longer URLs are matched
 * first so the booking URL is not split on the site root.
 */
const FAQ_LINKS: readonly { text: string; href: string; external?: boolean }[] = [
  { text: WDM.bookUrl, href: WDM.bookUrl, external: true },
  { text: WDM.url, href: WDM.url, external: true },
  { text: WDM.phone, href: `tel:${WDM.phoneRaw}` },
  { text: PRELAUNCH_DURATION_GUIDE_URL, href: "/guides/how-long-does-botox-last" },
  { text: PRELAUNCH_COMPARISON_GUIDE_URL, href: "/guides/botox-vs-xeomin-vs-jeuveau-vs-daxxify" },
  { text: PRELAUNCH_MWL_URL, href: "/services/medical-weight-loss" },
  { text: PRELAUNCH_LIP_FILLER_URL, href: "/services/lip-filler" },
  { text: PRELAUNCH_INJECTABLES_URL, href: "/services/injectables" },
  { text: PRELAUNCH_OPENING_LIST_URL, href: "#opening-list" },
  { text: "opening list", href: "#opening-list" },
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
          style={faqLink}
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

export function ComingSoon() {
  const faqs = prelaunchFaqs();

  return (
    <>
    <main id="main-content" tabIndex={-1}>
      <section className="ac-on-dark" style={{ background: "var(--ac-ink)", color: "var(--ac-porcelain)" }}>
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "72px var(--ac-gutter) 64px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <Image
            src="/brand/logo-ac-blush.svg"
            alt="Aesthetic Collective"
            width={64}
            height={55}
            style={{ height: 64, width: "auto" }}
            priority
            unoptimized
          />
          <Eyebrow color="var(--ac-rose-taupe)">Opening {OPENING}</Eyebrow>
          <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-porcelain)", margin: 0 }}>
            <TwoLine text="Coming Soon to Ankeny" />
          </h1>
          <Rule style={{ margin: "0 auto" }} />
          <p style={{ font: "var(--ac-lead)", color: "rgba(250,246,245,.85)", margin: 0, maxWidth: 640 }}>
            Aesthetic Collective is opening its third location in Ankeny, Iowa — {OPENING}. Join the opening list,
            or book at West Des Moines until then.
          </p>
          <a
            href={NAP.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              gap: 10,
              alignItems: "center",
              font: "var(--ac-body-f)",
              color: "var(--ac-cream-2)",
              textDecoration: "none",
            }}
          >
            <MapPin size={18} color="var(--ac-blush)" strokeWidth={1.8} style={{ flex: "none" }} />
            <span>
              {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
            </span>
            <span className="ac-sr-only"> (opens in a new tab)</span>
          </a>
          <nav aria-label="Primary" className="ac-prelaunch-jump">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/faq">FAQ</Link>
          </nav>
          <nav aria-label="On this page" className="ac-prelaunch-jump">
            <a href="#opening-list">Opening list</a>
            <a href="#team">Team</a>
            <Link href="/faq">FAQ</Link>
          </nav>
        </div>
      </section>

      <section id="opening-list" className="ac-prelaunch-section" style={{ background: "var(--ac-cream)" }}>
        {openingListWebhookUrl() ? (
          <div className="ac-split" style={{ ...sectionPad, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <Eyebrow>Opening list</Eyebrow>
              <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                <TwoLine text="Hear about the Ankeny opening" />
              </h2>
              <Rule />
              <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
                Leave your name and email to join the Ankeny opening list. Phone is optional. Choose the services you
                want to hear about.
              </p>
            </div>
            <OpeningListForm />
          </div>
        ) : (
          <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
            <Eyebrow>Opening list</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Hear about the Ankeny opening" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              Our Ankeny opening list is almost ready. In the meantime, you can book at West Des Moines,{" "}
              <a href={WDM.bookUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ac-navy)" }}>
                {WDM.bookUrl}
                <span className="ac-sr-only"> (opens in a new tab)</span>
              </a>{" "}
              or call West Des Moines{" "}
              <a href={`tel:${WDM.phoneRaw}`} style={{ color: "var(--ac-navy)" }}>
                {WDM.phone}
              </a>
              . That phone number is West Des Moines, not Ankeny.
            </p>
          </div>
        )}
      </section>

      <section id="services" className="ac-prelaunch-section" style={{ background: "var(--ac-porcelain)" }}>
        <div style={sectionPad}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 36 }}>
            <Eyebrow>Services</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="What Ankeny plans to offer" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 640 }}>
              Each service has its own page.
            </p>
          </div>
          <PrelaunchServiceCards heading="h3" />
        </div>
      </section>

      <section id="team" className="ac-prelaunch-section" style={{ background: "var(--ac-cream)" }}>
        <div style={sectionPad}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 36, maxWidth: 720 }}>
            <Eyebrow>Team</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Meet the team" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              {OPENING_TEAM_SENTENCE}
            </p>
          </div>
          <div className="ac-prelaunch-team">
            {PRELAUNCH_TEAM.map((person) => (
              <article key={person.id} className="ac-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                {person.photoId ? (
                  <FacePortrait
                    publicId={person.photoId}
                    alt={portraitAlt(person)}
                    style={{ width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "cover" }}
                  />
                ) : null}
                <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
                  <h3 style={{ font: "var(--ac-h4)", color: "var(--ac-ink)", margin: 0 }}>
                    {prelaunchDisplayName(person)}
                    {person.credentials ? (
                      <span style={{ font: "600 13px/1 var(--ac-font)", color: "var(--ac-tan-text)", letterSpacing: ".5px" }}>
                        {" "}
                        {person.credentials}
                      </span>
                    ) : null}
                  </h3>
                  {person.role ? (
                    <p
                      style={{
                        font: "600 11px/1.4 var(--ac-font)",
                        letterSpacing: person.role.length > 24 ? "0.12em" : "0.3em",
                        textTransform: "uppercase",
                        color: "var(--ac-muted)",
                        margin: 0,
                      }}
                    >
                      {person.role}
                    </p>
                  ) : null}
                  {person.bio ? (
                    <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: "6px 0 0" }}>{person.bio}</p>
                  ) : null}
                  {person.tags && person.tags.length > 0 ? (
                    <p style={{ font: "var(--ac-small)", color: "var(--ac-muted)", margin: "4px 0 0" }}>
                      {person.tags.join(" · ")}
                    </p>
                  ) : null}
                  {person.instagram ? (
                    <a
                      href={person.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ font: "var(--ac-small)", color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
                    >
                      {instagramHandle(person.instagram)}
                      <span className="ac-sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="ac-prelaunch-section" style={{ background: "var(--ac-porcelain)" }}>
        <div style={{ ...sectionPad, maxWidth: 860 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 12 }}>
            <Eyebrow>FAQ</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Questions" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              <Link href="/faq" style={{ color: "var(--ac-navy)" }}>
                Read the Ankeny pre-launch FAQ
              </Link>
            </p>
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
      </section>

      <section style={{ background: "var(--ac-cream)" }}>
        <div
          className="ac-split"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "var(--ac-space-7) var(--ac-gutter)",
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Eyebrow>In the meantime</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Book at our West Des Moines location" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              Until Ankeny opens, you can book with Aesthetic Collective in West Des Moines.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
              <Btn variant="secondary" href={WDM.bookUrl} external>
                Book in West Des Moines
              </Btn>
              <a href={`tel:${WDM.phoneRaw}`} className="ac-btn ac-btn--outline">
                <Phone size={16} strokeWidth={1.8} style={{ marginRight: 8 }} />
                West Des Moines {WDM.phone}
              </a>
            </div>
            <a
              href={WDM.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ font: "var(--ac-small)", color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              Visit aestheticcollectives.com
              <span className="ac-sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div style={{ borderRadius: 4, overflow: "hidden", boxShadow: "var(--ac-shadow-float)" }}>
            <MapEmbed height={340} />
          </div>
        </div>
      </section>
    </main>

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
        <nav aria-label="Footer" className="ac-prelaunch-jump" style={{ justifyContent: "center" }}>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/accessibility">Accessibility</Link>
        </nav>
        <p style={{ margin: "8px 0 0" }}>{FOOTER_LOCATION_LINE}</p>
        <p style={{ margin: "8px 0 0" }}>© 2026 Aesthetic Collective · Ankeny, IA</p>
      </footer>
    </>
  );
}
