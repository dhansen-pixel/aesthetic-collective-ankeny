// Pre-opening service pages. Rendered while SITE_STATUS is "coming-soon",
// without the open-site header (that header shows Ankeny phone and booking
// placeholders). Copy comes from src/lib/prelaunch-pages.ts.

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { OpeningListForm } from "./OpeningListForm";
import { JsonLd } from "./snippets";
import { Btn, Eyebrow, Rule, TwoLine } from "./ui";
import { openingListWebhookUrl } from "@/lib/opening-list";
import { INJECTABLES_DURATION_LINK } from "@/lib/botox-duration-guide";
import { INJECTABLES_GUIDE_LINK } from "@/lib/neuromodulator-guide";
import {
  WDM_SERVICE_LINK_LEAD,
  prelaunchServicesIndexFaqs,
  standaloneIndexCards,
  wdmServiceSeeLabel,
  type PrelaunchComparison,
  type PrelaunchOpeningCta,
  type PrelaunchPage,
  type PrelaunchQuickFacts,
  type PrelaunchWalkthrough,
  type StandaloneIndexCard,
} from "@/lib/prelaunch-pages";
import {
  BOTOX_DURATION_GUIDE_PATH,
  NEUROMODULATOR_GUIDE_PATH,
  PRELAUNCH_DURATION_GUIDE_URL,
  PRELAUNCH_INJECTABLES_URL,
  PRELAUNCH_LIP_FILLER_URL,
  PRELAUNCH_MICRONEEDLING_URL,
  PRELAUNCH_MWL_URL,
  PRELAUNCH_OPENING_LIST_URL,
  PRELAUNCH_SERVICES,
} from "@/lib/prelaunch";
import { breadcrumbSchema, faqSchema, jsonLd, prelaunchServiceNode } from "@/lib/schema";
import { FOOTER_LOCATION_LINE, NAP, SITE_URL } from "@/lib/site";
import { OPENING, WDM } from "@/lib/site-config";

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

function Paras({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((p) => (
        <p key={p} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          {p}
        </p>
      ))}
    </>
  );
}

