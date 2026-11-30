// /blog/lower-face-botox — full article (client-supplied Semrush Content Toolkit
// draft, exported to Google Docs, published 2026-11-25). Copy is the client's
// verbatim; only internal links + CTA boxes were added. Static route takes
// precedence over the generic /blog/[slug] stub; the post is registered in
// POSTS (site.ts) so the blog index + sitemap pick it up.

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { Article, H2, H3, P, A, Bullets, CtaBox, PostDate } from "@/components/BlogArticle";
import { NAP, SITE_URL, postBySlug } from "@/lib/site";
import { cld } from "@/lib/cloudinary";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

const SLUG = "lower-face-botox";
const post = postBySlug(SLUG)!;

const TITLE = "Lower Face Botox: Enhance Contours & Reduce Wrinkles";
const H1 = "Understanding Lower Face Botox Treatments";
const DESCRIPTION =
  "Discover the benefits of lower face Botox treatments, including Botox for jowls and chin. Learn about its role in facial contouring, wrinkle reduction, and lip flip.";
// Publish date lives on the POSTS entry (site.ts) so the visible date, the
// blog index, and the schema datePublished all stay in sync.
const DATE_PUBLISHED = post.date;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    type: "article",
    title: `${TITLE} | ${NAP.name}`,
    description: DESCRIPTION,
    url: `/blog/${SLUG}`,
  },
};

