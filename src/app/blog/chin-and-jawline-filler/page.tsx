// /blog/chin-and-jawline-filler — full SEO article (weekly blog routine, 2026-11-23).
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

const SLUG = "chin-and-jawline-filler";
const post = postBySlug(SLUG)!;

const TITLE = "Chin & Jawline Filler: Before and After, What to Expect";
const DESCRIPTION =
  "How chin filler and jawline filler define the lower face without surgery: what a first appointment involves, what results look like, and how long they last.";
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
    q: "How long does chin and jawline filler last?",
    a: "Hyaluronic acid filler in the chin and jawline commonly lasts 9 to 18 months, often toward the longer end because these areas move less than the lips. Firmer, structural fillers are typically used here, and they hold their shape well. Results vary with the product, the amount placed, and how quickly your body metabolizes filler, so your provider will give you a more specific estimate at your consultation.",
  },
  {
    q: "What does chin filler actually do?",
    a: "Chin filler adds structured volume to bring the chin forward, lengthen a short chin, or smooth a crease between the chin and lower lip. Because the chin anchors the whole lower face, a modest change there can help the jawline look more defined and bring the nose and lips into better proportion when viewed from the side.",
  },
  {
    q: "Does jawline filler make your face look wider?",
    a: "Not when it is placed well. Jawline filler is typically layered along the bone from the ear toward the chin to sharpen the border between the jaw and the neck. Placement that respects your anatomy defines the existing line rather than adding bulk. During a facial-balancing consultation, your injector maps where structure would help and where it would simply add width.",
  },
  {
    q: "Can chin or jawline filler migrate?",
    a: "Migration is uncommon in the chin and jawline. These treatments use firmer hyaluronic acid fillers placed deep, often directly on the bone, in areas that move far less than the lips. Experienced, conservative injection technique and appropriate product choice are the main safeguards, which is why provider selection matters more than product brand.",
  },
  {
    q: "How many syringes do chin and jawline filler take?",
    a: "It depends on your starting anatomy and goals. A subtle chin adjustment may need very little, while defining a full jawline usually takes more because the treatment area is long. Many patients build results across more than one visit. Your plan is personalized at consultation, and a conservative, build-slowly approach is always a reasonable choice.",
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

export default function ChinAndJawlineFillerPage() {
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
            "Chin filler and jawline filler are dermal filler treatments that add structured volume to the lower face: forward projection at the chin, definition along the jaw.",
            "Most treatments use firm hyaluronic acid fillers designed to mimic bone-like support, placed deep rather than near the surface.",
            "Results are visible immediately and settle into their final shape over about two weeks. In these low-movement areas, results commonly last 9 to 18 months, though results vary.",
            "There is no surgery and little downtime. Most patients return to normal activities the same day, with some temporary swelling or tenderness.",
            "Good outcomes come from facial balancing: assessing the chin, jaw, and surrounding features together instead of treating one spot in isolation.",
          ]}
        />

        <CtaBox
          headline="Curious What Filler Could Do for Your Profile?"
          sub="A free consultation maps your facial structure and gives you an honest plan, whether that includes filler or not."
          button="Book Your Free Consultation"
        />

        <H2>What Chin and Jawline Filler Actually Does</H2>
        <P>
          Most people discover these treatments from a side-profile photo they didn&rsquo;t like: a chin
          that sits further back than expected, or a jawline that blends into the neck instead of drawing a
          clean line. Both impressions usually come down to structure. The lower face relies on bone for its
          shape, and when the chin is naturally recessed or the jaw&rsquo;s edge is soft, no amount of
          skincare changes the underlying architecture.
        </P>
        <P>
          Dermal filler can help here because it restores or adds that structure directly. The{" "}
          <A href="/services/injectables/dermal-fillers">dermal fillers</A> used in the chin and jawline are
          firmer than the ones used in lips or under the eyes. They are made of hyaluronic acid, a substance
          your body produces naturally, cross-linked into a gel that is stiff enough to create projection and
          hold a contour. Placed deep, often directly on the bone, this kind of filler behaves less like a
          soft cushion and more like added framework.
        </P>
        <P>
          The result is a non-surgical way to bring a chin forward, lengthen a short lower face, sharpen the
          angle of the jaw, or smooth the transition between jawline and neck. It will not replace what a
          surgical implant or a facelift can do for significant structural changes or notable skin laxity,
          and an honest provider will tell you when you are in that territory. For the right candidate,
          though, the change from a single appointment can be meaningful.
        </P>

        <H2>Chin vs. Jawline: Two Areas, One Lower Face</H2>
        <P>
          Although they are often treated together, the chin and the jawline do different jobs for your
          profile. At Aesthetic Collective, both are approached through facial balancing, meaning your
          injector assesses how each feature relates to the others before recommending placement anywhere.
        </P>
        <DataTable
          head={["Area", "What Filler Addresses", "What Changes"]}
          rows={[
            [
              "Chin",
              "Recessed or short chin, a crease below the lower lip, early loss of forward projection with age.",
              "The profile gains balance from the side; the nose and lips often look better proportioned without being touched.",
            ],
            [
              "Jawline",
              "A soft or undefined jaw border, early jowls, loss of the angle near the ear.",
              "A cleaner line from ear to chin and clearer separation between the face and the neck.",
            ],
            [
              "Both together",
              "A lower face that reads as round or undefined from every angle.",
              "A connected, continuous contour, since the chin anchors where the jawline ends.",
            ],
          ]}
        />
        <P>
          This is why a consultation often reframes the request. Someone asking for jawline filler may
          actually need chin support first, because a recessed chin shortens the line the jaw can follow.
          Treating the anchor point before the line is a classic facial-balancing decision, and it is the
          kind of judgment that separates an anatomy-led plan from a template.
        </P>

        <H2>Before and After: What Results Really Look Like</H2>
        <P>
          Chin and jawline filler results are immediate, which makes this one of the few treatments where
          you watch the change happen in the mirror. What you see on day one is not quite the final result,
          though. Here is the realistic timeline:
        </P>
        <Bullets
          items={[
            "Right after: the new projection or definition is visible immediately, alongside some swelling. Injection points may be slightly red.",
            "Days 1 to 3: swelling peaks and can make the area feel firm or look slightly overdone. This is normal and temporary.",
            "Week 2: the filler has integrated and softened into its settled shape. This is the honest 'after' photo moment.",
            "Months 9 to 18: the filler gradually metabolizes. Because the chin and jaw move less than the lips, duration here tends toward the longer end, though results vary from person to person.",
          ]}
        />
        <P>
          The best before-and-after outcomes in this area are the ones people struggle to pinpoint. A
          well-treated chin or jawline does not announce itself; friends tend to notice that a profile looks
          rested or more balanced without identifying why. We&rsquo;ve covered how long different fillers
          hold up by area in our guide to{" "}
          <A href="/blog/how-long-do-fillers-last">how long fillers last</A> if you want the full duration
          breakdown.
        </P>

        <H2>Your First Appointment in West Des Moines</H2>
        <P>
          First-time filler patients at Aesthetic Collective in West Des Moines start with a conversation
          and a structured facial assessment, not a syringe. Your injector looks at your chin and jaw from
          the front and in profile, checks how your bite and natural bone structure contribute to what you
          are seeing, and asks what bothers you in photos. From there you get a plan: which areas to treat,
          in what order, with roughly how much product, and what can wait.
        </P>
        <P>
          Our injectors are ICU-trained nurses, and that background shows up in the details: a thorough
          health history, sterile technique, conservative dosing decisions, and a clear plan for follow-up.
          The treatment itself usually takes 20 to 30 minutes. Filler for these areas typically contains
          lidocaine, and numbing cream is available, so most patients describe pressure more than pain.
          Patients come to us from Urbandale and across the metro, and many schedule a two-week check so the
          settled result can be reviewed before deciding on any additional placement.
        </P>
        <P>
          Afterward, expect possible swelling, tenderness, or a small bruise for a few days. Aftercare is
          simple: skip strenuous exercise for about a day, avoid pressing or sleeping directly on the area
          for the first nights, and hold off on dental work for a couple of weeks. You can browse the full{" "}
          <A href="/services/injectables">injectables menu</A> to see how chin and jawline filler fits
          alongside wrinkle relaxers and other treatments.
        </P>

        <CtaBox
          headline="See Your Profile's Options"
          sub="Bring the photo that bothers you. A consultation turns it into a concrete, conservative plan."
          button="Schedule a Consultation"
        />

        <H2>Who Is (and Isn&rsquo;t) a Good Candidate</H2>
        <P>
          Good candidates have a chin or jawline concern that comes from structure: a naturally recessed
          chin, a soft jaw border, or early age-related changes in the lower face. Filler may improve
          definition convincingly in those cases. It is less suited to significant skin laxity, where
          tightening treatments or surgery address the actual problem, and heavier lower faces sometimes
          benefit from other approaches entirely. Filler is also one of the few treatments with an undo
          switch: hyaluronic acid can be dissolved if needed, which lowers the stakes of trying a
          conservative first treatment.
        </P>

        <H2>Frequently Asked Questions</H2>
        <FaqList faqs={FAQS} />

        <H2>The Bottom Line</H2>
        <P>
          Chin filler and jawline filler are structural treatments: they add support where bone is the
          limiting factor, which no cream or facial can do. Done conservatively, with placement based on
          your anatomy, they can help define the lower face in a way that reads as natural rather than
          worked on. Results appear immediately, settle within two weeks, and typically hold for a year or
          more, though results vary.
        </P>
        <P>
          If your side profile has been bothering you, the useful next step is a professional read on
          whether structure is actually the issue. <A href="/book">Book a free consultation</A> at Aesthetic
          Collective in West Des Moines and get a facial-balancing assessment from an ICU-trained injector
          before you decide anything.
        </P>
      </Article>

      <BookCTA />
    </>
  );
}
