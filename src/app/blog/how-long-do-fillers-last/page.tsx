// /blog/how-long-do-fillers-last — full SEO article (weekly blog routine, 2026-10).
// Static route takes precedence over the generic /blog/[slug] stub; the post is
// registered in POSTS (site.ts) so the blog index + sitemap pick it up.

import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import {
  Article,
  H2,
  H3,
  P,
  A,
  Bullets,
  DataTable,
  CtaBox,
  FaqList,
  PostDate,
} from "@/components/BlogArticle";
import { NAP, SITE_URL, postBySlug } from "@/lib/site";
import { cld } from "@/lib/cloudinary";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";

const SLUG = "how-long-do-fillers-last";
const post = postBySlug(SLUG)!;

const TITLE = "How Long Do Fillers Last? Duration by Area & Type";
const DESCRIPTION =
  "How long do dermal fillers last in the lips, cheeks, jawline, and under-eyes? Typical timelines by area and filler type, plus what makes results fade faster.";
// Publish date lives on the POSTS entry (site.ts) so the visible date, the
// blog index, and the schema datePublished all stay in sync.
const DATE_PUBLISHED = post.date;

export const metadata: Metadata = {
  // Routine supplies the exact title tag — absolute so the layout template
  // doesn't append the brand.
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

// Visible FAQ copy — also the FAQPage schema source, so JSON-LD matches the page.
const FAQS = [
  {
    q: "How long does lip filler last?",
    a: "Lip filler typically lasts around six to twelve months. The lips move constantly when you talk, eat, and smile, and that movement breaks hyaluronic acid down faster than it does in stiller areas like the cheeks. Many patients schedule a refresh about once a year, though your own timeline depends on the product used and how quickly your body metabolizes it.",
  },
  {
    q: "How long does cheek filler last?",
    a: "Cheek filler is usually among the longest-lasting placements, commonly twelve to eighteen months. The midface moves less than the lips, and the firmer, more structured products used for cheek volume are built to hold their shape over time. Results vary from person to person, which is why we reassess at each visit rather than assuming a fixed schedule.",
  },
  {
    q: "Do fillers last longer the more often you get them?",
    a: "Often, yes. Once an area has an established base of product and the collagen response that comes with it, maintenance visits frequently need less filler and can be spaced further apart than your first appointments. That pattern isn't universal, but it's common enough that many long-term patients settle into a once-a-year rhythm.",
  },
  {
    q: "Can fillers be dissolved if I don't like the result?",
    a: "Hyaluronic acid fillers can be dissolved with an enzyme called hyaluronidase, usually over one or two short visits. That reversibility is a real advantage of HA products, especially for first-time patients. Biostimulators like Sculptra and Radiesse work by building your own collagen, so they can't be dissolved the same way — one reason product choice matters at the consultation stage.",
  },
  {
    q: "How can I make my filler results last longer?",
    a: "Daily sunscreen, consistent skincare, staying hydrated, and not smoking all support the skin the filler sits in. Very high-intensity endurance training can speed up metabolism of the product in some patients, though that's no reason to skip workouts. The biggest factor is simply keeping your maintenance visits before the product has fully faded, so each appointment builds on the last.",
  },
];

function articleSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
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

export default function HowLongDoFillersLastPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          articleSchema(),
          faqSchema(FAQS),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.cat, href: `/blog/${SLUG}` },
          ])
        )}
      />
      <PageHero
        eyebrow={post.cat}
        title={TITLE}
        publicId={post.img}
        trail={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.cat },
        ]}
      />

      <Article>
        <PostDate date={DATE_PUBLISHED} />
        <H2>The Short Answer</H2>
        <Bullets
          items={[
            "Most hyaluronic acid dermal fillers last somewhere between six and eighteen months, depending on the treatment area, the specific product, and your own metabolism.",
            "High-movement areas fade fastest: lips typically hold six to twelve months, while cheeks and jawline placements commonly last twelve to eighteen.",
            "Biostimulators such as Sculptra and Radiesse work differently — they build your own collagen gradually, and improvements can persist for two years or more.",
            "Fillers don't vanish overnight. The product softens gradually, which is why well-timed maintenance visits keep results looking seamless.",
            "Individual results vary. A consultation is the only honest way to predict your timeline, because it depends on your anatomy, goals, and treatment history.",
          ]}
        />

        <CtaBox
          headline="Wondering what your timeline would look like?"
          sub="A complimentary consultation maps out product, placement, and maintenance before anything is injected."
          button="Book Your Free Consultation"
        />

        <H2>What Determines How Long Fillers Last</H2>
        <P>
          Dermal fillers restore volume that the face gradually loses with age, and how long that restored
          volume holds depends on a handful of predictable factors. The two biggest are what was injected and
          where it was placed. Most modern fillers are made of hyaluronic acid, a sugar molecule your body
          produces naturally, which means your body also knows how to break it down. Products designed for
          structure, like those used in the cheeks or jawline, are more densely cross-linked so they resist
          that breakdown longer. Softer, more flexible products used in the lips or around the mouth are
          metabolized faster.
        </P>
        <P>
          Movement matters just as much. The lips are the most active tissue on your face, so filler placed
          there is worked on constantly. The midface barely moves by comparison, which is part of why cheek
          filler tends to outlast lip filler by six months or more.
        </P>
        <P>
          Then there is you. Metabolism varies widely from person to person: some patients still have visible
          volume at eighteen months, while others notice softening before the one-year mark. Age, lifestyle,
          and even how much high-intensity exercise you do can nudge the timeline. None of these are reasons
          for concern — they are simply why no provider can promise an exact expiration date, and why{" "}
          <A href="/services/injectables/dermal-fillers">our dermal filler treatments</A> at Aesthetic
          Collective in West Des Moines always start with an individual assessment rather than a standard
          schedule.
        </P>

        <H2>How Long Fillers Last by Treatment Area</H2>
        <P>
          These ranges reflect what most patients experience with hyaluronic acid fillers. Your own results
          may sit outside them, and that is normal — results vary with product choice, the amount placed, and
          individual metabolism.
        </P>
        <DataTable
          head={["Treatment Area", "Typical Duration", "Why"]}
          rows={[
            [
              "Lips",
              "6–12 months",
              "Constant movement from talking, eating, and expression breaks hyaluronic acid down faster here than anywhere else on the face.",
            ],
            [
              "Cheeks / midface",
              "12–18 months",
              "Low movement plus firmer, structural products designed to lift and contour make this one of the longest-lasting placements.",
            ],
            [
              "Jawline and chin",
              "12–15 months",
              "Structural products hold well along the bone, though chewing muscles add some movement compared to the cheeks.",
            ],
            [
              "Under-eyes (tear trough)",
              "9–12 months or longer",
              "A delicate area treated with small amounts of soft product; some patients retain improvement well past a year.",
            ],
            [
              "Smile lines (nasolabial folds)",
              "6–12 months",
              "Moderate movement around the mouth shortens the window compared to the midface.",
            ],
          ]}
        />
        <P>
          A useful rule of thumb: the more an area moves, the shorter the duration; the more structural the
          product, the longer it holds. Your injector balances both when choosing what goes where — the
          facial-balancing approach we use means product selection follows your anatomy, not a template.
        </P>

        <H2>Hyaluronic Acid Fillers vs. Biostimulators</H2>
        <P>
          &ldquo;Filler&rdquo; is really two categories, and they age differently. Knowing which one you are
          getting is the single best way to set expectations about longevity.
        </P>
        <H3>Hyaluronic Acid Fillers</H3>
        <P>
          Hyaluronic acid (HA) fillers such as Juvederm and Restylane give immediate volume: what you see at
          your two-week check is essentially the result. They are gradually metabolized over six to eighteen
          months depending on the area, and they are reversible — an enzyme called hyaluronidase can dissolve
          HA product early if you ever want to adjust course. That combination of instant results and
          reversibility makes HA the usual starting point for first-time filler patients.
        </P>
        <H3>Biostimulators</H3>
        <P>
          Biostimulators such as Sculptra and Radiesse take the opposite approach. Instead of adding volume
          directly, they prompt your skin to build its own collagen over a series of weeks to months. The
          change arrives gradually and looks very natural, and because the volume is your own tissue rather
          than a gel, improvements can last two years or more. The trade-offs: results take patience, and
          biostimulators cannot be dissolved the way HA can.
        </P>
        <DataTable
          head={["", "Hyaluronic acid fillers", "Biostimulators"]}
          rows={[
            ["How they work", "Add volume directly with an HA gel", "Stimulate your own collagen production"],
            ["When you see results", "Immediately, settling over about two weeks", "Gradually, over weeks to months"],
            ["Typical longevity", "6–18 months by area and product", "Often 2 years or more"],
            ["Reversible?", "Yes, with hyaluronidase", "No — results develop and fade naturally"],
          ]}
        />
        <P>
          Many patients at Aesthetic Collective end up with a plan that uses both: HA where precision and
          immediacy matter, a biostimulator where gradual, long-haul support makes sense. If you are weighing
          fillers against wrinkle relaxers like Botox, those work on muscle movement rather than volume and
          run on a shorter three-to-four-month cycle — our{" "}
          <A href="/blog/what-is-botox">guide to what Botox is</A> covers that side of the menu.
        </P>

        <CtaBox
          headline="Not sure which filler fits your goals?"
          sub="Bring your questions to a complimentary consultation and leave with a clear, personalized plan."
          button="Schedule Your Consultation"
        />

        <H2>Why Fillers Fade — and How Maintenance Works</H2>
        <P>
          Filler does not disappear on a cliff. Your body breaks the product down a little at a time, so the
          area softens gradually over months. Most patients notice it first as a subtle loss of the crispness
          they saw at their two-week photos, not as a sudden change. That slow fade is actually what makes
          maintenance easy to plan.
        </P>
        <P>
          The practical rhythm looks like this: your injector notes what was placed and where, you come back
          for a quick assessment as the expected window approaches, and a smaller refresh keeps the result
          continuous instead of starting over from zero. Patients who maintain on schedule often find they
          need less product over time, partly because repeated treatment in an area supports your skin&rsquo;s
          own collagen. Results vary, but the pattern is common.
        </P>
        <P>
          A few habits can help your results hold: daily sunscreen, a consistent skincare routine, good
          hydration, and not smoking all protect the collagen and skin quality around the filler. You can
          browse the rest of our <A href="/services/injectables">injectable treatments in West Des Moines</A>{" "}
          to see how fillers pair with wrinkle relaxers and regenerative options in one plan.
        </P>

        <H2>Frequently Asked Questions</H2>
        <FaqList faqs={FAQS} />

        <H2>Plan Your Timeline With Us</H2>
        <P>
          The honest answer to &ldquo;how long do fillers last?&rdquo; is: it depends on the area, the
          product, and you — which is exactly why guessing from an article only gets you so far. A
          consultation takes fifteen minutes and replaces the guesswork with a plan built around your face.
        </P>
        <P>
          Aesthetic Collective serves West Des Moines and nearby communities like Clive from our Westown
          Parkway location. <A href="/book">Book a complimentary consultation</A> and we&rsquo;ll walk through
          your goals, recommend the right product for each area, and map out a maintenance schedule that fits
          your life — no pressure, no templates.
        </P>

        <CtaBox
          headline="Ready for a plan, not a guess?"
          sub="Consultations are complimentary, and every filler plan is built around your anatomy and goals."
          button="Book a Free Consultation"
        />
      </Article>

      <BookCTA />
    </>
  );
}