// Cited sources from the client draft (tracking params stripped).
const SRC = {
  asps: { label: "plasticsurgery.org", href: "https://www.plasticsurgery.org/cosmetic-procedures/botulinum-toxin" },
  pmc9336581: { label: "pmc.ncbi.nlm.nih.gov", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9336581/" },
  pmc10520866: { label: "pmc.ncbi.nlm.nih.gov", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10520866/" },
  pmc7911364: { label: "pmc.ncbi.nlm.nih.gov", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7911364/" },
  cdc: { label: "cdc.gov", href: "https://www.cdc.gov/botulism/prevention/botulinum-toxin-injections.html" },
  cleveland: { label: "my.clevelandclinic.org", href: "https://my.clevelandclinic.org/health/treatments/22362-lip-flip" },
  dailymed: {
    label: "dailymed.nlm.nih.gov",
    href: "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=485d9b71-6881-42c5-a620-a4360c7192ab&type=display",
  },
  aadFaqs: { label: "aad.org", href: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs" },
  aadOverview: { label: "aad.org", href: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview" },
} as const;

/** Inline source citation, e.g. "(cdc.gov)". */
function Src({ s }: { s: { label: string; href: string } }) {
  return (
    <>
      {" "}
      (<A href={s.href}>{s.label}</A>)
    </>
  );
}

function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <ol
      style={{
        font: "var(--ac-body-f)",
        color: "var(--ac-body)",
        margin: 0,
        paddingLeft: 24,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  );
}

function articleSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: H1,
    description: DESCRIPTION,
    datePublished: DATE_PUBLISHED,
    author: { "@type": "Organization", name: NAP.name },
    publisher: {
      "@type": "Organization",
      name: NAP.name,
      url: `${SITE_URL}/`,
      "@id": `${SITE_URL}/#organization`,
    },
    image: cld(post.img, { w: 1200, h: 630 }),
    url: `${SITE_URL}/blog/${SLUG}`,
    mainEntityOfPage: `${SITE_URL}/blog/${SLUG}`,
  };
}

export default function LowerFaceBotoxPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          articleSchema(),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.cat, href: `/blog/${SLUG}` },
          ])
        )}
      />
      <PageHero
        eyebrow={post.cat}
        title={H1}
        publicId={post.img}
        trail={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.cat },
        ]}
      />

      <Article>
        <PostDate date={DATE_PUBLISHED} />
        <P>
          Lower face Botox uses targeted botulinum toxin injections to temporarily relax muscles around the
          mouth, chin, jawline, and sometimes the neck. It may soften certain wrinkles, reduce chin dimpling, or
          subtly change facial contours, but it cannot reproduce a surgical lift. Understanding which changes
          come from muscle activity&mdash;and which do not&mdash;is the starting point for realistic
          expectations.
          <Src s={SRC.asps} />
        </P>

        <H2>What can lower face Botox actually improve?</H2>
        <P>
          Lower face Botox can improve selected concerns caused by active muscles, including a pebbled chin,
          downward-pulling mouth corners, and some lines around the lips. Treatment works by reducing nerve
          signals that tell targeted muscles to contract. Its usefulness depends on whether muscle movement is
          genuinely contributing to the feature you want to change.
          <Src s={SRC.asps} />
        </P>
        <P>
          This distinction matters when considering{" "}
          <A href="/services/injectables/botox-dysport-xeomin">Botox for wrinkles</A>. Lines that become more
          noticeable when you purse your lips or tense your chin may respond differently from creases that
          remain visible at rest. An examination should separate muscle-related changes from skin laxity, volume
          loss, and underlying facial structure rather than treating every line as the same problem.
          <Src s={SRC.pmc9336581} />
        </P>
        <P>
          &ldquo;Botox&rdquo; is a brand name, not a general name for every injectable. Botulinum toxin products
          relax muscles; they are not interchangeable with{" "}
          <A href="/services/injectables/dermal-fillers">dermal fillers</A>, which add volume. Ask your clinician
          to identify the proposed product and explain why it matches your concern.
          <Src s={SRC.cdc} />
        </P>

        <H2>Common treatment areas and their limitations</H2>

        <H3>Chin dimpling and uneven texture</H3>
        <P>
          Chin Botox targets the mentalis muscle when excessive contraction creates a puckered or cobblestone
          appearance. Relaxing this muscle can make the chin surface look smoother. It does not add chin
          projection or correct an underlying skeletal imbalance, so surface smoothing and structural
          enhancement are different goals.
          <Src s={SRC.pmc10520866} />
        </P>
        <P>
          Placement matters because the mentalis sits close to muscles controlling the lower lip. Unintended
          effects on neighboring muscles can alter lip position or mouth function. A careful assessment should
          therefore consider your chin at rest, during speech, and with facial expression&mdash;not just in a
          still photograph.
          <Src s={SRC.pmc7911364} />
        </P>

        <H3>Lip flip and lines around the mouth</H3>
        <P>
          A lip flip relaxes part of the muscle surrounding the mouth, allowing the upper lip to roll outward
          slightly. This can make more of the lip visible without adding filler volume. The change is generally
          subtle, making it different from treatment intended to substantially increase lip fullness.
          <Src s={SRC.cleveland} />
        </P>
        <P>
          The trade-off is functional: relaxing the lip muscle can temporarily make drinking through a straw,
          whistling, or controlling liquids more difficult. Discuss these possibilities before treatment,
          especially if your work or hobbies depend on precise lip movement. The best-looking result is not
          necessarily the best choice if it interferes with activities you value.
          <Src s={SRC.cleveland} />
        </P>

        <H3>Mouth corners and jaw width</H3>
        <P>
          Selected injections may reduce the downward pull of muscles at the mouth corners. Separately, treating
          enlarged masseter muscles can reduce muscle-related lower-face width over time. These are different
          forms of facial contouring, and neither should be presented as a universal way to reshape the jaw.
          <Src s={SRC.asps} />
        </P>
        <P>
          For a useful consultation, describe the change you want rather than requesting a particular injection
          pattern:
        </P>
        <Bullets
          items={[
            <>
              <strong>Chin texture:</strong> &ldquo;My chin bunches when I speak or close my lips.&rdquo;
            </>,
            <>
              <strong>Lip appearance:</strong> &ldquo;My upper lip becomes less visible when I smile.&rdquo;
            </>,
            <>
              <strong>Resting expression:</strong> &ldquo;The corners of my mouth look pulled downward.&rdquo;
            </>,
            <>
              <strong>Jaw shape:</strong> &ldquo;I want to understand what makes my lower face look wide.&rdquo;
            </>,
          ]}
        />

        <CtaBox
          headline="Not Sure What's Driving Your Lower-Face Concern?"
          sub="A consultation separates muscle movement from volume loss and skin laxity, so your plan matches the actual cause."
          button="Book Your Free Consultation"
        />

        <H2>Does Botox for jowls work like a facelift?</H2>
        <P>
          Botox for jowls may provide a modest improvement when downward muscle pull contributes to the
          appearance of the jawline. It does not remove loose skin, reposition descended fat, or deliver the
          structural correction of facelift surgery. Significant jowling therefore needs a broader assessment
          than an injection-only treatment plan.
          <Src s={SRC.pmc9336581} />
        </P>
        <P>
          Relaxing selected lower-face and neck muscles can reduce downward tension in suitable patients.
          However, the phrase &ldquo;non-surgical facelift&rdquo; can suggest more lifting than Botox alone can
          achieve. Ask what specific feature is expected to improve and whether that improvement should be
          visible at rest, during movement, or both.
          <Src s={SRC.pmc9336581} />
        </P>
        <P>
          In the United States, BOTOX Cosmetic has an FDA-approved indication for temporary improvement of
          moderate to severe platysma bands associated with muscle activity. That indication is not a blanket
          approval for jowl lifting, lip flips, chin treatment, or masseter slimming. Ask whether your proposed
          use is off-label and what evidence supports it.
          <Src s={SRC.dailymed} />
        </P>

        <H2>What happens before, during, and after treatment?</H2>
        <P>
          Treatment should begin with a medical consultation and assessment of your facial movement, followed by
          targeted injections if appropriate. The clinician should explain the intended benefit, important
          risks, alternatives, and follow-up arrangements. Many people return to ordinary activities afterward,
          although temporary injection-site changes can occur.
          <Src s={SRC.aadFaqs} />
        </P>

        <H3>Before your appointment</H3>
        <P>
          Bring a complete medication list and details of previous injectable treatments, including the product
          and treatment date if known. Disclose swallowing or breathing problems, neuromuscular conditions,
          allergies, pregnancy, and breastfeeding. Infection at the planned injection site and certain allergic
          reactions are contraindications; other medical circumstances require individualized assessment. Do not
          stop prescribed medication simply to prepare for cosmetic treatment without advice from its
          prescriber.
          <Src s={SRC.dailymed} />
        </P>
        <P>Use the consultation to clarify the plan:</P>
        <Numbered
          items={[
            <>
              <strong>Identify the cause.</strong> Ask which muscle or anatomical feature is responsible for your
              concern.
            </>,
            <>
              <strong>Define the expected change.</strong> Request a realistic explanation rather than a promise
              of a &ldquo;lift.&rdquo;
            </>,
            <>
              <strong>Discuss function.</strong> Ask about effects on smiling, speaking, drinking, and chewing
              relevant to the proposed area.
            </>,
            <>
              <strong>Confirm follow-up.</strong> Find out when results will be reviewed and whom to contact with
              concerns.
            </>,
            <>
              <strong>Request the full cost.</strong> Clarify what is included and whether review appointments
              carry additional charges.
            </>,
          ]}
        />

        <H3>Recovery and developing results</H3>
        <P>
          Botulinum toxin does not produce its final effect immediately. General cosmetic results often begin
          appearing within several days, while a lip flip may take about two weeks to settle. Avoid judging the
          outcome too early or arranging first-time treatment immediately before an important event.
          <Src s={SRC.aadOverview} />
        </P>
        <P>
          Follow the treating clinician&rsquo;s aftercare instructions, including advice about exercise and
          handling the treated area. Avoid rubbing or massaging injection sites unless specifically instructed
          otherwise. If something feels wrong, contact the practice rather than relying on social-media
          reassurance.
          <Src s={SRC.aadFaqs} />
        </P>

        <H2>Safety deserves more attention than the treatment trend</H2>
        <P>
          Temporary redness, swelling, soreness, and bruising can occur after injections. In the lower face,
          unwanted muscle weakness may also affect symmetry or mouth function. These possibilities make
          anatomical knowledge and experience with the specific treatment area especially important.
          <Src s={SRC.aadFaqs} />
        </P>
        <P>
          Botulinum toxin products carry a boxed warning about effects spreading beyond the injection area.{" "}
          <strong>
            Seek immediate medical attention for difficulty breathing, swallowing, or speaking after treatment.
          </strong>{" "}
          Do not wait for a routine follow-up appointment if these symptoms develop.
          <Src s={SRC.dailymed} />
        </P>
        <P>
          Choose a licensed healthcare professional with appropriate training, and confirm that treatment will
          use an FDA-approved product obtained through an authorized source. The CDC recommends asking about
          both the provider&rsquo;s qualifications and the product. A low price is not a substitute for those
          checks.
          <Src s={SRC.cdc} />
        </P>

        <H2>Plan for temporary results, not a permanent change</H2>
        <P>
          Cosmetic botulinum toxin effects commonly last around three to four months, although duration varies
          by treatment area and individual response. A lip flip may wear off sooner than some other facial
          treatments. Ask for an area-specific estimate rather than assuming every lower-face injection follows
          the same timeline.
          <Src s={SRC.aadOverview} />
        </P>
        <P>
          Before committing, consider both the first appointment and possible ongoing maintenance. Ask the
          practice how it assesses returning muscle activity and whether further treatment remains appropriate.
          Comparing standardized photographs at rest and during expression can make that discussion more useful
          than relying on memory alone.
        </P>

        <H2>The takeaway: match the treatment to the cause</H2>
        <P>
          Lower face Botox is best understood as a targeted muscle treatment, not a catch-all solution for
          facial aging. It can address selected movement-related concerns, but its limits matter as much as its
          benefits.
          <Src s={SRC.asps} /> Bring clear goals to a <A href="/book">qualified clinician</A>, ask about
          functional trade-offs, and choose a plan based on your anatomy rather than the name of a trending
          procedure.
        </P>
      </Article>

      <BookCTA />
    </>
  );
}