const FAQ_LINKS: readonly { text: string; href: string; external?: boolean }[] = [
  { text: WDM.bookUrl, href: WDM.bookUrl, external: true },
  { text: WDM.url, href: WDM.url, external: true },
  { text: WDM.phone, href: `tel:${WDM.phoneRaw}` },
  { text: PRELAUNCH_DURATION_GUIDE_URL, href: BOTOX_DURATION_GUIDE_PATH },
  { text: `${SITE_URL}${NEUROMODULATOR_GUIDE_PATH}`, href: NEUROMODULATOR_GUIDE_PATH },
  { text: PRELAUNCH_MWL_URL, href: "/services/medical-weight-loss" },
  { text: PRELAUNCH_LIP_FILLER_URL, href: "/services/lip-filler" },
  { text: PRELAUNCH_OPENING_LIST_URL, href: "#opening-list" },
  { text: "opening list", href: "#opening-list" },
  { text: PRELAUNCH_INJECTABLES_URL, href: "/services/injectables" },
  { text: `${SITE_URL}/services/fillers`, href: "/services/fillers" },
  { text: `${SITE_URL}/services/facials`, href: "/services/facials" },
  { text: PRELAUNCH_MICRONEEDLING_URL, href: "/services/medical-microneedling" },
  { text: `${SITE_URL}/faq`, href: "/faq" },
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
          style={{ color: "var(--ac-navy)" }}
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

const navLink: CSSProperties = {
  color: "var(--ac-porcelain)",
  fontFamily: "var(--ac-font)",
  fontWeight: 500,
  fontSize: 13,
  lineHeight: "20px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  textDecoration: "none",
  minHeight: 44,
  display: "inline-flex",
  alignItems: "center",
};

export function PrelaunchFrame({
  children,
  openingListHref = "#opening-list",
}: {
  children: ReactNode;
  /** Pages without their own opening-list section point the header link at the home page's. */
  openingListHref?: string;
}) {
  return (
    <>
      <header className="ac-on-dark" style={{ background: "var(--ac-ink)", color: "var(--ac-porcelain)" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "18px var(--ac-gutter)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <Link href="/" style={{ display: "inline-flex", alignItems: "center" }}>
            <Image
              src="/brand/logo-ac-blush.svg"
              alt="Aesthetic Collective"
              width={48}
              height={41}
              style={{ height: 48, width: "auto" }}
              loading="eager"
              unoptimized
            />
          </Link>
          <nav aria-label="Primary" style={{ display: "flex", flexWrap: "wrap", gap: "0 18px" }}>
            <Link href="/" style={navLink}>
              Home
            </Link>
            <Link href="/services" style={navLink}>
              Services
            </Link>
            <Link href="/about" style={navLink}>
              About
            </Link>
            <Link href="/faq" style={navLink}>
              FAQ
            </Link>
            <Link href={openingListHref} style={navLink}>
              Opening list
            </Link>
          </nav>
          <p style={{ fontFamily: "var(--ac-font)", fontWeight: 600, fontSize: 12, lineHeight: "20px", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--ac-rose-taupe)", margin: 0 }}>
            Opening {OPENING}
          </p>
        </div>
      </header>
      {children}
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
        <nav aria-label="Footer" style={{ display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap", marginBottom: 8 }}>
          <Link href="/" style={navLink}>
            Home
          </Link>
          <Link href="/services" style={navLink}>
            Services
          </Link>
          <Link href="/about" style={navLink}>
            About
          </Link>
          <Link href="/faq" style={navLink}>
            FAQ
          </Link>
          <Link href="/accessibility" style={navLink}>
            Accessibility
          </Link>
        </nav>
        <p style={{ margin: "8px 0 0" }}>{FOOTER_LOCATION_LINE}</p>
        <p style={{ margin: "8px 0 0" }}>© 2026 Aesthetic Collective · Ankeny, IA</p>
      </footer>
    </>
  );
}

function Crumbs({ current }: { current?: string }) {
  const linkStyle: CSSProperties = { color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 };
  return (
    <nav aria-label="Breadcrumb" style={{ font: "var(--ac-small)", color: "var(--ac-muted)" }}>
      <Link href="/" style={linkStyle}>
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      {current ? (
        <>
          <Link href="/services" style={linkStyle}>
            Services
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{current}</span>
        </>
      ) : (
        <span aria-current="page">Services</span>
      )}
    </nav>
  );
}

const noteBox: CSSProperties = {
  margin: 0,
  padding: "14px 16px",
  background: "var(--ac-blush)",
  color: "var(--ac-ink)",
  font: "var(--ac-body-f)",
  maxWidth: 720,
};

function ComingNote({ subject }: { subject: string }) {
  return (
    <p style={noteBox}>
      <strong>Coming {OPENING}.</strong> {subject} at the Ankeny location yet. An exact opening date is not set.
    </p>
  );
}

function PageLead({ lead, priceLine }: { lead: string; priceLine?: string }) {
  return (
    <div style={{ ...noteBox, display: "flex", flexDirection: "column", gap: 10 }}>
      <p style={{ margin: 0 }}>{lead}</p>
      {priceLine ? (
        <p style={{ margin: 0 }}>
          <strong>{priceLine}</strong>
        </p>
      ) : null}
    </div>
  );
}

function AddressLine() {
  return (
    <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
      <a href={NAP.mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ac-navy)" }}>
        {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
        <span className="ac-sr-only"> (opens in a new tab)</span>
      </a>
    </p>
  );
}

function QuickAnswer({ text }: { text: string }) {
  return (
    <section
      aria-label="Quick answer"
      style={{
        background: "var(--ac-cream)",
        borderLeft: "4px solid var(--ac-gold)",
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 720,
      }}
    >
      <Eyebrow>Quick answer</Eyebrow>
      <p style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", margin: 0 }}>{text}</p>
    </section>
  );
}

function OpeningCta({ cta }: { cta: PrelaunchOpeningCta }) {
  return (
    <section
      aria-label={cta.heading}
      style={{
        background: "var(--ac-cream)",
        borderLeft: "4px solid var(--ac-gold)",
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 720,
      }}
    >
      <Eyebrow>{cta.heading}</Eyebrow>
      <div style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)" }}>
        <FaqAnswer text={cta.text} />
      </div>
    </section>
  );
}

function QuickFacts({ facts }: { facts: PrelaunchQuickFacts }) {
  return (
    <section
      aria-label={facts.heading}
      style={{
        background: "var(--ac-cream)",
        borderLeft: "4px solid var(--ac-gold)",
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: 720,
      }}
    >
      <Eyebrow>{facts.heading}</Eyebrow>
      <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {facts.items.map((item) => (
          <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <dt style={{ font: "var(--ac-small)", color: "var(--ac-ink)", margin: 0, fontWeight: 600 }}>{item.label}</dt>
            <dd style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", margin: 0 }}>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Walkthrough({ walkthrough }: { walkthrough: PrelaunchWalkthrough }) {
  return (
    <section style={prose} aria-labelledby="virtual-walkthrough">
      <h2 id="virtual-walkthrough" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
        <TwoLine text={walkthrough.heading} />
      </h2>
      {walkthrough.intro.map((paragraph) => (
        <div key={paragraph} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)" }}>
          <FaqAnswer text={paragraph} />
        </div>
      ))}
      <ol style={{ margin: 0, paddingLeft: 22, display: "flex", flexDirection: "column", gap: 16 }}>
        {walkthrough.steps.map((step) => (
          <li key={step.name} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)" }}>
            <h3 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "0 0 6px" }}>{step.name}</h3>
            <FaqAnswer text={step.text} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function ComparisonTable({ comparison }: { comparison: PrelaunchComparison }) {
  return (
    <section aria-labelledby="how-they-compare" style={{ ...prose, maxWidth: "100%", minWidth: 0 }}>
      <h2 id="how-they-compare" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
        <TwoLine text={comparison.heading} />
      </h2>
      <Paras items={comparison.intro} />
      <div className="ac-compare-scroll">
        <table className="ac-compare">
          <caption className="ac-sr-only">{comparison.heading}</caption>
          <thead>
            <tr>
              {comparison.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.cells[0]}>
                {row.cells.map((cell, index) =>
                  index === 0 ? (
                    <th key={cell} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={cell}>{cell}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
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

const contentLink: CSSProperties = {
  color: "var(--ac-navy)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
};

function WestDesMoinesSection({ service }: { service?: PrelaunchPage }) {
  return (
    <section style={{ background: "var(--ac-porcelain)" }}>
      <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
        <Eyebrow>In the meantime</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
          <TwoLine text="Can't wait? Book now at our West Des Moines location" />
        </h2>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Until Ankeny opens, you can book at Aesthetic Collective in West Des Moines. The phone number below is the
          West Des Moines studio.
        </p>
        {service ? (
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            {WDM_SERVICE_LINK_LEAD}{" "}
            <a href={service.wdmHref} target="_blank" rel="noopener noreferrer" style={contentLink}>
              {wdmServiceSeeLabel(service.name)}
              <span className="ac-sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        ) : null}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
          <Btn variant="primary" href={WDM.bookUrl} external>
            Book in West Des Moines
          </Btn>
          <a href={`tel:${WDM.phoneRaw}`} className="ac-btn ac-btn--outline">
            <Phone size={16} strokeWidth={1.8} style={{ marginRight: 8 }} />
            West Des Moines {WDM.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PrelaunchServiceCards({
  heading,
  extra = [],
}: {
  heading: "h2" | "h3";
  extra?: readonly StandaloneIndexCard[];
}) {
  const Heading = heading;
  const cards = [
    ...PRELAUNCH_SERVICES.map((service) => ({
      id: service.id,
      name: service.name,
      description: service.description,
    })),
    ...extra,
  ];
  return (
    <div className="ac-prelaunch-services">
      {cards.map((service) => (
        <article key={service.id} className="ac-card ac-card--bordered" style={{ padding: "26px 24px" }}>
          <Heading style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "0 0 12px" }}>
            <Link
              href={`/services/${service.id}`}
              style={{
                color: "inherit",
                textDecoration: "underline",
                textUnderlineOffset: 3,
                textDecorationColor: "var(--ac-gold)",
              }}
            >
              <TwoLine text={service.name} />
            </Link>
          </Heading>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: "0 0 14px" }}>{service.description}</p>
          <Link
            href={`/services/${service.id}`}
            style={{
              font: "var(--ac-small)",
              color: "var(--ac-navy)",
              textDecoration: "underline",
              textUnderlineOffset: 3,
            }}
          >
            Learn more about {service.name}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PrelaunchServicesIndex() {
  const extras = standaloneIndexCards();
  const faqs = prelaunchServicesIndexFaqs();
  return (
    <PrelaunchFrame>
      <JsonLd
        data={jsonLd(
          ...PRELAUNCH_SERVICES.map((service) =>
            prelaunchServiceNode(service.name, service.description, service.id)
          ),
          ...extras.map((card) => prelaunchServiceNode(card.name, card.description, card.id)),
          faqSchema([...faqs]),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ])
        )}
      />
      <main id="main-content" tabIndex={-1}>
        <section style={{ background: "var(--ac-porcelain)" }}>
          <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18 }}>
            <Crumbs />
            <Eyebrow>Opening {OPENING}</Eyebrow>
            <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0, maxWidth: "18em" }}>
              <TwoLine text={`Services in Ankeny, Iowa (Opening ${OPENING})`} />
            </h1>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 720 }}>
              These are the services Aesthetic Collective plans to offer in Ankeny. Each one has its own page.
            </p>
            <ComingNote subject="These services are not available" />
            <AddressLine />
            <PrelaunchServiceCards heading="h2" extra={extras} />
          </div>
        </section>
        <section style={{ background: "var(--ac-porcelain)" }} aria-labelledby="services-faq">
          <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
            <h2 id="services-faq" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Questions" />
            </h2>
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
        <OpeningListSection />
        <WestDesMoinesSection />
      </main>
    </PrelaunchFrame>
  );
}

export function PrelaunchServicePage({ page }: { page: PrelaunchPage }) {
  return (
    <PrelaunchFrame>
      <JsonLd
        data={jsonLd(
          prelaunchServiceNode(page.name, page.about[0], page.slug, page.priceLine),
          faqSchema([...page.faqs]),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: page.name, href: `/services/${page.slug}` },
          ])
        )}
      />
      <main id="main-content" tabIndex={-1}>
        <article style={{ background: "var(--ac-porcelain)" }}>
          <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 28 }}>
            <Crumbs current={page.name} />
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <Eyebrow>Opening {OPENING}</Eyebrow>
              <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0, maxWidth: "16em" }}>
                <TwoLine text={`${page.name} in Ankeny, Iowa (Opening ${OPENING})`} />
              </h1>
              <Rule />
              {page.lead ? (
                <PageLead lead={page.lead} priceLine={page.priceLine} />
              ) : (
                <ComingNote subject="This service is not available" />
              )}
              <AddressLine />
              {page.quickFacts ? <QuickFacts facts={page.quickFacts} /> : null}
              {page.openingCta ? <OpeningCta cta={page.openingCta} /> : null}
              {page.quickAnswer ? <QuickAnswer text={page.quickAnswer} /> : null}
            </div>

            <section style={prose} aria-labelledby="what-it-is">
              <h2 id="what-it-is" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                <TwoLine text="What it is" />
              </h2>
              <Paras items={page.about} />
            </section>

            <section style={prose} aria-labelledby="who-its-for">
              <h2 id="who-its-for" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                <TwoLine text="Who it's for" />
              </h2>
              <Paras items={page.who} />
            </section>

            <section style={prose} aria-labelledby="what-to-expect">
              <h2 id="what-to-expect" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                <TwoLine text="What to expect" />
              </h2>
              <Paras items={page.expect} />
            </section>

            {page.options.length > 0 ? (
              <section style={prose} aria-labelledby="planned-options">
                <h2 id="planned-options" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                  <TwoLine text="Planned options" />
                </h2>
                {page.options.map((option) => (
                  <div key={option.name} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <h3 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
                      {option.href ? (
                        <Link href={option.href} style={contentLink}>
                          {option.name}
                        </Link>
                      ) : (
                        option.name
                      )}
                    </h3>
                    <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{option.text}</p>
                  </div>
                ))}
              </section>
            ) : null}

            {page.walkthrough ? <Walkthrough walkthrough={page.walkthrough} /> : null}

            {page.comparison ? <ComparisonTable comparison={page.comparison} /> : null}

            {page.slug === "injectables" ? (
              <nav aria-label="Guides" style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 720 }}>
                <Link href={NEUROMODULATOR_GUIDE_PATH} style={contentLink}>
                  {INJECTABLES_GUIDE_LINK}
                </Link>
                <Link href={BOTOX_DURATION_GUIDE_PATH} style={contentLink}>
                  {INJECTABLES_DURATION_LINK}
                </Link>
              </nav>
            ) : null}

            {page.related.length > 0 ? (
              <nav aria-label="Related services" style={prose}>
                <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
                  <TwoLine text="Related services" />
                </h2>
                <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8 }}>
                  {page.related.map((item) => (
                    <li key={item.slug} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)" }}>
                      <Link
                        href={`/services/${item.slug}`}
                        style={{ color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <section className="ac-prelaunch-section" style={{ ...prose, maxWidth: 760 }} aria-labelledby="service-faq">
              <h2 id="service-faq" style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                <TwoLine text="Questions" />
              </h2>
              <div>
                {page.faqs.map((faq, i) => (
                  <details key={faq.q} className="ac-faq" {...(i === 0 ? { open: true } : {})}>
                    <summary>{faq.q}</summary>
                    <div style={{ padding: "0 0 22px", font: "var(--ac-body-f)", color: "var(--ac-body)", maxWidth: 680 }}>
                      <FaqAnswer text={faq.a} />
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </article>
        <OpeningListSection />
        <WestDesMoinesSection service={page} />
      </main>
    </PrelaunchFrame>
  );
}
