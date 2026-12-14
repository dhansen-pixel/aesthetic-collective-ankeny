// Coming-soon guide page. Uses the same frame as the pre-opening service
// pages. The West Des Moines booking link is the button and the FAQ URL.
// This page does not render a phone number.

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { PrelaunchFrame } from "./PrelaunchServicePage";
import { OpeningListForm } from "./OpeningListForm";
import { JsonLd } from "./snippets";
import { Btn, Eyebrow, Rule, TwoLine } from "./ui";
import { openingListWebhookUrl } from "@/lib/opening-list";
import {
  GUIDE_BOOK_LABEL,
  GUIDE_BREADCRUMB,
  GUIDE_COMING_NOTE,
  GUIDE_H1,
  GUIDE_INJECTABLES_LABEL,
  GUIDE_INTRO,
  GUIDE_META_DESCRIPTION,
  GUIDE_PUBLISHED_ISO,
  GUIDE_PUBLISHED_LABEL,
  GUIDE_SECTIONS,
  INJECTABLES_URL,
  NEUROMODULATOR_GUIDE_PATH,
  guideFaqs,
} from "@/lib/neuromodulator-guide";
import { articleSchema, breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { NAP } from "@/lib/site";
import { IS_OPEN, OPENING, WDM } from "@/lib/site-config";

const sectionPad: CSSProperties = {
  maxWidth: 1100,
  margin: "0 auto",
  padding: "var(--ac-space-7) var(--ac-gutter)",
};

const prose: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 16,
  maxWidth: 720,
};

const contentLink: CSSProperties = {
  color: "var(--ac-navy)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
};

const LINK_URLS = [INJECTABLES_URL, WDM.bookUrl];

function LinkedText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length > 0) {
    let at = -1;
    let url = "";
    for (const candidate of LINK_URLS) {
      const index = rest.indexOf(candidate);
      if (index !== -1 && (at === -1 || index < at)) {
        at = index;
        url = candidate;
      }
    }
    if (at === -1) {
      parts.push(rest);
      break;
    }
    if (at > 0) parts.push(rest.slice(0, at));
    if (url === INJECTABLES_URL) {
      parts.push(
        <Link key={key++} href="/services/injectables" style={contentLink}>
          {url}
        </Link>
      );
    } else {
      parts.push(
        <a key={key++} href={url} style={contentLink} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
      );
    }
    rest = rest.slice(at + url.length);
  }
  return <>{parts}</>;
}

function Crumbs() {
  return (
    <nav aria-label="Breadcrumb" style={{ font: "var(--ac-small)", color: "var(--ac-muted)" }}>
      <Link href="/" style={contentLink}>
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      <Link href="/services/injectables" style={contentLink}>
        Injectables
      </Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{GUIDE_BREADCRUMB}</span>
    </nav>
  );
}

function OpeningListSection() {
  return (
    <section id="opening-list" className="ac-prelaunch-section" style={{ background: "var(--ac-cream)" }}>
      {openingListWebhookUrl() ? (
        <div className="ac-split" style={{ ...sectionPad, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Eyebrow>Opening list</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Join the opening list" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              Leave your name and email to hear about the Ankeny opening. Phone is optional.
            </p>
          </div>
          <OpeningListForm />
        </div>
      ) : (
        <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
          <Eyebrow>Opening list</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text="Join the opening list" />
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            The Ankeny opening list is almost ready. You can still book at West Des Moines in the meantime.
          </p>
        </div>
      )}
    </section>
  );
}

function BookSection() {
  return (
    <section style={{ background: "var(--ac-porcelain)" }}>
      <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
        <Eyebrow>In the meantime</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
          <TwoLine text="Can't wait? Book now at our West Des Moines location" />
        </h2>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Until Ankeny opens, you can book at Aesthetic Collective in West Des Moines:{" "}
          <a href={WDM.bookUrl} style={contentLink} target="_blank" rel="noopener noreferrer">
            {WDM.bookUrl}
          </a>
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
          <Btn variant="primary" href={WDM.bookUrl} external>
            {GUIDE_BOOK_LABEL}
          </Btn>
          <Btn variant="outline" href="/services/injectables">
            {GUIDE_INJECTABLES_LABEL}
          </Btn>
        </div>
      </div>
    </section>
  );
}

function GuideArticle() {
  return (
    <article style={{ background: "var(--ac-porcelain)" }}>
      <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 28 }}>
        <Crumbs />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Eyebrow>Opening {OPENING}</Eyebrow>
          <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0, maxWidth: "18em" }}>
            <TwoLine text={GUIDE_H1} />
          </h1>
          <Rule />
          <p style={{ font: "var(--ac-small)", color: "var(--ac-muted)", margin: 0 }}>
            <time dateTime={GUIDE_PUBLISHED_ISO}>{GUIDE_PUBLISHED_LABEL}</time>
          </p>
          <p
            style={{
              margin: 0,
              padding: "14px 16px",
              background: "var(--ac-blush)",
              color: "var(--ac-ink)",
              font: "var(--ac-body-f)",
              maxWidth: 720,
            }}
          >
            {GUIDE_COMING_NOTE}
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            <a href={NAP.mapUrl} target="_blank" rel="noopener noreferrer" style={contentLink}>
              {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
            </a>
          </p>
        </div>

        <div style={prose}>
          {GUIDE_INTRO.map((paragraph) => (
            <p key={paragraph} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              {paragraph}
            </p>
          ))}
        </div>

        <nav aria-label="On this page" style={prose}>
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text="On this page" />
          </h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
            {GUIDE_SECTIONS.map((section) => (
              <li key={section.id} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)" }}>
                <a href={`#${section.id}`} style={contentLink}>
                  {section.question}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {GUIDE_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="ac-prelaunch-section" style={prose} aria-labelledby={section.id + "-title"}>
            <h2 id={`${section.id}-title`} style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text={section.question} />
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
                <LinkedText text={paragraph} />
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}

export function NeuromodulatorGuide() {
  const structuredData = (
    <JsonLd
      data={jsonLd(
        articleSchema({
          headline: GUIDE_H1,
          description: GUIDE_META_DESCRIPTION,
          path: NEUROMODULATOR_GUIDE_PATH,
          datePublished: GUIDE_PUBLISHED_ISO,
        }),
        faqSchema(guideFaqs()),
        breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Injectables", href: "/services/injectables" },
          { label: GUIDE_BREADCRUMB, href: NEUROMODULATOR_GUIDE_PATH },
        ])
      )}
    />
  );

  const body = (
    <>
      <GuideArticle />
      {IS_OPEN ? null : <OpeningListSection />}
      <BookSection />
    </>
  );

  if (IS_OPEN) {
    return (
      <>
        {structuredData}
        {body}
      </>
    );
  }

  return (
    <PrelaunchFrame>
      {structuredData}
      <main>{body}</main>
    </PrelaunchFrame>
  );
}
