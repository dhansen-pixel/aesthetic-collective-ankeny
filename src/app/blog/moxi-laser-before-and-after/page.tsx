// /blog/moxi-laser-before-and-after — full SEO article (weekly blog routine, 2026-10-26).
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

const SLUG = "moxi-laser-before-and-after";
const post = postBySlug(SLUG)!;

const TITLE = "Moxi Laser Before and After: Downtime, Results & Timeline";
const DESCRIPTION =
  "What Moxi laser looks like before, during, and after treatment: how to prep, downtime day by day, and when smoother, brighter skin typically shows up.";
// Publish date lives on the POSTS entry (site.ts) so the visible date, the
// blog index, and the schema datePublished all stay in sync.
const DATE_PUBLISHED = post.date;

export const metadata: Metadata = {
  // Brief supplies the exact title tag — absolute so the layout template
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
    q: "How much downtime does Moxi laser have?",
    a: "Very little compared with more aggressive resurfacing lasers. Most patients notice redness for a day or so and a sandpaper-like texture with tiny dark specks for roughly 3 to 5 days while the treated skin sheds. The majority of people return to normal activities the same day and wear mineral makeup within about 24 hours if their provider approves.",
  },
  {
    q: "When will I see Moxi laser results?",
    a: "Many patients notice brighter, more even-looking skin within 1 to 2 weeks of a session, once the micro-treated skin has flaked away. Collagen remodeling continues in the weeks that follow, and a series of treatments builds the most noticeable cumulative change. Results vary from person to person.",
  },
  {
    q: "Does Moxi laser hurt?",
    a: "Most people describe it as a warm, prickling sensation rather than pain. A topical numbing cream is applied before treatment, and a session over the full face usually takes about 15 to 30 minutes. Skin feels warm, similar to a mild sunburn, for a few hours afterward.",
  },
  {
    q: "Is Moxi safe for darker skin tones?",
    a: "Moxi is a non-ablative fractional laser with settings that can be adjusted for a wide range of skin tones, which is one reason it has become a popular resurfacing option. A consultation and skin assessment come first, so your provider can confirm it is appropriate for your skin and set realistic expectations.",
  },
  {
    q: "How many Moxi treatments will I need?",
    a: "Most treatment plans involve a series of two to four sessions spaced about four weeks apart, followed by occasional maintenance visits one or two times a year. The right number depends on your skin, your goals, and how your skin responds, which is mapped out at your consultation.",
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

export default function MoxiLaserBeforeAndAfterPage() {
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
            "Moxi is a gentle, non-ablative fractional laser that creates microscopic channels in the skin to trigger your body's natural repair response, including new collagen production.",
            "A full-face session takes about 15 to 30 minutes after numbing cream, and most people feel warmth and light prickling rather than pain.",
            "Expect mild redness the first day, then a few days of fine, sandpaper-like texture with tiny dark specks as the treated skin sheds. Most patients are back to normal activities the same day.",
            "Brighter, more even-looking skin typically appears within 1 to 2 weeks of a session, with continued improvement over a series of treatments. Results vary.",
            "Moxi is commonly used for early sun damage, uneven tone, dullness, and texture concerns, and it can be adjusted for most skin types.",
          ]}
        />

        <CtaBox
          headline="Curious Whether Moxi Fits Your Skin?"
          sub="A quick consultation covers your skin, your goals, and what a realistic Moxi plan looks like for you."
          button="Book Your Free Consultation"
        />

        <H2>What Moxi Laser Actually Does</H2>
        <P>
          Before the before-and-after makes sense, it helps to know what is happening under the surface. Moxi
          is a fractional laser, which means it treats a fraction of the skin at a time: thousands of
          microscopic columns of laser energy are delivered into the skin while the tissue around each column
          is left untouched. Those untouched areas act like a built-in repair crew, helping the treated spots
          heal quickly while the skin ramps up production of fresh collagen.
        </P>
        <P>
          Unlike ablative resurfacing lasers, Moxi is non-ablative: it heats the deeper layers of skin without
          removing the surface. That is the trade-off that defines the whole experience. You give up the
          dramatic single-session change of aggressive resurfacing, and in return you get a treatment with
          minimal downtime that can be repeated and tailored over time.
        </P>
        <P>
          At <A href="/services/laser-treatments/moxi-laser">Aesthetic Collective in West Des Moines</A>, Moxi
          is most often used for early sun damage, uneven pigment, dullness, and fine texture concerns. It is
          also a popular &ldquo;prejuvenation&rdquo; option for patients in their 20s and 30s who want to stay
          ahead of visible aging rather than correct it later.
        </P>

        <H2>Before Your Moxi Treatment</H2>
        <P>
          Good before-and-after outcomes start before the laser is ever turned on. Your appointment begins
          with a consultation and skin assessment: what you want to change, your skin type, your sun exposure,
          and anything in your routine or health history that affects laser treatment. Our team includes
          ICU-trained nurses, so the assessment is a genuinely clinical one rather than a quick formality.
        </P>
        <H3>How to Prep in the Weeks Before</H3>
        <Bullets
          items={[
            "Avoid tanning and significant sun exposure for about two weeks before treatment, and arrive without a sunburn. Treating recently tanned skin raises the risk of pigment changes.",
            "Pause retinoids, exfoliating acids, and other strong actives for several days beforehand, per your provider's instructions.",
            "Tell your provider about any history of cold sores; laser treatment around the mouth can trigger a flare, and a preventive plan may be recommended.",
            "Show up with clean skin if you can. Makeup, sunscreen, and skincare are removed before treatment anyway.",
          ]}
        />
        <P>
          None of this is complicated, but it matters. Most of the avoidable problems with any laser
          treatment, Moxi included, trace back to sun exposure too close to the appointment or skipped
          prep instructions rather than the laser itself.
        </P>

        <H2>During the Session: What Moxi Feels Like</H2>
        <P>
          After your skin is cleansed, a topical numbing cream goes on and sits for a short while. The
          treatment itself usually takes about 15 to 30 minutes for a full face, depending on the settings and
          the areas treated. Most patients describe the sensation as warm prickling, like tiny pins of heat
          moving across the skin. It is noticeable but very manageable, and the numbing cream does most of the
          heavy lifting.
        </P>
        <P>
          Immediately afterward, your skin will look flushed and feel warm, similar to a mild sunburn. That
          warmth typically settles down within a few hours. You walk out with aftercare instructions and, in
          most cases, you go right back to your day.
        </P>

        <H2>After Moxi: The Day-by-Day Timeline</H2>
        <P>
          This is the part most people actually mean when they search for Moxi laser before and after: what
          does the recovery really look like, day by day? Here is the typical pattern. Individual healing
          varies, so treat this as a guide rather than a guarantee.
        </P>
        <DataTable
          head={["Timeframe", "What's Happening", "What You May Notice"]}
          rows={[
            [
              "Day 0 (treatment day)",
              "The skin responds to thousands of microscopic treatment zones with warmth and mild swelling.",
              "Redness and a sunburn-like warmth for a few hours. Most patients resume normal, non-sweaty activities the same day.",
            ],
            [
              "Days 1–3",
              "Treated pigment rises toward the surface as the micro-channels begin to heal.",
              "Tiny dark specks, sometimes described as a light coffee-ground look, and a texture like fine sandpaper. Mineral makeup is often allowed after about 24 hours if your provider approves.",
            ],
            [
              "Days 3–5",
              "The micro-treated skin sheds, carrying old pigment with it.",
              "Light flaking and dryness. Moisturizer helps; picking or scrubbing does not. The sandpaper feel fades as the specks release on their own.",
            ],
            [
              "Weeks 1–2",
              "Fresh skin is fully at the surface and collagen remodeling is underway.",
              "Skin often looks brighter, smoother, and more even. This is when most patients first feel the treatment was worth it.",
            ],
            [
              "Weeks 4+",
              "Collagen production continues; the next session in a series can usually be scheduled.",
              "Gradual, cumulative improvement in tone and texture across the series. Results vary by skin and by plan.",
            ],
          ]}
        />
        <H3>Aftercare That Protects Your Result</H3>
        <Bullets
          items={[
            "Sunscreen is non-negotiable. Daily SPF protects healing skin and the pigment improvement you just invested in.",
            "Keep skincare gentle for about a week: a mild cleanser and a good moisturizer, with actives reintroduced on your provider's schedule.",
            "Skip heavy sweating, saunas, and hot yoga for a day or two while the skin is warm and freshly treated.",
            "Let the flaking happen on its own. Exfoliating the specks off early can irritate skin that is still healing.",
          ]}
        />

        <CtaBox
          headline="Want a Timeline Built Around Your Skin?"
          sub="Every Moxi plan starts with a consultation: your skin, your goals, and an honest take on what to expect."
          button="Schedule Your Consultation"
        />

        <H2>When Do Moxi Results Show Up?</H2>
        <P>
          The first visible change usually arrives with the shedding phase: once the specks release, the skin
          underneath tends to look brighter and more uniform. That initial payoff typically lands one to two
          weeks after a session. The deeper benefit, new collagen supporting smoother texture and softer fine
          lines, builds more slowly over the following weeks.
        </P>
        <P>
          One session can produce a noticeable refresh, but Moxi is designed to work as a series. Most plans
          involve two to four sessions spaced about a month apart, because each treatment builds on the last.
          Patients dealing with years of accumulated sun exposure generally need more sessions than someone
          in their 20s treating early dullness. This is also why late fall and winter are popular times for
          Moxi here in Iowa: sun exposure is easier to manage, and a series finished over the colder months
          can help skin look clearer by spring. Results vary, and a provider who has actually examined your
          skin will always beat an article at predicting your timeline.
        </P>

        <H2>How Moxi Compares to Other Laser Options</H2>
        <P>
          Moxi sits at the gentle end of the resurfacing spectrum, which is exactly why its downtime is so
          light. Patients who want more dramatic single-session correction of deeper lines or more significant
          sun damage are often better matched to{" "}
          <A href="/services/laser-treatments/halo-laser">Halo</A>, a hybrid fractional laser that treats more
          intensively and asks for more recovery time in return. Pigment-focused concerns like redness and
          brown spots are frequently treated with BBL, and the two are commonly paired with Moxi in a single
          plan.
        </P>
        <P>
          You do not need to arrive knowing which laser you want. A consultation across our{" "}
          <A href="/services/laser-treatments">laser treatments in West Des Moines</A> exists precisely to
          match the device, settings, and schedule to your skin rather than the other way around.
        </P>

        <H2>Frequently Asked Questions</H2>
        <FaqList faqs={FAQS} />

        <H2>See What Moxi Can Do for Your Skin</H2>
        <P>
          Reading about a laser only gets you so far. The useful version of &ldquo;before and after&rdquo; is
          your skin, assessed in person, with a plan built around what you actually want to change. Patients
          visit Aesthetic Collective from across the metro, from West Des Moines to Urbandale, for exactly
          that conversation.
        </P>
        <P>
          If you are still comparing providers, our guide to{" "}
          <A href="/blog/best-med-spa-west-des-moines">choosing a med spa in West Des Moines</A> covers the
          credentials and safety questions worth asking anywhere you go.{" "}
          <A href="/book">Book a free consultation</A> and we will walk through your skin, your goals, and an
          honest Moxi timeline before anything is scheduled.
        </P>

        <CtaBox
          headline="Your Skin, Mapped Out First"
          sub="No two skin types respond identically. Come in and we'll build a Moxi plan around yours."
          button="Book a Free Consultation"
        />
      </Article>

      <BookCTA />
    </>
  );
}
