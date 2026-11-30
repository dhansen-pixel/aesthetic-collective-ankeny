// site.ts — Aesthetic Collective ANKENY content + SEO data layer.
// Forked from the West Des Moines site (same design + templates). Single source
// of truth for NAP, services, categories and providers. Launch-only values
// (phone, hours, booking…) live in ./site-config.ts as TODOs.
//
// Service + category copy is the West Des Moines copy verbatim, with only the
// city name swapped ("West Des Moines" → "Ankeny"). The "Laser & Skin
// Resurfacing" category and its treatments are intentionally excluded —
// Ankeny offers Injectables, Facials & Skin Treatments, and Functional
// Medicine & Wellness only.

import { PROVIDER, TEAM_PHOTO, TEAM_PHOTO_PLACEHOLDER, TREATMENT, INTERIOR } from "./cloudinary";
import { LAUNCH, todo } from "./site-config";

export const SITE_URL = "https://www.ac-ankeny.com";

const ADDRESS_QUERY = encodeURIComponent("1345 SW Park Square Dr, Suite 102, Ankeny, IA 50023");

export const NAP = {
  name: "Aesthetic Collective",
  /** Location-qualified name for headings/meta ("Aesthetic Collective Ankeny"). */
  locationName: "Aesthetic Collective Ankeny",
  phone: LAUNCH.phone ?? todo("Ankeny phone"),
  /** Digits for tel: links — empty until LAUNCH.phone is set. */
  phoneRaw: (LAUNCH.phone ?? "").replace(/\D/g, ""),
  email: LAUNCH.email ?? todo("Ankeny email"),
  street: "1345 SW Park Square Dr, Suite 102",
  city: "Ankeny",
  state: "IA",
  zip: "50023",
  hours: LAUNCH.hours ?? [todo("Ankeny hours")],
  booking: LAUNCH.bookingUrl,
  /** Google Maps search link for the address (no place ID exists yet). */
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`,
  /** Keyless Google Maps embed for the address. */
  mapEmbed: `https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`,
  instagram: LAUNCH.instagram,
  /** The brand's shared Facebook page (also used by the other locations). */
  facebook: "https://www.facebook.com/aestheticcollectives",
  domain: SITE_URL,
} as const;

/** tel: href for the Ankeny phone, or a visible TODO anchor until it exists. */
export const telHref = () => (NAP.phoneRaw ? `tel:${NAP.phoneRaw}` : "#todo-phone");

export type Category = {
  slug: string;
  name: string;
  icon: string;
  blurb: string;
  img: string; // Cloudinary public_id
  // ---- Optional, brief-sourced deep content (Phase 2). Rendered by the
  // [category] template only when present. ----
  metaTitle?: string;
  metaDescription?: string;
  /** H1 override (brief), else `${name} in Ankeny`. */
  h1?: string;
  /** Hero subhead under the H1. */
  subhead?: string;
  /** "<Category> Treatments at Aesthetic Collective" intro heading + body. */
  introTitle?: string;
  intro?: string[];
  /** "Why Choose …" heading + body. */
  whyChooseTitle?: string;
  whyChoose?: string[];
  /** Category-level FAQs (visible + FAQPage schema). */
  faqs?: FAQ[];
  /** Bottom booking-CTA copy ("Considering X in Ankeny, IA?" + body). */
  ctaHeading?: string;
  ctaSub?: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "injectables",
    name: "Injectables",
    icon: "syringe",
    blurb:
      "Botox, dermal fillers, PRF, and hair restoration. Smooth lines, restore volume, and refresh your look with precision injectables in Ankeny.",
    img: PROVIDER.injecting5,
    metaTitle: "Injectables in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Explore Botox, dermal fillers, lip filler, hair restoration, and rejuvenation therapies in Ankeny. Book your complimentary consultation today.",
    h1: "Injectables in Ankeny",
    subhead:
      "Wrinkle relaxers, dermal fillers, and regenerative aesthetic treatments performed by experienced providers for natural-looking, balanced results.",
    introTitle: "Injectable Treatments at Aesthetic Collective",
    intro: [
      "At Aesthetic Collective, we offer a full range of injectable treatments designed to help you look refreshed, confident, and naturally rejuvenated. Whether you're interested in smoothing wrinkles, restoring facial volume, enhancing your lips, or supporting healthier hair growth, our experienced providers create personalized treatment plans tailored to your goals.",
      "Every treatment begins with a comprehensive consultation where we evaluate your concerns, discuss your desired results, and recommend the most appropriate options based on your unique anatomy and lifestyle.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Injectables in Ankeny?",
    whyChoose: [
      "Our ICU-trained nurses and nurse practitioners focus on natural-looking outcomes that enhance your features without creating an overdone appearance. Every treatment plan is customized to your goals, ensuring results that feel balanced, refreshed, and uniquely yours.",
    ],
    faqs: [
      {
        q: "How much is Botox in Ankeny?",
        a: "Pricing depends on the treatment area and the number of units needed. During your consultation, we'll provide personalized recommendations and transparent pricing.",
      },
      {
        q: "Does Botox hurt?",
        a: "Most patients experience only minimal discomfort during treatment. Injections are quick and require little to no downtime.",
      },
      {
        q: "When will I see results from Botox?",
        a: "Most patients begin noticing results within 3 to 7 days, with full results visible after approximately two weeks.",
      },
      {
        q: "How much do fillers cost in Ankeny?",
        a: "Filler pricing depends on the treatment area and the amount of product required. Your provider will review costs during your consultation.",
      },
      {
        q: "What's the difference between fillers and Botox?",
        a: "Botox relaxes muscles that cause dynamic wrinkles, while dermal fillers restore volume and enhance facial contours.",
      },
    ],
    ctaHeading: "Considering Injectables in Ankeny, IA?",
    ctaSub:
      "Whether you're new to injectables or looking to maintain your results, our team can help you create a personalized treatment plan designed around your goals.",
  },
  {
    slug: "skincare",
    name: "Facials & Skin Treatments",
    icon: "flower",
    blurb:
      "Custom facials and skin care. Relaxing, results-driven treatments tailored to your skin type and concerns.",
    img: TREATMENT.dermaplaning,
    metaTitle: "Facials & Skin Treatments in Ankeny, IA",
    metaDescription:
      "Explore facials, medical microneedling, dermaplaning, and advanced skin treatments in Ankeny. Book your complimentary consultation today.",
    h1: "Facials & Skin Treatments in Ankeny",
    subhead:
      "Customized facial and skincare treatments designed to improve skin health, enhance radiance, and address concerns such as acne, dryness, texture, dullness, and visible signs of aging.",
    introTitle: "Skin Treatments at Aesthetic Collective",
    intro: [
      "Healthy skin starts with a personalized approach. At Aesthetic Collective, we offer professional facial treatments and advanced skincare services tailored to your skin type, concerns, and goals. Whether you're looking to maintain healthy skin, improve texture, boost hydration, or support collagen production, our team can create a treatment plan designed specifically for you.",
      "Our treatments combine medical-grade skincare, advanced technology, and customized recommendations to help you achieve long-term skin health and confidence.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Skin Treatments in Ankeny?",
    whyChoose: [
      "Every patient's skin is different. That's why we take a customized approach to skincare, recommending treatments based on your skin condition, lifestyle, and goals. Our experienced providers focus on achieving healthy, natural-looking results while helping patients build long-term skincare strategies that support lasting improvements.",
    ],
    faqs: [
      {
        q: "How often should I get a facial?",
        a: "Most patients benefit from a facial every 4 to 6 weeks, which aligns with the skin's natural renewal cycle and helps maintain healthy skin.",
      },
      {
        q: "Is there downtime after a DiamondGlow Facial?",
        a: "DiamondGlow typically requires little to no downtime, making it a popular treatment for patients seeking immediate skin refreshment.",
      },
      {
        q: "Microneedling vs. BBL: What's the difference?",
        a: "Microneedling primarily improves texture and stimulates collagen production, while BBL focuses on pigmentation, redness, and overall skin tone.",
      },
      {
        q: "What is Medical Microneedling?",
        a: "Medical Microneedling combines traditional collagen induction therapy with advanced regenerative ingredients such as VAMP and PDRN to support enhanced skin rejuvenation.",
      },
      {
        q: "Does dermaplaning cause facial hair to grow back thicker?",
        a: "No. Dermaplaning does not change the thickness, color, or growth rate of facial hair.",
      },
      {
        q: "Which skin treatment is right for me?",
        a: "The best treatment depends on your skin type, concerns, and goals. During your consultation, we'll recommend a personalized treatment plan based on your needs.",
      },
    ],
    ctaHeading: "Considering Facials & Skin Treatments?",
    ctaSub:
      "Whether you're looking to improve hydration, reduce acne scars, enhance skin texture, or maintain a healthy glow, our team can help you find the right treatment plan.",
  },
  {
    slug: "functional-medicine",
    name: "Functional Medicine & Wellness",
    icon: "heart-pulse",
    blurb:
      "Hormone therapy and medical weight loss. Whole-body wellness designed around your goals, not just your skin.",
    img: INTERIOR.room1,
    metaTitle: "Functional Medicine & Wellness in Ankeny, IA",
    metaDescription:
      "Explore hormone therapy and medical weight loss services in Ankeny. Personalized wellness solutions designed around your goals.",
    h1: "Functional Medicine & Wellness in Ankeny",
    subhead:
      "Personalized wellness solutions designed to help you improve energy, support metabolic health, optimize hormones, and achieve long-term health goals.",
    introTitle: "Functional Medicine & Wellness Services at Aesthetic Collective",
    intro: [
      "Feeling your best starts with understanding what's happening beneath the surface. At Aesthetic Collective, our functional medicine and wellness services focus on identifying underlying factors that may be affecting your energy, metabolism, hormone balance, and overall well-being.",
      "Whether you're struggling with fatigue, weight management challenges, hormonal changes, or simply looking to improve your health, our providers create individualized treatment plans based on your unique needs and goals.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Functional Medicine & Wellness in Ankeny?",
    whyChoose: [
      "We believe wellness is not one-size-fits-all. Our providers take a personalized approach to care by evaluating your health history, goals, symptoms, and lifestyle to develop treatment plans designed around your individual needs.",
      "Our focus is on helping patients feel better, improve overall wellness, and build sustainable habits that support long-term health.",
    ],
    faqs: [
      {
        q: "What is functional medicine?",
        a: "Functional medicine focuses on identifying and addressing underlying factors that may contribute to health concerns rather than simply managing symptoms.",
      },
      {
        q: "Who is a good candidate for hormone therapy?",
        a: "Individuals experiencing symptoms that may be associated with hormonal changes or imbalances may benefit from a consultation to determine whether hormone therapy is appropriate.",
      },
      {
        q: "What does a medical weight loss program include?",
        a: "Medical weight loss programs typically include a personalized evaluation, treatment recommendations, progress monitoring, and ongoing support based on your goals.",
      },
      {
        q: "How long does it take to see results?",
        a: "Results vary depending on the treatment plan, health history, and individual goals. Your provider will discuss realistic expectations during your consultation.",
      },
      {
        q: "Are treatment plans personalized?",
        a: "Yes. Every wellness plan is customized based on your symptoms, health history, lifestyle, and goals.",
      },
    ],
    ctaHeading: "Considering Functional Medicine & Wellness Services?",
    ctaSub:
      "Whether you're looking to improve energy, support hormone balance, or achieve sustainable weight loss, our team can help you build a personalized wellness plan designed around your goals.",
  },
];

export type FAQ = { q: string; a: string };

/** A named sub-item with a short description (sub-treatments, treatment areas). */
export type NamedItem = { name: string; desc: string };

export type Service = {
  slug: string;
  cat: string;
  name: string;
  kw: string;
  img: string; // Cloudinary public_id
  tagline: string;
  overview: string;
  benefits: string[];
  expect: string[];
  faqs: FAQ[];
  related: string[];
  // ---- Optional, brief-sourced deep content (Phase 2). Rendered by the
  // [category]/[service] template only when present; pages without these fall
  // back to the original overview/benefits/expect/faqs layout. ----
  /** Per-page SEO meta from the brief (overrides the generic generateMetadata). */
  metaTitle?: string;
  metaDescription?: string;
  /** H3 subhead under the H1 (brief's hero subhead). */
  subhead?: string;
  /** "What Is …" section heading + body paragraphs (brief copy). */
  whatIsTitle?: string;
  whatIs?: string[];
  /** "Treatments We Offer" sub-treatment list. */
  subTreatmentsTitle?: string;
  subTreatments?: NamedItem[];
  /** "Treatment Areas" — either a list of named areas or intro paragraphs. */
  treatmentAreasTitle?: string;
  treatmentAreas?: NamedItem[];
  treatmentAreasIntro?: string[];
  /** Optional override for the benefits section heading. */
  benefitsTitle?: string;
  /** "Why Choose Aesthetic Collective …" paragraph(s). */
  whyChooseTitle?: string;
  whyChoose?: string[];
  /** "Pricing" paragraph(s) — non-numeric per the price-free decision. */
  pricing?: string[];
  // ---- Per-surface card blurbs + bottom CTA (Copy-WDM QA doc). Cards fall back
  // to `tagline` when these are absent. ----
  /** Card blurb on the /services hub grid. */
  hubBlurb?: string;
  /** Card blurb on this service's category page grid. */
  catBlurb?: string;
  /** Bottom booking-CTA heading ("Book Your X … in Ankeny") + body. */
  ctaHeading?: string;
  ctaSub?: string;
};

export const SERVICES: Service[] = [
  {
    // TODO: Ankeny pricing. The WDM "$12 per unit" line was removed (it is the
    // West Des Moines price); add Ankeny's once confirmed, if you want it shown.
    slug: "botox-dysport-xeomin",
    cat: "injectables",
    name: "Botox, Dysport & Xeomin",
    kw: "botox west des moines",
    // A real Botox forehead treatment photo — the previous slot (injecting5)
    // is a lip-filler prep shot, which contradicted the hero's Botox alt text.
    img: PROVIDER.botoxForehead,
    tagline: "Smooth fine lines and prevent new ones — subtly, never frozen.",
    overview:
      "Neuromodulators like Botox, Dysport, Xeomin and Daxxify relax the muscles that create dynamic wrinkles — forehead lines, frown ('11') lines, and crow's feet. At our Ankeny med spa, every treatment is performed by ICU-trained nurses and nurse practitioners who dose conservatively for a refreshed, natural look that still moves like you.",
    benefits: [
      "Softens forehead lines, frown lines, and crow's feet",
      "Helps prevent new wrinkles from forming",
      "Natural-looking results that maintain facial expression",
      "Quick treatment with minimal discomfort",
      "No downtime or recovery period",
      "Results can last 3 to 4 months",
      "Personalized treatment plans based on your goals",
    ],
    expect: [
      "Complimentary Consultation: meet with an experienced injector to discuss your concerns, treatment areas, and desired results.",
      "Personalized Treatment: your provider carefully administers Botox, Dysport, Xeomin, or Daxxify using precise injection techniques. Most patients describe the treatment as a quick pinch.",
      "Visible Results: initial improvements typically appear within 3 to 7 days, with full results developing around two weeks after treatment.",
      "Ongoing Maintenance: results generally last 3 to 4 months. We'll help create a maintenance schedule that keeps your results looking consistent year-round.",
    ],
    faqs: [
      {
        q: "How much is Botox in Ankeny?",
        a: "The total cost of Botox, Dysport, Xeomin, and Daxxify depends on the treatment areas and the number of units needed to achieve your desired results. During your complimentary consultation, we'll provide a personalized treatment plan and transparent pricing.",
      },
      {
        q: "Does Botox hurt?",
        a: "Most patients find Botox injections very tolerable. The needles used are extremely small, and treatments are completed quickly. Many patients compare the sensation to a brief pinch.",
      },
      {
        q: "When will I see results?",
        a: "Most patients begin noticing results within 3 to 7 days, with full effects visible around two weeks after treatment. Timing can vary slightly depending on the product used and individual response.",
      },
      {
        q: "How long do Botox results last?",
        a: "Botox, Dysport, and Xeomin results typically last 3 to 4 months. Daxxify may last longer for some patients. Regular maintenance treatments can help preserve your results.",
      },
      {
        q: "What's the difference between Botox, Dysport, Xeomin, and Daxxify?",
        a: "All four are neuromodulator injectables that reduce dynamic wrinkles. The best option depends on your treatment goals, muscle activity, and personal preferences. Your provider will recommend the most appropriate treatment during your consultation.",
      },
    ],
    related: ["dermal-fillers", "lip-filler", "custom-facials"],
    metaTitle: "Botox, Dysport, Xeomin & Daxxify in Ankeny, IA",
    metaDescription:
      "Smooth wrinkles with Botox, Dysport, Xeomin, and Daxxify in Ankeny. Book your complimentary consultation today.",
    subhead:
      "Reduce fine lines, soften wrinkles, and maintain a refreshed appearance with personalized neuromodulator treatments designed to deliver natural-looking results.",
    whatIsTitle: "What Are Botox, Dysport & Xeomin?",
    whatIs: [
      "Botox®, Dysport®, Xeomin®, and Daxxify® are FDA-approved neuromodulators that temporarily relax facial muscles responsible for dynamic wrinkles. These treatments are commonly used to soften forehead lines, frown lines, and crow's feet while helping prevent deeper wrinkles from forming over time.",
      "At Aesthetic Collective, every treatment is customized to your facial anatomy and goals, creating results that look refreshed, never frozen.",
    ],
    subTreatmentsTitle: "Neuromodulator Treatments We Offer",
    subTreatments: [
      { name: "Botox", desc: "One of the most popular wrinkle relaxers, Botox helps reduce dynamic facial lines while maintaining natural expression." },
      { name: "Dysport", desc: "Dysport offers similar benefits and may provide quicker onset for some patients depending on the treatment area." },
      { name: "Xeomin", desc: "Xeomin is a purified neuromodulator option designed to smooth wrinkles and support natural-looking results." },
      { name: "Daxxify", desc: "Daxxify is a newer neuromodulator that may provide longer-lasting results for some patients." },
    ],
    treatmentAreasTitle: "Treatment Areas",
    treatmentAreas: [
      { name: "Forehead Lines", desc: "Smooth horizontal forehead wrinkles caused by repetitive facial expressions." },
      { name: "Frown Lines (11s)", desc: "Reduce vertical lines between the eyebrows that can create a tired or stressed appearance." },
      { name: "Crow's Feet", desc: "Soften fine lines around the outer corners of the eyes." },
      { name: "Bunny Lines & Facial Balancing", desc: "Address wrinkles around the nose and improve overall facial harmony with strategic treatment placement." },
      { name: "Lip Flip", desc: "Enhance the appearance of the upper lip with a subtle, non-surgical treatment." },
    ],
    benefitsTitle: "Benefits of Neuromodulators",
    whyChooseTitle: "Why Choose Aesthetic Collective for Botox, Dysport & Xeomin in Ankeny?",
    whyChoose: [
      "Our ICU-trained nurses and nurse practitioners use a conservative, precision-focused approach to wrinkle relaxers. Every treatment is tailored to your facial anatomy, muscle movement, and aesthetic goals, creating smoother, refreshed results that look natural and never frozen.",
    ],
    pricing: [
      "Botox, Dysport, and Xeomin treatments are priced by the number of units needed to achieve your desired result — during your complimentary consultation, we'll assess your concerns, recommend the appropriate product and dosing, and give you an exact, transparent quote before treatment begins.",
    ],
    hubBlurb:
      "Smooth fine lines and soften expression lines with conservative, natural-looking dosing. Every treatment plan is built around your face, not a fixed unit count.",
    catBlurb:
      "Neuromodulator treatments help soften forehead lines, frown lines, and crow's feet while preventing new wrinkles from forming.",
    ctaHeading: "Book Your Botox Consultation in Ankeny",
    ctaSub:
      "Ready to smooth wrinkles and maintain a refreshed appearance? Schedule your complimentary consultation today and receive a customized treatment plan designed around your goals.",
  },
  {
    slug: "dermal-fillers",
    cat: "injectables",
    name: "Dermal Fillers & Biostimulators",
    kw: "dermal fillers west des moines",
    img: PROVIDER.syringePrep,
    tagline: "Restore volume and contour with expertly placed filler.",
    overview:
      "Dermal fillers and biostimulators (Juvederm, Restylane, Radiesse, Sculptra) restore lost volume, smooth deeper folds, and refine facial contours — cheeks, jawline, under-eyes and lips. Our injectors take a facial-balancing approach: enhancing your features in proportion rather than over-filling.",
    benefits: [
      "Restore volume in the cheeks, temples, and jawline",
      "Smooth nasolabial folds and marionette lines",
      "Enhance facial contours and definition",
      "Improve facial symmetry and balance",
      "Stimulate natural collagen production with biostimulators",
      "Immediate, natural-looking improvement",
      "Long-lasting results with minimal downtime",
    ],
    expect: [
      "Personalized Consultation: your injector will evaluate your facial anatomy, discuss your goals, and recommend the most appropriate filler or biostimulator treatment.",
      "Treatment Planning: we carefully map facial proportions and treatment areas to create balanced, natural-looking results that complement your features.",
      "Comfortable Injections: advanced techniques, including topical numbing and cannula placement when appropriate, help maximize comfort and minimize bruising.",
      "Enjoy Your Results: volume restoration is visible immediately after treatment. Mild swelling may occur but typically subsides within several days. Depending on the product used, results can last 9 to 18 months or longer.",
    ],
    faqs: [
      {
        q: "How much do dermal fillers cost in Ankeny?",
        a: "Dermal filler treatments are typically priced per syringe, while biostimulators such as Sculptra and Radiesse may be priced per vial. The total cost depends on the treatment areas and the amount of product needed. You'll receive a personalized treatment plan and transparent pricing during your complimentary consultation.",
      },
      {
        q: "What's the difference between fillers and Botox?",
        a: "Botox and other neuromodulators relax facial muscles that cause dynamic wrinkles, such as forehead lines and crow's feet. Dermal fillers restore lost volume, enhance facial contours, and smooth deeper folds. Many patients combine both treatments for comprehensive facial rejuvenation.",
      },
      {
        q: "How long do dermal fillers last?",
        a: "Most dermal fillers last between 9 and 18 months, depending on the product used, treatment area, and individual metabolism. Biostimulators often provide longer-lasting improvements by stimulating your body's natural collagen production.",
      },
      {
        q: "Will my results look natural?",
        a: "Yes. Our approach prioritizes facial balance and natural enhancement. We focus on restoring volume and improving contours while preserving your unique appearance and facial expressions.",
      },
      {
        q: "What areas can dermal fillers treat?",
        a: "Dermal fillers can be used to enhance the cheeks, jawline, chin, lips, under-eye area, temples, and smile lines. During your consultation, we'll recommend the best treatment plan based on your goals.",
      },
    ],
    related: ["lip-filler", "botox-dysport-xeomin", "rejuvenation-therapies"],
    metaTitle: "Dermal Fillers & Biostimulators in Ankeny, IA",
    metaDescription:
      "Restore volume and enhance facial contours with dermal fillers and biostimulators in Ankeny. Book your complimentary consultation today.",
    subhead:
      "Restore volume, enhance facial contours, and achieve natural-looking rejuvenation with personalized filler treatments designed around your unique features.",
    whatIsTitle: "What Are Dermal Fillers & Biostimulators?",
    whatIs: [
      "Dermal fillers and biostimulators are injectable treatments used to restore lost facial volume, smooth deeper wrinkles, and enhance facial contours. Popular options such as Juvederm®, Restylane®, Radiesse®, and Sculptra® can address concerns like hollow cheeks, under-eye volume loss, nasolabial folds, marionette lines, and jawline definition.",
      "At Aesthetic Collective, our experienced injectors take a facial balancing approach that focuses on harmony and proportion. Every treatment plan is customized to enhance your natural features while maintaining results that look refreshed, not overfilled.",
    ],
    subTreatmentsTitle: "Dermal Filler Treatments We Offer",
    subTreatments: [
      { name: "Lip Fillers", desc: "Enhance lip shape, definition, hydration, and volume while maintaining a natural appearance." },
      { name: "Cheek & Midface Fillers", desc: "Restore age-related volume loss and create youthful facial contours." },
      { name: "Jawline & Chin Fillers", desc: "Improve facial balance and definition with strategic contouring." },
      { name: "Nasolabial Fold & Marionette Line Fillers", desc: "Soften deeper lines and folds around the mouth for a refreshed appearance." },
      { name: "Under-Eye (Tear Trough) Fillers", desc: "Reduce the appearance of hollows and tired-looking eyes." },
      { name: "Biostimulators (Sculptra, Radiesse)", desc: "Support natural collagen production for gradual, long-lasting rejuvenation." },
    ],
    treatmentAreasTitle: "Treatment Areas",
    treatmentAreasIntro: [
      "Dermal fillers can be used to treat the lips, cheeks, jawline, chin, under-eye area, smile lines, marionette lines, and temples. Every treatment plan is customized to your facial structure and desired outcome.",
    ],
    benefitsTitle: "Benefits of Dermal Fillers",
    whyChooseTitle: "Why Choose Aesthetic Collective for Dermal Fillers in Ankeny?",
    whyChoose: [
      "Our ICU-trained nurses and nurse practitioners take a facial-balancing approach that prioritizes natural-looking enhancement over overfilled results. Every treatment is customized to help you look refreshed, confident, and like yourself.",
    ],
    pricing: [
      "Dermal filler treatments are customized based on the treatment area and amount of product needed. During your complimentary consultation, we'll provide a personalized treatment plan and transparent pricing.",
    ],
    hubBlurb:
      "Restore volume, sharpen contour, and balance proportion with expertly placed filler. Results that enhance your features rather than change them.",
    catBlurb:
      "Restore lost volume, enhance facial contours, and improve facial balance with customized filler treatments.",
    ctaHeading: "Book Your Dermal Filler Consultation in Ankeny",
    ctaSub:
      "Whether you're looking to restore volume, enhance facial contours, or improve signs of aging, our experienced injectors can create a personalized treatment plan tailored to your goals.",
  },
  {
    slug: "lip-filler",
    cat: "injectables",
    name: "Lip Filler",
    kw: "lip filler des moines",
    img: PROVIDER.injecting3,
    tagline: "Soft, hydrated, naturally enhanced lips.",
    overview:
      "Our lip filler in Ankeny is all about balance: subtle hydration and definition that suits your face. Using hyaluronic-acid fillers, our injectors enhance shape and symmetry while keeping lips soft and natural in motion.",
    benefits: [
      "Adds natural-looking volume and fullness",
      "Enhances lip shape and definition",
      "Improves lip symmetry and balance",
      "Hydrates lips for a smoother appearance",
      "Customizable treatment based on your goals",
      "Soft, natural feel with hyaluronic acid fillers",
      "Reversible treatment option when using HA fillers",
    ],
    expect: [
      "Personalized Consultation: we'll discuss your desired lip shape, volume goals, and overall facial balance to create a treatment plan designed specifically for you.",
      "Comfortable Treatment: a topical numbing agent is applied before treatment to maximize comfort. Your injector will then carefully place filler to achieve balanced, natural-looking results.",
      "Initial Healing: mild swelling, tenderness, and bruising are common during the first few days after treatment. Most swelling improves significantly within 48 to 72 hours.",
      "Enjoy Your Results: results are visible immediately, with final results appearing once swelling resolves. Most lip fillers last approximately 9 to 12 months.",
    ],
    faqs: [
      {
        q: "Will lip filler look natural?",
        a: "Yes. Our philosophy is to enhance, not overwhelm. We focus on subtle improvements that complement your facial features while maintaining natural proportions and movement.",
      },
      {
        q: "How long does lip filler last?",
        a: "Most hyaluronic acid lip fillers last between 9 and 12 months, though longevity can vary depending on the product used and individual metabolism.",
      },
      {
        q: "Does lip filler hurt?",
        a: "Most patients find treatment very manageable. We use topical numbing before treatment, and many filler products contain lidocaine to improve comfort throughout the procedure.",
      },
      {
        q: "How much lip filler do I need?",
        a: "The amount of filler needed depends on your starting point and desired outcome. Many first-time patients begin with a conservative amount and build gradually over time if desired.",
      },
      {
        q: "Is lip filler reversible?",
        a: "Yes. Hyaluronic acid fillers can be dissolved with hyaluronidase if adjustments are needed or if you decide you'd like to reverse your results.",
      },
    ],
    related: ["dermal-fillers", "botox-dysport-xeomin", "custom-facials"],
    metaTitle: "Lip Filler in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Enhance lip shape, symmetry, and volume with lip filler in Ankeny. Book your complimentary consultation today.",
    subhead:
      "Enhance lip shape, definition, and volume with customized lip filler treatments designed to create balanced, natural-looking results.",
    whatIsTitle: "What is Lip Filler?",
    whatIs: [
      "Lip filler is a non-surgical cosmetic treatment that uses hyaluronic acid (HA) fillers to enhance lip volume, improve symmetry, define the lip border, and create a smoother, more hydrated appearance.",
      "At Aesthetic Collective, our approach to lip filler focuses on balance and facial harmony. Whether you're looking for subtle hydration, improved definition, or fuller lips, our experienced injectors create results that complement your natural features while preserving softness and movement.",
    ],
    subTreatmentsTitle: "Lip Filler Treatments We Offer",
    subTreatments: [
      { name: "Lip Hydration", desc: "Restore moisture and improve lip texture with subtle filler placement that enhances softness and smoothness." },
      { name: "Lip Definition", desc: "Refine the lip border and cupid's bow for improved shape and structure." },
      { name: "Lip Volume Enhancement", desc: "Add natural-looking fullness while maintaining balance and proportion." },
      { name: "Lip Balancing & Symmetry", desc: "Address asymmetry and create harmony between the upper and lower lips." },
    ],
    treatmentAreasTitle: "Treatment Goals",
    treatmentAreasIntro: [
      "Lip filler treatments can address a variety of aesthetic concerns, including thin or naturally small lips, loss of volume due to aging, uneven lip shape or asymmetry, poor lip definition, and dry or deflated-looking lips. Every treatment is customized to your facial anatomy and desired outcome.",
    ],
    benefitsTitle: "Benefits of Lip Fillers",
    whyChooseTitle: "Why Choose Aesthetic Collective for Lip Filler in Ankeny?",
    whyChoose: [
      "Our experienced injectors prioritize facial balance, proportion, and natural enhancement. We take a conservative approach that allows you to build results gradually while maintaining a look that still feels like you.",
    ],
    pricing: [
      "Lip filler treatments are customized based on your goals and the amount of filler required. During your complimentary consultation, we'll review treatment options and provide transparent pricing.",
    ],
    hubBlurb:
      "Soft, hydrated, naturally fuller lips with attention to symmetry and your existing lip shape, not a one-size template.",
    catBlurb:
      "Enhance lip shape, symmetry, hydration, and volume while maintaining a natural appearance.",
    ctaHeading: "Book Your Lip Filler Consultation in Ankeny",
    ctaSub:
      "Whether you're looking for subtle hydration, enhanced definition, or fuller lips, our experienced injectors can create a personalized treatment plan that aligns with your goals.",
  },
  {
    slug: "rejuvenation-therapies",
    cat: "injectables",
    name: "Rejuvenation Therapies",
    kw: "regenerative treatments des moines",
    img: TREATMENT.regenerative,
    tagline: "Your body's own growth factors for natural rejuvenation.",
    overview:
      "Our regenerative rejuvenation therapies harness the natural growth factors found in your own blood to improve skin quality, soften under-eye hollows, and support hair density — a fully natural, biocompatible approach with no synthetic product.",
    benefits: [
      "Uses your body's own natural growth factors",
      "Supports collagen production and skin renewal",
      "Improves skin texture and tone",
      "Helps reduce the appearance of under-eye hollows",
      "Enhances overall skin quality and radiance",
      "Complements microneedling and other aesthetic treatments",
      "Can support healthier, fuller-looking hair",
      "No synthetic fillers or foreign substances",
    ],
    expect: [
      "Simple Blood Collection: a small sample of blood is drawn and processed to concentrate beneficial growth factors.",
      "Customized Treatment: your provider applies or delivers the concentrated growth factors to targeted treatment areas based on your goals.",
      "Minimal Downtime: most patients experience little to no downtime and can return to normal activities shortly after treatment.",
      "Gradual Improvement: results develop naturally over several weeks as collagen production and tissue regeneration increase.",
    ],
    faqs: [
      {
        q: "What are rejuvenation therapies?",
        a: "Rejuvenation therapies use concentrated growth factors from your own blood to support natural healing, collagen production, and tissue regeneration. They are commonly used to improve skin quality, address under-eye concerns, and support hair restoration.",
      },
      {
        q: "What concerns can rejuvenation therapies treat?",
        a: "These treatments are often used to improve skin texture, uneven skin tone, fine lines, under-eye appearance, and hair thinning. Your provider will determine whether rejuvenation therapy is the right option based on your goals.",
      },
      {
        q: "How long does it take to see results?",
        a: "Because rejuvenation therapies work by stimulating your body's natural regenerative processes, results typically develop gradually over several weeks and continue improving over time.",
      },
      {
        q: "Can rejuvenation therapies be combined with other treatments?",
        a: "Yes. Many patients combine rejuvenation therapies with microneedling, hair restoration treatments, and other aesthetic services to enhance results and support collagen production.",
      },
      {
        q: "Are rejuvenation therapies natural?",
        a: "Yes. The treatment uses growth factors derived from your own blood, making it a biocompatible option with no synthetic fillers or foreign substances.",
      },
    ],
    related: ["dermal-fillers", "medical-microneedling", "hair-restoration"],
    metaTitle: "Rejuvenation Therapies in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Improve skin quality and support natural collagen production with rejuvenation therapies in Ankeny. Book your complimentary consultation today.",
    subhead:
      "Harness your body's natural healing abilities to improve skin quality, stimulate collagen production, and support healthier, more youthful-looking skin.",
    whatIsTitle: "What Are Rejuvenation Therapies?",
    whatIs: [
      "Our rejuvenation therapies use concentrated growth factors derived from your own blood to support natural tissue regeneration and skin renewal. Often used for facial rejuvenation, under-eye concerns, skin texture improvement, and hair restoration, these treatments offer a natural, biocompatible approach without synthetic fillers or additives.",
      "Because the treatment uses your body's own regenerative properties, it can help stimulate collagen production, improve skin tone and texture, and support long-term rejuvenation from within.",
      "At Aesthetic Collective, rejuvenation therapies are often combined with treatments such as microneedling to enhance results and maximize collagen stimulation.",
    ],
    subTreatmentsTitle: "Rejuvenation Therapy Applications",
    subTreatments: [
      { name: "Skin Rejuvenation", desc: "Support smoother, healthier-looking skin while improving overall tone, texture, and radiance." },
      { name: "Under-Eye Rejuvenation", desc: "Help improve the appearance of under-eye hollows, discoloration, and signs of fatigue." },
      { name: "Microneedling Enhancement", desc: "Combine rejuvenation therapies with microneedling to support collagen stimulation and optimize skin renewal." },
      { name: "Hair Density Support", desc: "Regenerative growth factors may help support scalp health and healthier-looking hair growth." },
    ],
    treatmentAreasTitle: "Treatment Areas",
    treatmentAreasIntro: [
      "Rejuvenation therapies can be used to address concerns involving the face, under-eye area, scalp, neck, and other areas where collagen stimulation and tissue regeneration are desired.",
    ],
    benefitsTitle: "Benefits of Rejuvenation Therapies",
    whyChooseTitle: "Why Choose Aesthetic Collective for Rejuvenation Therapies in Ankeny?",
    whyChoose: [
      "Our experienced providers take a personalized approach to regenerative aesthetics, creating treatment plans tailored to your goals and concerns. We focus on natural-looking improvements that support long-term skin health and overall rejuvenation.",
    ],
    pricing: [
      "Treatment recommendations and pricing vary depending on your goals and the treatment area. During your complimentary consultation, we'll create a personalized treatment plan and provide transparent pricing.",
    ],
    hubBlurb:
      "Support healthier, brighter skin with treatments that improve texture, tone, and overall skin quality. Each plan is customized to your concerns and long-term aesthetic goals.",
    catBlurb:
      "Support collagen production and skin renewal using regenerative treatments designed to improve overall skin quality.",
    ctaHeading: "Book Your Rejuvenation Therapy Consultation in Ankeny",
    ctaSub:
      "If you're looking for a natural approach to skin rejuvenation, collagen stimulation, or hair restoration support, our experienced providers can create a personalized treatment plan tailored to your goals.",
  },
  {
    slug: "hair-restoration",
    cat: "injectables",
    name: "Hair Restoration",
    kw: "hair restoration des moines",
    img: TREATMENT.hairRestoration,
    tagline: "Natural, regenerative support for thinning hair.",
    overview:
      "Our hair restoration treatments use regenerative growth factors to stimulate dormant follicles and improve density for thinning hair: a non-surgical, natural option for men and women.",
    benefits: [
      "Non-surgical treatment for thinning hair",
      "Uses regenerative growth factors to support natural hair growth",
      "Helps stimulate existing hair follicles",
      "Improves hair density and thickness",
      "Supports scalp health and follicle function",
      "Minimal downtime and recovery",
      "Suitable for both men and women",
      "Personalized treatment plans based on your needs",
    ],
    expect: [
      "Hair & Scalp Assessment: your provider will evaluate hair density, scalp health, and areas of concern to create a customized treatment plan.",
      "Personalized Treatment: regenerative growth factors are delivered to targeted areas of the scalp to support follicle activity and encourage healthier hair growth.",
      "Little to No Downtime: most patients return to normal daily activities shortly after treatment.",
      "Gradual Hair Improvement: hair restoration is a progressive process. Improvements in thickness, density, and overall hair quality typically develop over several months.",
    ],
    faqs: [
      {
        q: "How many hair restoration treatments will I need?",
        a: "Most patients begin with a series of 3 to 4 treatments spaced approximately one month apart. Maintenance treatments may be recommended to support long-term results.",
      },
      {
        q: "Who is a good candidate for hair restoration?",
        a: "Hair restoration may be a good option for men and women experiencing thinning hair, early-stage hair loss, or reduced hair density. A consultation will help determine whether treatment is appropriate for your specific concerns.",
      },
      {
        q: "How long does it take to see results?",
        a: "Because hair grows in cycles, results develop gradually. Many patients begin noticing improvements within a few months, with continued progress over time.",
      },
      {
        q: "Is hair restoration surgery?",
        a: "No. These treatments are non-surgical and use regenerative techniques to support existing hair follicles and scalp health without incisions or lengthy recovery periods.",
      },
      {
        q: "Can hair restoration be combined with other treatments?",
        a: "Yes. Depending on your goals, hair restoration may be combined with other wellness or hormone optimization treatments to support overall hair health and long-term results.",
      },
    ],
    related: ["rejuvenation-therapies", "hormone-therapy"],
    metaTitle: "Hair Restoration in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Support thicker, healthier-looking hair with non-surgical hair restoration in Ankeny. Book your complimentary consultation today.",
    subhead:
      "Address thinning hair with non-surgical hair restoration treatments designed to support scalp health, improve hair density, and encourage healthier-looking hair growth.",
    whatIsTitle: "What is Hair Restoration?",
    whatIs: [
      "Hair restoration treatment uses regenerative therapies to support existing hair follicles and improve overall scalp health. These treatments can help individuals experiencing thinning hair, reduced density, or early-stage hair loss by encouraging a healthier environment for natural hair growth.",
      "At Aesthetic Collective, every treatment plan is customized based on your hair concerns, scalp condition, and long-term goals.",
    ],
    subTreatmentsTitle: "Hair Restoration Treatments We Offer",
    subTreatments: [
      { name: "Exosome Hair Restoration", desc: "Exosome hair restoration is a non-surgical treatment designed to support scalp health and promote healthier-looking hair growth. Exosomes contain signaling molecules that help support cellular communication and create an environment that encourages stronger, fuller-looking hair." },
      { name: "Scalp Microneedling", desc: "Scalp microneedling creates controlled microchannels in the scalp to support natural regeneration and improve the absorption of topical hair restoration products. This treatment may help improve scalp health and support overall hair restoration outcomes." },
    ],
    treatmentAreasTitle: "Who Is a Good Candidate for Hair Restoration Treatment?",
    treatmentAreasIntro: [
      "Hair restoration treatments may be beneficial for men and women experiencing thinning hair, reduced hair density, early-stage hair loss, receding hairlines, increased hair shedding, or areas of weakened hair growth. A consultation is the best way to determine whether hair restoration treatment is appropriate for your needs.",
    ],
    benefitsTitle: "Benefits of Hair Restoration Treatment",
    whyChooseTitle: "Why Choose Aesthetic Collective for Hair Restoration in Ankeny?",
    whyChoose: [
      "Our providers take a personalized approach to hair restoration by addressing each patient's unique concerns and goals. We focus on natural-looking outcomes and customized treatment plans designed to support long-term hair health and confidence.",
    ],
    pricing: [
      "Hair restoration treatment recommendations and pricing vary based on the treatment plan and number of sessions required. During your complimentary consultation, we'll provide transparent pricing and personalized recommendations.",
    ],
    hubBlurb:
      "PRF-based treatment to support thinning hair, using your body's own regenerative properties to stimulate the scalp.",
    catBlurb:
      "Address thinning hair with non-surgical treatments that support scalp health and healthier-looking hair growth.",
    ctaHeading: "Book Your Hair Restoration Appointment in Ankeny",
    ctaSub:
      "If you're experiencing thinning hair or reduced hair density, our team can help you explore personalized treatment options designed to support healthier hair growth.",
  },
  {
    slug: "custom-facials",
    cat: "skincare",
    name: "Custom Facials",
    kw: "facials west des moines",
    img: TREATMENT.facial,
    tagline: "Medical-grade facials, tailored to your skin.",
    overview:
      "Our licensed estheticians design every facial around your skin: cleansing, exfoliation, extractions, masks and medical-grade products to address acne, dullness, hydration and aging. The relaxing experience clients rave about.",
    benefits: [
      "Personalized treatment plans",
      "Medical-grade skincare products",
      "Improved hydration and skin balance",
      "Brighter, healthier-looking skin",
      "Supports clearer pores and smoother texture",
      "Relaxing and restorative experience",
      "Suitable for many skin types",
      "No downtime",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin type, discuss your concerns, and identify the best treatment approach based on your goals.",
      "The Treatment: your facial may include cleansing, exfoliation, extractions, masks, hydration treatments, and targeted skincare products customized for your skin.",
      "Results & Aftercare: most patients leave with skin that looks refreshed, hydrated, and radiant. We'll also provide personalized skincare recommendations to help maintain your results at home.",
    ],
    faqs: [
      {
        q: "How often should I get a facial?",
        a: "Most patients benefit from a facial every 4 to 6 weeks to support healthy skin renewal and maintain results.",
      },
      {
        q: "Are custom facials suitable for sensitive skin?",
        a: "Yes. Every treatment is customized to your skin type and concerns, including sensitive skin.",
      },
      {
        q: "Is there any downtime after a facial?",
        a: "Most custom facials require little to no downtime, allowing patients to return to normal activities immediately.",
      },
      {
        q: "What products are used during treatment?",
        a: "We use professional and medical-grade skincare products selected specifically for your skin's needs.",
      },
      {
        q: "How much does a custom facial cost in Ankeny?",
        a: "Pricing varies depending on the treatment selected. You'll receive personalized recommendations during your consultation.",
      },
      {
        q: "Who performs custom facials at Aesthetic Collective?",
        a: "Custom facials are performed by licensed estheticians who tailor every treatment to your skin type and goals.",
      },
    ],
    related: ["medical-microneedling", "dermaplaning", "laser-genesis"],
    metaTitle: "Custom Facials in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Refresh and revitalize your skin with custom facials in Ankeny. Personalized treatments for healthy, radiant skin. Book today.",
    subhead:
      "Experience personalized skincare with custom facial treatments designed to address your skin's unique needs while supporting long-term skin health and radiance.",
    whatIsTitle: "What Are Custom Facials?",
    whatIs: [
      "Custom facials are personalized skincare treatments tailored to your skin type, concerns, and goals. Unlike one-size-fits-all treatments, every facial is customized using professional techniques and medical-grade products to help improve skin health and appearance.",
      "At Aesthetic Collective, our licensed estheticians create treatment plans designed to address concerns such as acne, dryness, congestion, sensitivity, uneven tone, and visible signs of aging while delivering a relaxing, restorative experience.",
    ],
    subTreatmentsTitle: "Skin Concerns Custom Facials Can Address",
    subTreatments: [
      { name: "Dry & Dehydrated Skin", desc: "Restore hydration and support a healthier skin barrier for smoother, more comfortable skin." },
      { name: "Acne & Congestion", desc: "Help reduce buildup, congestion, and breakouts while promoting clearer-looking skin." },
      { name: "Dull Skin & Uneven Tone", desc: "Improve skin radiance and support a brighter, more refreshed complexion." },
      { name: "Fine Lines & Aging Skin", desc: "Support healthy skin renewal and improve the appearance of early signs of aging." },
    ],
    benefitsTitle: "Benefits of Custom Facials",
    whyChooseTitle: "Why Choose Aesthetic Collective for Custom Facials in Ankeny?",
    whyChoose: [
      "Our licensed estheticians take a personalized approach to skincare by tailoring every treatment to the individual. We combine advanced skincare knowledge with medical-grade products to help patients achieve healthier, more confident skin.",
    ],
    pricing: [
      "Custom facial pricing varies based on the treatment selected and your skincare goals. During your consultation, we'll recommend the best option for your needs and provide transparent pricing.",
    ],
    hubBlurb:
      "A medical-grade facial built around your skin type and concerns, not a standardized routine.",
    catBlurb:
      "Our custom facials are tailored to your skin's unique needs and concerns. These treatments can help improve hydration, balance, brightness, and overall skin health while providing a relaxing experience.",
    ctaHeading: "Book Your Custom Facial Appointment in Ankeny",
    ctaSub:
      "Ready to refresh your skin and achieve a healthy glow? Schedule your complimentary consultation today and discover the benefits of a customized facial treatment.",
  },
  {
    slug: "diamond-glow-facial",
    cat: "skincare",
    name: "Diamond Glow Facial",
    kw: "diamond glow facial des moines",
    img: TREATMENT.facial,
    tagline: "Exfoliate, extract and infuse — for an instant, lit-from-within glow.",
    overview:
      "The Diamond Glow Facial is a 3-in-1 resurfacing treatment that exfoliates, deeply cleanses and extracts impurities while simultaneously infusing nourishing serums into the skin. It's a relaxing, no-downtime facial that leaves your complexion brighter, smoother and instantly radiant.",
    benefits: [
      "Exfoliates dead skin cells",
      "Deeply cleanses and extracts pores",
      "Infuses professional-grade serums",
      "Improves hydration and radiance",
      "Smooths skin texture",
      "Supports healthier-looking skin",
      "Suitable for many skin types",
      "Little to no downtime",
    ],
    expect: [
      "Your Consultation: we'll assess your skin concerns and select the most appropriate treatment approach and serum options based on your goals.",
      "The Treatment: during treatment, the DiamondGlow device exfoliates the skin, removes debris from pores, and delivers customized serums designed to target your specific concerns.",
      "Results & Aftercare: many patients notice brighter, smoother, and more hydrated skin immediately following treatment. Regular treatments can help support ongoing skin health and maintenance.",
    ],
    faqs: [
      {
        q: "What is DiamondGlow used for?",
        a: "DiamondGlow is commonly used to improve skin texture, hydration, congestion, dullness, and overall skin radiance.",
      },
      {
        q: "Is there any downtime after a DiamondGlow Facial?",
        a: "Most patients experience little to no downtime and can typically return to normal activities immediately following treatment.",
      },
      {
        q: "How often should I get a DiamondGlow Facial?",
        a: "Many patients schedule treatments every 4 to 6 weeks to maintain healthy, glowing skin.",
      },
      {
        q: "Is DiamondGlow suitable for sensitive skin?",
        a: "DiamondGlow can often be customized for different skin types and concerns. We'll evaluate your skin during your consultation.",
      },
      {
        q: "How much does a DiamondGlow Facial cost in Ankeny?",
        a: "Pricing varies depending on your treatment plan. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs DiamondGlow treatments at Aesthetic Collective?",
        a: "DiamondGlow treatments are performed by experienced skincare professionals who tailor every treatment to your skin's needs.",
      },
    ],
    related: ["custom-facials", "dermaplaning", "medical-microneedling"],
    metaTitle: "DiamondGlow Facial in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Reveal brighter, smoother skin with a DiamondGlow Facial in Ankeny. Exfoliate, extract, and infuse in one treatment. Book today.",
    subhead:
      "Refresh your skin with DiamondGlow, an advanced facial treatment that exfoliates, extracts, and infuses professional-grade serums for healthier, more radiant-looking skin.",
    whatIsTitle: "What Is a DiamondGlow Facial?",
    whatIs: [
      "DiamondGlow is a non-invasive skin resurfacing treatment that combines exfoliation, extraction, and serum infusion in a single procedure. Using a diamond-tipped wand, the treatment removes dead skin cells, clears pores, and delivers targeted skincare solutions directly into the skin.",
      "Unlike traditional facials, DiamondGlow is designed to improve skin health while providing immediate visible results with little to no downtime.",
    ],
    subTreatmentsTitle: "Skin Concerns DiamondGlow Can Address",
    subTreatments: [
      { name: "Dull Skin & Uneven Tone", desc: "Reveal brighter, more radiant skin by removing surface buildup and improving overall skin clarity." },
      { name: "Dry & Dehydrated Skin", desc: "Infuse the skin with professional-grade serums that support hydration and skin barrier health." },
      { name: "Congested Pores", desc: "Help remove impurities and buildup that contribute to clogged pores and rough texture." },
      { name: "Fine Lines & Texture", desc: "Improve skin smoothness and overall texture while supporting a healthier-looking complexion." },
    ],
    benefitsTitle: "Benefits of DiamondGlow Facial",
    whyChooseTitle: "Why Choose Aesthetic Collective for DiamondGlow Facial in Ankeny?",
    whyChoose: [
      "Our providers customize every DiamondGlow treatment based on your skin type, concerns, and skincare goals. We focus on creating personalized treatment plans that help patients achieve healthier, more radiant skin with natural-looking results.",
    ],
    pricing: [
      "DiamondGlow pricing varies depending on your treatment plan and skincare goals. During your complimentary consultation, we'll provide personalized recommendations and transparent pricing.",
    ],
    hubBlurb:
      "Exfoliates, extracts, and infuses serum in a single treatment for an immediate, visible glow.",
    catBlurb:
      "DiamondGlow combines exfoliation, extraction, and serum infusion in a single treatment to improve skin clarity, hydration, and radiance. Many patients notice an immediate glow following treatment.",
    ctaHeading: "Book Your DiamondGlow Facial Appointment in Ankeny",
    ctaSub:
      "Ready to achieve brighter, smoother, and healthier-looking skin? Schedule your complimentary consultation today and discover the benefits of DiamondGlow.",
  },
  {
    slug: "medical-microneedling",
    cat: "skincare",
    name: "Medical Microneedling",
    kw: "medical microneedling des moines",
    img: TREATMENT.microneedling,
    tagline: "Supercharged with VAMP – vitamins, amino acids and PDRN.",
    overview:
      "Our medical microneedling pairs collagen-inducing micro-channels with VAMP — a powerful blend of vitamins, amino acids and PDRN — driven deep into the skin for enhanced collagen, tone and a luminous, refreshed result.",
    benefits: [
      "Stimulates natural collagen production",
      "Supports skin renewal and recovery",
      "Improves skin texture and tone",
      "Helps reduce the appearance of acne scars",
      "Enhances skin radiance",
      "Supports hydration and skin quality",
      "Minimal downtime",
      "Advanced regenerative skincare approach",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin concerns, discuss your goals, and determine whether Medical Microneedling is the right treatment for your needs.",
      "The Treatment: after applying a topical numbing cream, microneedling is performed to create controlled microchannels in the skin. VAMP and PDRN are then incorporated into the treatment to support skin rejuvenation and recovery.",
      "Results & Aftercare: most patients experience temporary redness similar to a mild sunburn for 24 to 48 hours. Improvements develop gradually as collagen production increases and the skin continues to renew itself over the following weeks.",
    ],
    faqs: [
      {
        q: "What is the difference between Microneedling and Medical Microneedling?",
        a: "Traditional microneedling focuses on collagen stimulation and skin renewal. Medical Microneedling enhances the treatment with regenerative ingredients such as VAMP and PDRN to further support skin rejuvenation and recovery.",
      },
      {
        q: "What are VAMP and PDRN?",
        a: "VAMP and PDRN are advanced regenerative ingredients used to support skin renewal, hydration, and overall skin quality as part of Medical Microneedling treatments.",
      },
      {
        q: "How many Medical Microneedling treatments will I need?",
        a: "Many patients benefit from a series of treatments for optimal results. Recommendations vary depending on your concerns and goals.",
      },
      {
        q: "Is there downtime after Medical Microneedling?",
        a: "Most patients experience mild redness and sensitivity for one to two days following treatment.",
      },
      {
        q: "How much does Medical Microneedling cost in Ankeny?",
        a: "Pricing depends on the treatment plan and number of sessions recommended. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs Medical Microneedling at Aesthetic Collective?",
        a: "Medical Microneedling treatments are performed by experienced providers who customize every treatment plan based on your skin concerns and goals.",
      },
    ],
    related: ["rejuvenation-therapies", "custom-facials", "bbl-photofacial"],
    metaTitle: "Medical Microneedling in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Enhance skin renewal with Medical Microneedling featuring VAMP and PDRN in Ankeny. Book your consultation today.",
    subhead:
      "Take skin rejuvenation beyond traditional microneedling with an advanced treatment that combines collagen induction therapy with regenerative ingredients designed to support healthier, more radiant-looking skin.",
    whatIsTitle: "What Is Medical Microneedling?",
    whatIs: [
      "Medical Microneedling combines traditional microneedling with advanced regenerative ingredients, including VAMP and PDRN, to support skin renewal, recovery, and overall skin quality.",
      "During treatment, controlled microchannels are created within the skin to stimulate collagen production. These channels also allow regenerative ingredients to penetrate more effectively, helping support hydration, skin repair, and rejuvenation.",
      "Medical Microneedling is often chosen by patients seeking a more advanced approach to skin renewal than traditional microneedling alone.",
    ],
    subTreatmentsTitle: "Skin Concerns Medical Microneedling Can Address",
    subTreatments: [
      { name: "Fine Lines & Early Signs of Aging", desc: "Support collagen production and improve the appearance of fine lines while promoting firmer-looking skin." },
      { name: "Acne Scars & Texture Concerns", desc: "Help improve skin texture and support smoother-looking skin over time." },
      { name: "Dull & Tired-Looking Skin", desc: "Enhance skin radiance and support a healthier, more refreshed complexion." },
      { name: "Skin Quality & Hydration", desc: "Support overall skin health, hydration, and rejuvenation through advanced regenerative ingredients." },
    ],
    benefitsTitle: "Benefits of Medical Microneedling",
    whyChooseTitle: "Why Choose Aesthetic Collective for Medical Microneedling in Ankeny?",
    whyChoose: [
      "Our providers customize every treatment based on your skin concerns and aesthetic goals. By combining advanced microneedling techniques with regenerative ingredients, we help patients achieve noticeable improvements in skin quality while maintaining natural-looking results.",
    ],
    pricing: [
      "Medical Microneedling pricing varies depending on the treatment plan and number of sessions recommended. During your complimentary consultation, we'll provide personalized recommendations and transparent pricing.",
    ],
    hubBlurb:
      "Enhanced with a vitamin, amino acid, and PDRN infusion for deeper rejuvenation and faster visible results.",
    catBlurb:
      "Medical Microneedling enhances traditional microneedling with advanced regenerative ingredients, including VAMP and PDRN, to support skin renewal, recovery, and rejuvenation.",
    ctaHeading: "Book Your Medical Microneedling Appointment in Ankeny",
    ctaSub:
      "Ready to elevate your skincare routine with advanced regenerative microneedling? Schedule your complimentary consultation today and learn whether Medical Microneedling is right for your goals.",
  },
  {
    slug: "dermaplaning",
    cat: "skincare",
    name: "Dermaplaning",
    kw: "dermaplaning des moines",
    img: TREATMENT.dermaplaning,
    tagline: "Instantly smooth, bright, makeup-ready skin.",
    overview:
      "Dermaplaning gently removes dead skin and fine 'peach fuzz' for instantly smoother skin and a flawless makeup canvas. A great add-on to any facial.",
    benefits: [
      "Instantly smoother skin",
      "Removes dead skin cells and surface buildup",
      "Eliminates peach fuzz",
      "Improves product absorption",
      "Creates a smoother makeup application",
      "Brightens dull skin",
      "No downtime required",
      "Suitable for most skin types",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin type, discuss your skincare goals, and determine whether dermaplaning is the right treatment for your needs.",
      "The Treatment: using a specialized medical-grade blade, your provider gently removes dead skin cells and fine facial hair from the surface of the skin. The treatment is comfortable and typically takes less than an hour.",
      "Results & Aftercare: most patients notice immediately smoother, brighter skin following treatment. There is typically little to no downtime, allowing you to return to normal activities right away. For best results, repeat every 3 to 4 weeks.",
    ],
    faqs: [
      {
        q: "What is dermaplaning used for?",
        a: "Dermaplaning is commonly used to remove dead skin cells, eliminate peach fuzz, improve skin texture, and create a brighter, smoother complexion.",
      },
      {
        q: "Does dermaplaning make hair grow back thicker?",
        a: "No. Dermaplaning does not change the thickness, color, or growth rate of facial hair.",
      },
      {
        q: "How often should I get dermaplaning?",
        a: "Many patients schedule dermaplaning treatments every 4 to 6 weeks to maintain smooth, healthy-looking skin.",
      },
      {
        q: "Is there any downtime after dermaplaning?",
        a: "Dermaplaning typically requires little to no downtime, allowing most patients to resume normal activities immediately.",
      },
      {
        q: "How much does dermaplaning cost in Ankeny?",
        a: "Pricing varies based on your treatment plan and any additional services. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs dermaplaning at Aesthetic Collective?",
        a: "Dermaplaning treatments are performed by experienced skincare professionals who tailor every treatment to your skin's needs and goals.",
      },
    ],
    related: ["custom-facials", "medical-microneedling", "laser-genesis"],
    metaTitle: "Dermaplaning in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Reveal smoother, brighter skin with dermaplaning in Ankeny. Remove peach fuzz and dead skin for an instant glow. Book today.",
    subhead:
      "Achieve smoother, brighter, and more radiant skin with dermaplaning, a gentle exfoliation treatment that removes dead skin cells and unwanted facial hair for an instantly refreshed appearance.",
    whatIsTitle: "What Is Dermaplaning?",
    whatIs: [
      "Dermaplaning is a non-invasive skincare treatment that uses a specialized blade to gently remove dead skin cells and fine facial hair, often called peach fuzz, from the surface of the skin. The treatment leaves skin feeling exceptionally smooth while helping skincare products absorb more effectively.",
      "Dermaplaning is a popular treatment for patients looking for immediate improvements in skin texture, brightness, and makeup application without downtime.",
    ],
    subTreatmentsTitle: "Skin Concerns Dermaplaning Can Address",
    subTreatments: [
      { name: "Dull Skin", desc: "Remove surface buildup that can make skin appear tired, rough, or uneven." },
      { name: "Dry & Rough Texture", desc: "Reveal smoother skin by eliminating dead skin cells that contribute to rough texture." },
      { name: "Peach Fuzz", desc: "Reduce unwanted facial hair for a smoother complexion and improved cosmetic application." },
      { name: "Uneven Makeup Application", desc: "Create a smoother canvas that allows makeup to apply more evenly and naturally." },
    ],
    benefitsTitle: "Benefits of Dermaplaning",
    whyChooseTitle: "Why Choose Aesthetic Collective for Dermaplaning in Ankeny?",
    whyChoose: [
      "Our skincare professionals customize treatments based on your skin type and concerns to help you achieve healthy, radiant-looking skin. We focus on creating comfortable treatment experiences while delivering noticeable results.",
    ],
    pricing: [
      "Dermaplaning pricing varies depending on your treatment plan and whether it is combined with other skincare services. During your complimentary consultation, we'll provide personalized recommendations and transparent pricing.",
    ],
    hubBlurb:
      "Gently removes dead skin and fine vellus hair for instantly smoother, brighter, makeup-ready skin.",
    catBlurb:
      "Dermaplaning gently removes dead skin cells and fine facial hair to reveal smoother, brighter skin while improving makeup application and skincare product absorption.",
    ctaHeading: "Book Your Dermaplaning Appointment in Ankeny",
    ctaSub:
      "Ready to reveal smoother, brighter skin? Schedule your complimentary consultation today and discover how dermaplaning can help refresh your complexion and enhance your skincare routine.",
  },
  {
    slug: "hormone-therapy",
    cat: "functional-medicine",
    name: "Hormone Therapy",
    kw: "hormone therapy des moines iowa",
    img: INTERIOR.room1,
    tagline: "Rebalance your hormones, reclaim your energy.",
    overview:
      "As we age, hormonal balance can shift — affecting energy, sleep, mood, weight and libido. Our medically supervised hormone replacement therapy (HRT/BHRT) is tailored to your labs and goals to help you feel like yourself again.",
    benefits: [
      "Personalized treatment plans",
      "Comprehensive laboratory evaluation",
      "Ongoing provider oversight",
      "Individualized dosing and monitoring",
      "Supports overall wellness goals",
      "Tailored recommendations based on symptoms and lab results",
      "Long-term care and follow-up",
    ],
    expect: [
      "Your Consultation: we'll review your symptoms, health history, lifestyle factors, and wellness goals to determine whether hormone therapy may be appropriate.",
      "Lab Testing & Treatment Plan: comprehensive laboratory testing helps provide a clearer picture of your hormone levels and overall health. Based on your results, we'll develop a personalized treatment plan.",
      "Ongoing Monitoring & Support: hormone therapy is an ongoing process. Regular follow-up visits and laboratory monitoring help ensure your treatment plan continues to align with your needs and goals.",
    ],
    faqs: [
      {
        q: "Who is a candidate for hormone therapy?",
        a: "Adults experiencing symptoms such as fatigue, low energy, sleep concerns, mood changes, weight fluctuations, or reduced libido may benefit from an evaluation to determine whether hormone therapy is appropriate.",
      },
      {
        q: "Is hormone therapy safe?",
        a: "Hormone therapy is medically supervised and personalized based on your health history, symptoms, and laboratory results. Your provider will discuss potential benefits, risks, and treatment considerations during your consultation.",
      },
      {
        q: "How do I know if my hormones are affecting how I feel?",
        a: "Many symptoms associated with hormonal changes can overlap with other health concerns. Comprehensive testing and a medical evaluation can help identify contributing factors.",
      },
      {
        q: "How long does it take to notice results?",
        a: "Results vary based on the individual, treatment plan, and health factors. Your provider will discuss realistic expectations during your consultation.",
      },
      {
        q: "How much does hormone therapy cost in Ankeny?",
        a: "Pricing depends on laboratory testing, treatment recommendations, and ongoing monitoring. You'll receive a personalized treatment plan and quote during your consultation.",
      },
      {
        q: "Who oversees hormone therapy treatment?",
        a: "Hormone therapy is overseen by qualified medical providers who monitor your progress and adjust treatment recommendations as needed.",
      },
    ],
    related: ["weight-loss"],
    metaTitle: "Hormone Therapy in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Personalized hormone therapy in Ankeny designed to support energy, wellness, and overall quality of life. Book your consultation today.",
    subhead:
      "Personalized hormone therapy programs designed to help address symptoms associated with hormonal changes and support your overall health and well-being.",
    whatIsTitle: "What Is Hormone Therapy?",
    whatIs: [
      "Hormone levels naturally change over time and may contribute to symptoms such as fatigue, low energy, mood changes, sleep concerns, weight fluctuations, and reduced libido.",
      "At Aesthetic Collective, hormone therapy is customized based on your symptoms, health history, and laboratory testing. Our medically supervised approach focuses on developing a personalized treatment plan designed around your individual needs and wellness goals.",
    ],
    subTreatmentsTitle: "Symptoms Hormone Therapy May Help Address",
    subTreatments: [
      { name: "Low Energy & Fatigue", desc: "Support overall wellness when persistent fatigue and low energy levels begin affecting daily life." },
      { name: "Mood Changes & Brain Fog", desc: "Address symptoms that may impact focus, concentration, and emotional well-being." },
      { name: "Sleep Concerns", desc: "Help identify factors that may contribute to difficulty falling asleep or staying asleep." },
      { name: "Weight Management Challenges", desc: "Hormonal changes can affect metabolism and body composition, making weight management more difficult for some individuals." },
      { name: "Low Libido", desc: "Evaluate symptoms that may be associated with changing hormone levels and overall wellness." },
    ],
    benefitsTitle: "Benefits of Hormone Therapy",
    whyChooseTitle: "Why Choose Aesthetic Collective for Hormone Therapy in Ankeny?",
    whyChoose: [
      "Our providers take a personalized, patient-centered approach to hormone therapy. Every treatment plan is built around your symptoms, health history, laboratory findings, and long-term wellness goals to provide individualized care and support.",
    ],
    pricing: [
      "Hormone therapy pricing varies based on laboratory testing, treatment recommendations, and ongoing care requirements. During your consultation, we'll provide personalized recommendations and transparent pricing.",
    ],
    hubBlurb:
      "Personalized hormone support to address symptoms like fatigue, mood changes, and low energy.",
    catBlurb:
      "Hormone therapy is designed to help address symptoms associated with hormonal imbalances, including low energy, mood changes, decreased motivation, sleep concerns, and other age-related changes. Treatment plans are personalized and based on a comprehensive evaluation of your health and symptoms.",
    ctaHeading: "Book Your Hormone Replacement Therapy Consultation in Ankeny",
    ctaSub:
      "If you're experiencing symptoms that may be associated with hormonal changes, our team can help you explore personalized treatment options designed around your health and wellness goals.",
  },
  {
    slug: "weight-loss",
    cat: "functional-medicine",
    name: "Medical Weight Loss",
    kw: "weight loss des moines",
    img: INTERIOR.waitingArea,
    tagline: "Physician-guided weight management that lasts.",
    overview:
      "Our medical weight-loss program combines modern pharmacology (including GLP-1 options when appropriate), nutrition guidance and accountability — supervised by our medical team for safe, sustainable results.",
    benefits: [
      "Personalized treatment plans",
      "Physician-guided care",
      "Ongoing accountability and support",
      "Nutrition and lifestyle guidance",
      "Evidence-based treatment recommendations",
      "Medication options when appropriate",
      "Regular progress monitoring",
      "Focus on sustainable, long-term results",
    ],
    expect: [
      "Your Consultation: we'll review your health history, lifestyle, weight management goals, and any factors that may be affecting your progress.",
      "Evaluation & Personalized Plan: your provider may recommend laboratory testing and develop a customized treatment plan based on your individual needs and goals.",
      "Ongoing Monitoring & Support: regular follow-up visits help track progress, make adjustments when necessary, and provide continued support throughout your journey.",
    ],
    faqs: [
      {
        q: "Do you offer GLP-1 medications?",
        a: "When medically appropriate, GLP-1 medications may be included as part of a comprehensive, physician-supervised weight loss program.",
      },
      {
        q: "Who is a candidate for medical weight loss?",
        a: "Individuals who are struggling to achieve their weight management goals or are looking for structured professional support may benefit from a consultation.",
      },
      {
        q: "How much weight can I expect to lose?",
        a: "Results vary based on the individual, treatment plan, lifestyle factors, and adherence to recommendations. Your provider will discuss realistic expectations during your consultation.",
      },
      {
        q: "Are medications required?",
        a: "No. Treatment plans are personalized, and medication recommendations are based on individual needs and medical appropriateness.",
      },
      {
        q: "How much does medical weight loss cost in Ankeny?",
        a: "Pricing depends on the treatment plan, services provided, and whether medications are included. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who oversees the medical weight loss program?",
        a: "Medical weight loss programs are overseen by qualified healthcare providers who monitor progress and adjust recommendations as needed.",
      },
    ],
    related: ["hormone-therapy"],
    metaTitle: "Medical Weight Loss in Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Achieve your health goals with a personalized medical weight loss program in Ankeny. Physician-guided support and treatment options available.",
    subhead:
      "Personalized medical weight loss programs designed to help you achieve sustainable results through professional guidance, lifestyle support, and evidence-based treatment options.",
    whatIsTitle: "What Is Medical Weight Loss?",
    whatIs: [
      "Medical weight loss is a physician-guided approach to weight management that goes beyond diet and exercise alone. At Aesthetic Collective, our programs are tailored to your health history, lifestyle, goals, and individual needs.",
      "Treatment plans may include nutritional guidance, lifestyle recommendations, ongoing monitoring, and medication options when medically appropriate. Our goal is to help patients build sustainable habits and long-term strategies that support overall health and wellness.",
    ],
    subTreatmentsTitle: "Challenges Medical Weight Loss May Help Address",
    subTreatments: [
      { name: "Difficulty Losing Weight", desc: "For some individuals, weight management can become more challenging despite consistent efforts with diet and exercise." },
      { name: "Weight Regain", desc: "Medical weight loss programs provide accountability and structured support designed to encourage long-term success." },
      { name: "Metabolic Health Concerns", desc: "A personalized approach can help identify factors that may be affecting progress toward weight management goals." },
      { name: "Lifestyle & Nutrition Support", desc: "Many patients benefit from professional guidance that helps create realistic and sustainable lifestyle changes." },
    ],
    benefitsTitle: "Benefits of Medical Weight Loss",
    whyChooseTitle: "Why Choose Aesthetic Collective for Medical Weight Loss in Ankeny?",
    whyChoose: [
      "Our providers take a personalized approach to weight management by looking beyond the number on the scale. Every treatment plan is customized to the individual and focuses on creating realistic, sustainable strategies that support long-term health and wellness.",
    ],
    pricing: [
      "Medical weight loss pricing varies based on your treatment plan, recommended services, and whether medications are included. During your consultation, we'll provide transparent pricing and personalized recommendations.",
    ],
    hubBlurb:
      "Physician-guided weight management program designed for sustainable results, not a quick fix.",
    catBlurb:
      "Our medical weight loss programs combine professional guidance, lifestyle support, and evidence-based treatment strategies to help patients achieve sustainable weight management and long-term success.",
    ctaHeading: "Book Your Medical Weight Loss Consultation in Ankeny",
    ctaSub:
      "If you're ready for a personalized, physician-guided approach to weight management, our team can help you develop a plan designed around your goals and long-term success.",
  },
];

export const SERVICE_BY_SLUG: Record<string, Service> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
);
export const servicesInCat = (slug: string) => SERVICES.filter((s) => s.cat === slug);
export const catBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export type TeamMember = {
  slug: string;
  name: string;
  credentials: string; // e.g. "DNP, ARNP"
  role: string; // short role line
  group: "Leadership" | "Injectors" | "Estheticians" | "Operations";
  photo: string; // Cloudinary public_id
  instagram?: string; // personal IG handle/url if known
  bio: string;
  tags: string[]; // service focus chips
  /** Small-print availability note rendered under the role (e.g. "Not taking new patients"). */
  note?: string;
};

/**
 * Ankeny team. Roles confirmed by the client (Nov 2026): Allie Arthur and Diana
 * Cavan — injectors; Jaclyn Campioni — esthetician; Mia Mattingly — Client
 * Coordinator. Bios + photos are reused verbatim from the West Des Moines site.
 * TODO: Mia's headshot + bio; Allie's and Jaclyn's WDM bios mention laser
 * services, which Ankeny doesn't offer.
 */
export const TEAM: TeamMember[] = [
  {
    slug: "allie-arthur",
    name: "Allie Arthur",
    credentials: "BSN, RN",
    role: "Nurse Injector",
    group: "Injectors",
    photo: TEAM_PHOTO.allie,
    instagram: "https://www.instagram.com/allieinjects/",
    bio: "Allie is a detail-oriented nurse injector with 5+ years of patient care, most recently in the neonatal ICU. She specializes in neurotoxins, dermal fillers, laser services and microneedling — always with a careful, natural touch.",
    tags: ["Neurotoxins", "Fillers", "Laser", "Microneedling"],
  },
  {
    slug: "diana-cavan",
    name: "Diana Cavan",
    credentials: "RN",
    role: "Nurse Injector",
    group: "Injectors",
    photo: TEAM_PHOTO.diana,
    instagram: "https://www.instagram.com/injectionsbydiana_/",
    bio: "A registered nurse with an acute-care and aesthetics background, Diana is pursuing her Doctor of Nursing Practice. She creates personalized, comfortable experiences across Botox, fillers, medical microneedling and skin-health treatments.",
    tags: ["Botox", "Fillers", "Medical Microneedling"],
  },
  {
    slug: "jaclyn-campioni",
    name: "Jaclyn Campioni",
    credentials: "LE",
    role: "Licensed Esthetician",
    group: "Estheticians",
    photo: TEAM_PHOTO.jaclyn,
    instagram: "https://www.instagram.com/jaclyn_esthetics/",
    bio: "Jaclyn is a licensed esthetician with a passion for helping patients feel confident in their own skin. A 2024 esthetics graduate, she specializes in laser treatments, microneedling and HydraFacials, along with custom facials and targeted care for acne-prone skin.",
    tags: ["Laser", "Microneedling", "Hydrafacials", "Acne"],
  },
  {
    // Client Coordinator (confirmed). TODO: headshot (to come) and a short bio.
    slug: "mia-mattingly",
    name: "Mia Mattingly",
    credentials: "",
    role: "Client Coordinator",
    group: "Operations",
    photo: TEAM_PHOTO_PLACEHOLDER,
    bio: todo("Mia's bio"),
    tags: [],
  },
];

export const teamBySlug = (slug: string) => TEAM.find((t) => t.slug === slug);

/** Placeholder photo id for providers without a headshot yet (renders the brand mark). */
export { TEAM_PHOTO_PLACEHOLDER };

/** The practice's other locations — cross-linked in the footer. */
export const OTHER_LOCATIONS = [
  { label: "West Des Moines, IA", href: "https://aestheticcollectives.com", external: true },
  { label: "Plano, TX", href: "https://ac-plano.com", external: true },
] as const;
