// site.ts — Aesthetic Collective content + SEO data layer.
// Single source of truth for NAP, services, categories, locations, FAQs,
// reviews, blog posts, and the canonical site URL. Ported from the design
// handoff's data.jsx, with Cloudinary public IDs wired per slot.

import { INTERIOR, PRODUCT, PROVIDER, TEAM_PHOTO, TREATMENT } from "./cloudinary";

export const SITE_URL = "https://aestheticcollectives.com";

export const NAP = {
  name: "Aesthetic Collective",
  phone: "(515) 220-1838",
  phoneRaw: "5152201838",
  email: "admin@aestheticcollectives.com",
  street: "6750 Westown Parkway, Suite 110",
  city: "West Des Moines",
  state: "IA",
  zip: "50266",
  geo: { lat: 41.5944906, lng: -93.8029454 },
  rating: 5.0,
  reviewCount: 271, // fallback only — live count comes from Featurable (src/lib/featurable.ts); keep ≈ current live total
  hours: ["Mon–Fri: 9 AM – 5 PM", "Saturday: 9 AM – 2 PM", "Sunday: By Appointment"],
  booking: "https://blvd.me/aesthetic-collective",
  /** Google Maps "directions" link — used wherever the address is shown. */
  mapUrl: "https://maps.app.goo.gl/fYagpsveAynek7aD7",
  instagram: "https://www.instagram.com/aestheticcollectivedsm/",
  facebook: "https://www.facebook.com/aestheticcollectives",
  domain: SITE_URL,
} as const;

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
  /** H1 override (brief), else `${name} in West Des Moines`. */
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
  /** Bottom booking-CTA copy ("Considering X in West Des Moines, IA?" + body). */
  ctaHeading?: string;
  ctaSub?: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "injectables",
    name: "Injectables",
    icon: "syringe",
    blurb:
      "Botox, dermal fillers, PRF, and hair restoration. Smooth lines, restore volume, and refresh your look with precision injectables in West Des Moines.",
    img: PROVIDER.injecting5,
    metaTitle: "Injectables in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Explore Botox, dermal fillers, lip filler, hair restoration, and rejuvenation therapies in West Des Moines. Book your complimentary consultation today.",
    h1: "Injectables in West Des Moines",
    subhead:
      "Wrinkle relaxers, dermal fillers, and regenerative aesthetic treatments performed by experienced providers for natural-looking, balanced results.",
    introTitle: "Injectable Treatments at Aesthetic Collective",
    intro: [
      "At Aesthetic Collective, we offer a full range of injectable treatments designed to help you look refreshed, confident, and naturally rejuvenated. Whether you're interested in smoothing wrinkles, restoring facial volume, enhancing your lips, or supporting healthier hair growth, our experienced providers create personalized treatment plans tailored to your goals.",
      "Every treatment begins with a comprehensive consultation where we evaluate your concerns, discuss your desired results, and recommend the most appropriate options based on your unique anatomy and lifestyle.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Injectables in West Des Moines?",
    whyChoose: [
      "Our ICU-trained nurses and nurse practitioners focus on natural-looking outcomes that enhance your features without creating an overdone appearance. Every treatment plan is customized to your goals, ensuring results that feel balanced, refreshed, and uniquely yours.",
    ],
    faqs: [
      {
        q: "How much is Botox in West Des Moines?",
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
        q: "How much do fillers cost in West Des Moines?",
        a: "Filler pricing depends on the treatment area and the amount of product required. Your provider will review costs during your consultation.",
      },
      {
        q: "What's the difference between fillers and Botox?",
        a: "Botox relaxes muscles that cause dynamic wrinkles, while dermal fillers restore volume and enhance facial contours.",
      },
    ],
    ctaHeading: "Considering Injectables in West Des Moines, IA?",
    ctaSub:
      "Whether you're new to injectables or looking to maintain your results, our team can help you create a personalized treatment plan designed around your goals.",
  },
  {
    slug: "laser-treatments",
    name: "Laser & Skin Resurfacing",
    icon: "sparkles",
    blurb:
      "BBL, Halo laser, Moxi laser, and laser hair removal. Advanced treatments for clearer, smoother, more even-toned skin.",
    img: TREATMENT.halo,
    metaTitle: "Laser Treatments & Skin Resurfacing in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Explore laser skin resurfacing, BBL, Moxi, Halo, Laser Genesis, and laser hair removal in West Des Moines. Book your consultation today.",
    h1: "Laser Treatments & Skin Resurfacing in West Des Moines",
    subhead:
      "Advanced laser treatments designed to improve skin tone, texture, pigmentation, redness, and overall skin quality while helping you achieve healthier, more radiant skin.",
    introTitle: "Laser Treatments at Aesthetic Collective",
    intro: [
      "At Aesthetic Collective, we offer a range of advanced laser treatments that can address everything from sun damage and uneven pigmentation to fine lines, redness, unwanted hair, and visible veins. Our providers create customized treatment plans based on your skin concerns, goals, and lifestyle.",
      "Whether you're looking for preventative skin maintenance or more advanced skin rejuvenation, we'll help you choose the treatment that's right for you.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Laser Treatments in West Des Moines?",
    whyChoose: [
      "Our experienced providers use advanced laser technology and personalized treatment planning to help patients achieve natural-looking improvements. Every recommendation is based on your skin type, concerns, and long-term goals.",
    ],
    faqs: [
      {
        q: "How much is BBL in West Des Moines?",
        a: "Treatment pricing varies depending on the areas treated and whether combination treatments are recommended. We'll provide a personalized quote during your consultation.",
      },
      {
        q: "Is there downtime after laser treatments?",
        a: "Downtime depends on the treatment selected. Some procedures involve little to no downtime, while others may require several days of recovery.",
      },
      {
        q: "Moxi vs. Halo: Which treatment is right for me?",
        a: "Moxi is ideal for preventative skin maintenance and mild correction, while Halo provides more significant skin resurfacing and rejuvenation. Your provider will help determine the best option for your goals.",
      },
      {
        q: "How much downtime does Halo require?",
        a: "Most patients experience several days of redness and skin renewal following Halo treatment, although recovery varies from person to person.",
      },
      {
        q: "Is Laser Genesis good for rosacea and redness?",
        a: "Laser Genesis is commonly used to improve facial redness and support overall skin quality, making it a popular option for patients with rosacea-related concerns.",
      },
    ],
    ctaHeading: "Considering Laser Treatments in West Des Moines, IA?",
    ctaSub:
      "Whether you're looking to improve pigmentation, reduce redness, smooth skin texture, or achieve long-term skin rejuvenation, our team can create a customized treatment plan designed around your goals.",
  },
  // NOTE: the brief's homepage cards had their labels swapped against their
  // descriptions (a copy-paste slip). Per the approved decision we keep the
  // correct category labels and map each blurb to its matching description:
  // "Facials & Skin Treatments" → custom facials & skin care;
  // "Functional Medicine & Wellness" → hormone therapy & medical weight loss.
  {
    slug: "skincare",
    name: "Facials & Skin Treatments",
    icon: "flower",
    blurb:
      "Custom facials and skin care. Relaxing, results-driven treatments tailored to your skin type and concerns.",
    img: TREATMENT.dermaplaning,
    metaTitle: "Facials & Skin Treatments in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Explore facials, medical microneedling, dermaplaning, and advanced skin treatments in West Des Moines. Book your complimentary consultation today.",
    h1: "Facials & Skin Treatments in West Des Moines",
    subhead:
      "Customized facial and skincare treatments designed to improve skin health, enhance radiance, and address concerns such as acne, dryness, texture, dullness, and visible signs of aging.",
    introTitle: "Skin Treatments at Aesthetic Collective",
    intro: [
      "Healthy skin starts with a personalized approach. At Aesthetic Collective, we offer professional facial treatments and advanced skincare services tailored to your skin type, concerns, and goals. Whether you're looking to maintain healthy skin, improve texture, boost hydration, or support collagen production, our team can create a treatment plan designed specifically for you.",
      "Our treatments combine medical-grade skincare, advanced technology, and customized recommendations to help you achieve long-term skin health and confidence.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Skin Treatments in West Des Moines?",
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
    metaTitle: "Functional Medicine & Wellness in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Explore hormone therapy and medical weight loss services in West Des Moines. Personalized wellness solutions designed around your goals.",
    h1: "Functional Medicine & Wellness in West Des Moines",
    subhead:
      "Personalized wellness solutions designed to help you improve energy, support metabolic health, optimize hormones, and achieve long-term health goals.",
    introTitle: "Functional Medicine & Wellness Services at Aesthetic Collective",
    intro: [
      "Feeling your best starts with understanding what's happening beneath the surface. At Aesthetic Collective, our functional medicine and wellness services focus on identifying underlying factors that may be affecting your energy, metabolism, hormone balance, and overall well-being.",
      "Whether you're struggling with fatigue, weight management challenges, hormonal changes, or simply looking to improve your health, our providers create individualized treatment plans based on your unique needs and goals.",
    ],
    whyChooseTitle: "Why Choose Aesthetic Collective for Functional Medicine & Wellness in West Des Moines?",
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
  /** Bottom booking-CTA heading ("Book Your X … in West Des Moines") + body. */
  ctaHeading?: string;
  ctaSub?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "botox-dysport-xeomin",
    cat: "injectables",
    name: "Botox, Dysport & Xeomin",
    kw: "botox west des moines",
    // A real Botox forehead treatment photo — the previous slot (injecting5)
    // is a lip-filler prep shot, which contradicted the hero's Botox alt text.
    img: PROVIDER.botoxForehead,
    tagline: "Smooth fine lines and prevent new ones — subtly, never frozen.",
    overview:
      "Neuromodulators like Botox, Dysport, Xeomin and Daxxify relax the muscles that create dynamic wrinkles — forehead lines, frown ('11') lines, and crow's feet. At our West Des Moines med spa, every treatment is performed by ICU-trained nurses and nurse practitioners who dose conservatively for a refreshed, natural look that still moves like you.",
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
        q: "How much is Botox in West Des Moines?",
        a: "Botox starts at $12 per unit. The total cost of Botox, Dysport, Xeomin, and Daxxify depends on the treatment areas and the number of units needed to achieve your desired results. During your complimentary consultation, we'll provide a personalized treatment plan and transparent pricing.",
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
    metaTitle: "Botox, Dysport, Xeomin & Daxxify in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Smooth wrinkles with Botox (from $12/unit), Dysport, Xeomin, and Daxxify in West Des Moines. Book your complimentary consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Botox, Dysport & Xeomin in West Des Moines?",
    whyChoose: [
      "Our ICU-trained nurses and nurse practitioners use a conservative, precision-focused approach to wrinkle relaxers. Every treatment is tailored to your facial anatomy, muscle movement, and aesthetic goals, creating smoother, refreshed results that look natural and never frozen.",
    ],
    pricing: [
      "Botox starts at $12 per unit at our West Des Moines studio. Botox, Dysport, and Xeomin treatments are priced by the number of units needed to achieve your desired result — during your complimentary consultation, we'll assess your concerns, recommend the appropriate product and dosing, and give you an exact, transparent quote before treatment begins.",
    ],
    hubBlurb:
      "Smooth fine lines and soften expression lines with conservative, natural-looking dosing. Every treatment plan is built around your face, not a fixed unit count.",
    catBlurb:
      "Neuromodulator treatments help soften forehead lines, frown lines, and crow's feet while preventing new wrinkles from forming.",
    ctaHeading: "Book Your Botox Consultation in West Des Moines",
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
        q: "How much do dermal fillers cost in West Des Moines?",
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
    metaTitle: "Dermal Fillers & Biostimulators in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Restore volume and enhance facial contours with dermal fillers and biostimulators in West Des Moines. Book your complimentary consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Dermal Fillers in West Des Moines?",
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
    ctaHeading: "Book Your Dermal Filler Consultation in West Des Moines",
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
      "Our lip filler in West Des Moines is all about balance: subtle hydration and definition that suits your face. Using hyaluronic-acid fillers, our injectors enhance shape and symmetry while keeping lips soft and natural in motion.",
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
    metaTitle: "Lip Filler in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Enhance lip shape, symmetry, and volume with lip filler in West Des Moines. Book your complimentary consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Lip Filler in West Des Moines?",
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
    ctaHeading: "Book Your Lip Filler Consultation in West Des Moines",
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
    metaTitle: "Rejuvenation Therapies in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Improve skin quality and support natural collagen production with rejuvenation therapies in West Des Moines. Book your complimentary consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Rejuvenation Therapies in West Des Moines?",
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
    ctaHeading: "Book Your Rejuvenation Therapy Consultation in West Des Moines",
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
    metaTitle: "Hair Restoration in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Support thicker, healthier-looking hair with non-surgical hair restoration in West Des Moines. Book your complimentary consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Hair Restoration in West Des Moines?",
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
    ctaHeading: "Book Your Hair Restoration Appointment in West Des Moines",
    ctaSub:
      "If you're experiencing thinning hair or reduced hair density, our team can help you explore personalized treatment options designed to support healthier hair growth.",
  },
  {
    slug: "bbl-photofacial",
    cat: "laser-treatments",
    name: "BBL Photofacial",
    kw: "bbl west des moines",
    img: TREATMENT.bbl,
    tagline: "Even tone, fade sun damage, restore a youthful glow.",
    overview:
      "BroadBand Light (BBL HERO) is a powerful photofacial that targets sun damage, brown spots, redness and visible vessels. It's one of the few treatments shown to keep skin looking younger over time. Often paired with Moxi for tone + texture in one visit.",
    benefits: [
      "Reduces sun damage and pigmentation",
      "Improves redness and visible vessels",
      "Promotes a more even skin tone",
      "Stimulates collagen production",
      "Minimal downtime",
      "Safe for multiple treatment areas",
      "Can be combined with Moxi for enhanced results",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin concerns, discuss your goals, and determine whether BBL is the right treatment for your needs.",
      "The Treatment: your provider will customize treatment settings based on your skin type and concerns. Most patients describe the sensation as a brief rubber-band snap against the skin.",
      "Results & Aftercare: pigmented spots often darken temporarily before naturally flaking away. Improvements develop over several weeks, with a series of treatments often recommended for optimal results.",
    ],
    faqs: [
      {
        q: "How much does BBL cost in West Des Moines?",
        a: "Pricing varies based on the treatment area and number of sessions needed. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Is there downtime after BBL?",
        a: "Most patients experience minimal downtime. Pigmented spots may temporarily darken before fading over the following days.",
      },
      {
        q: "How many BBL treatments will I need?",
        a: "Many patients benefit from a series of treatments for optimal results, although recommendations vary depending on your concerns and goals.",
      },
      {
        q: "Does BBL help with redness and rosacea?",
        a: "Yes. BBL is commonly used to address redness, flushing, and visible blood vessels while improving overall skin tone.",
      },
      {
        q: "Can BBL be combined with Moxi?",
        a: "Yes. BBL and Moxi are frequently paired together to address both pigmentation and skin texture concerns in a single treatment plan.",
      },
      {
        q: "Who performs BBL treatments at Aesthetic Collective?",
        a: "BBL treatments are performed by experienced providers who customize every treatment plan based on your skin type and goals.",
      },
    ],
    related: ["moxi-laser", "halo-laser", "medical-microneedling"],
    metaTitle: "BBL Photofacial in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Reduce sun damage, redness, and pigmentation with BBL Photofacial in West Des Moines. Book your complimentary consultation today.",
    subhead:
      "Improve skin tone, reduce sun damage, and restore a brighter, more youthful-looking complexion with BBL HERO photofacial treatments.",
    whatIsTitle: "What Is BBL Photofacial?",
    whatIs: [
      "BroadBand Light (BBL HERO) is an advanced light-based treatment that targets visible signs of sun damage, pigmentation, redness, and aging. By delivering pulses of light energy into the skin, BBL helps improve overall skin clarity while stimulating collagen production for long-term skin rejuvenation.",
      "BBL is one of the most popular treatments for improving uneven skin tone and is often combined with Moxi laser treatments for comprehensive skin renewal.",
    ],
    subTreatmentsTitle: "Conditions BBL Can Treat",
    subTreatments: [
      { name: "Sun Damage & Age Spots", desc: "Reduce the appearance of sun spots, freckles, and pigmentation caused by years of UV exposure." },
      { name: "Redness & Rosacea", desc: "Target facial redness, flushing, and visible blood vessels for a more even complexion." },
      { name: "Uneven Skin Tone", desc: "Improve overall skin clarity and reduce discoloration for healthier-looking skin." },
      { name: "Signs of Aging", desc: "Support collagen production to improve skin texture and maintain a youthful appearance." },
    ],
    benefitsTitle: "Benefits of BBL Photofacial",
    whyChooseTitle: "Why Choose Aesthetic Collective for BBL Photofacial in West Des Moines?",
    whyChoose: [
      "Our providers create personalized treatment plans designed around your skin goals and concerns. Using advanced BBL HERO technology, we help patients address pigmentation, redness, and visible signs of aging while maintaining natural-looking results.",
    ],
    pricing: [
      "BBL pricing depends on the treatment area and the number of sessions recommended. Combination treatment packages may also be available. During your complimentary consultation, we'll provide a personalized treatment plan and transparent pricing.",
    ],
    hubBlurb:
      "Targets sun damage, redness, and uneven tone with broad-spectrum light therapy. Minimal downtime, visible improvement over a short series.",
    catBlurb:
      "BroadBand Light (BBL) treatments help improve sun damage, pigmentation, redness, and overall skin tone while restoring a brighter, more youthful appearance.",
    ctaHeading: "Book Your BBL Photofacial Appointment in West Des Moines",
    ctaSub:
      "Ready to improve sun damage, redness, and uneven skin tone? Schedule your complimentary consultation today and learn how BBL HERO can help you achieve clearer, healthier-looking skin.",
  },
  {
    slug: "moxi-laser",
    cat: "laser-treatments",
    name: "Moxi Laser",
    kw: "moxi laser des moines",
    img: TREATMENT.moxi,
    tagline: "Gentle, prejuvenation resurfacing for all skin tones.",
    overview:
      "Moxi is a gentle fractional laser that refreshes tone and texture with minimal downtime: perfect for early signs of aging, dullness and uneven tone, and safe for most skin types year-round.",
    benefits: [
      "Improves skin tone and texture",
      "Addresses mild pigmentation concerns",
      "Supports healthier-looking skin",
      "Minimal downtime compared to more aggressive lasers",
      "Safe for most skin types",
      "Suitable throughout the year",
      "Can be paired with BBL treatments",
      "Excellent for preventative skin rejuvenation",
    ],
    expect: [
      "Your Consultation: we'll assess your skin concerns, treatment goals, and lifestyle to determine whether Moxi is the best option for your needs.",
      "The Treatment: a topical numbing cream is applied before treatment for comfort. During the procedure, the laser creates controlled micro-injuries that stimulate skin renewal and collagen production.",
      "Results & Aftercare: following treatment, patients often experience a sandpaper-like texture known as MENDs (Microscopic Epidermal Necrotic Debris) for several days. As the skin renews itself, a brighter and smoother complexion gradually emerges.",
    ],
    faqs: [
      {
        q: "What is Moxi laser used for?",
        a: "Moxi is commonly used to improve uneven skin tone, texture concerns, sun damage, dullness, and early signs of aging.",
      },
      {
        q: "Moxi vs. Halo: What's the difference?",
        a: "Moxi is a gentler treatment with less downtime, making it ideal for maintenance and prevention. Halo is a more intensive resurfacing treatment designed for deeper correction.",
      },
      {
        q: "How many Moxi treatments will I need?",
        a: "Many patients benefit from a series of treatments for optimal results. Recommendations vary depending on your skin concerns and goals.",
      },
      {
        q: "Is there downtime after Moxi?",
        a: "Most patients experience minimal downtime. Mild redness and a sandpaper-like texture typically resolve within several days.",
      },
      {
        q: "Can Moxi be combined with BBL?",
        a: "Yes. Moxi and BBL are commonly paired together to address both skin texture and pigmentation concerns for more comprehensive rejuvenation.",
      },
      {
        q: "Who performs Moxi laser treatments at Aesthetic Collective?",
        a: "All laser treatments are performed by experienced providers who customize treatment plans based on your skin type and goals.",
      },
    ],
    related: ["bbl-photofacial", "halo-laser", "laser-genesis"],
    metaTitle: "Moxi Laser in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Refresh skin tone and texture with Moxi laser treatment in West Des Moines. Minimal downtime and personalized care. Book your consultation today.",
    subhead:
      "Refresh your skin with gentle laser resurfacing designed to improve tone, texture, and early signs of aging with minimal downtime.",
    whatIsTitle: "What Is Moxi Laser?",
    whatIs: [
      "Moxi is a non-ablative fractional laser treatment that helps improve uneven skin tone, rough texture, sun damage, and early signs of aging. Often referred to as a \"prejuvenation\" treatment, Moxi is popular among patients looking to maintain healthy, youthful-looking skin before more advanced signs of aging develop.",
      "Safe for most skin types and suitable year-round, Moxi delivers noticeable skin renewal with less downtime than more aggressive laser resurfacing treatments.",
    ],
    subTreatmentsTitle: "Conditions Moxi Laser Can Treat",
    subTreatments: [
      { name: "Uneven Skin Tone", desc: "Improve discoloration and create a brighter, more even complexion." },
      { name: "Sun Damage", desc: "Address mild pigmentation concerns caused by sun exposure and environmental damage." },
      { name: "Rough Skin Texture", desc: "Smooth skin texture and improve overall skin quality." },
      { name: "Early Signs of Aging", desc: "Help reduce the appearance of fine lines and support long-term skin maintenance." },
      { name: "Dull Skin", desc: "Restore radiance and achieve a healthier-looking glow." },
    ],
    benefitsTitle: "Benefits of Moxi Laser",
    whyChooseTitle: "Why Choose Aesthetic Collective for Moxi Laser in West Des Moines?",
    whyChoose: [
      "Our experienced providers create personalized treatment plans based on your skin goals, lifestyle, and desired downtime. Whether you're looking for preventative skin maintenance or improvement in tone and texture, we focus on results that look natural and refreshed.",
    ],
    pricing: [
      "Moxi treatment pricing varies depending on the treatment area and number of sessions recommended. During your complimentary consultation, we'll provide a customized treatment plan and transparent pricing.",
    ],
    hubBlurb:
      "A gentle, non-ablative laser that resurfaces skin with almost no downtime, ideal for prejuvenation or regular maintenance.",
    catBlurb:
      "Moxi is a gentle fractional laser treatment designed to improve skin texture, tone, and early signs of aging with minimal downtime.",
    ctaHeading: "Book Your Moxi Laser Appointment in West Des Moines",
    ctaSub:
      "Ready to refresh your skin with gentle laser resurfacing? Schedule your complimentary consultation today and learn how Moxi can help improve your skin's tone, texture, and overall radiance.",
  },
  {
    slug: "halo-laser",
    cat: "laser-treatments",
    name: "Halo Hybrid Laser",
    kw: "halo laser des moines",
    img: TREATMENT.halo,
    tagline: "Hybrid fractional laser for that lit-from-within glow.",
    overview:
      "Halo combines ablative and non-ablative wavelengths to correct sun damage, fine lines, pores and texture in a single treatment — with the famous 'Halo glow' and far less downtime than traditional resurfacing.",
    benefits: [
      "Improves skin tone and texture",
      "Reduces sun damage and pigmentation",
      "Softens fine lines and early signs of aging",
      "Supports collagen production",
      "Improves overall skin clarity and radiance",
      "Customizable treatment settings",
      "Long-lasting skin rejuvenation",
      "Significant results with manageable downtime",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin concerns, discuss your goals, and determine whether Halo is the best treatment option for your needs.",
      "The Treatment: a topical numbing cream is applied before treatment for comfort. The Halo laser is then customized to target your specific concerns while balancing results and recovery time.",
      "Results & Aftercare: most patients experience redness, swelling, and skin renewal for several days following treatment. Improvements continue to develop over the following weeks as collagen production increases and healthier skin emerges.",
    ],
    faqs: [
      {
        q: "How is the Halo hybrid different from other lasers?",
        a: "Halo hybrid laser combines ablative and non-ablative wavelengths in a single treatment, allowing it to address both surface-level and deeper skin concerns while balancing results and recovery time.",
      },
      {
        q: "How many Halo hybrid sessions will I need?",
        a: "Many patients achieve significant improvement after a single treatment, although some may benefit from additional sessions depending on their goals and skin concerns.",
      },
      {
        q: "What is the downtime after the Halo hybrid laser?",
        a: "Most patients experience several days of redness, swelling, and skin renewal. Recovery time varies based on treatment intensity and individual healing.",
      },
      {
        q: "How long do Halo hybrid laser results last?",
        a: "Results can last for years when combined with proper skincare, sun protection, and maintenance treatments as recommended by your provider.",
      },
      {
        q: "How much does a Halo hybrid laser cost in West Des Moines?",
        a: "Pricing varies based on the treatment area and personalized treatment plan. You'll receive a customized quote during your consultation.",
      },
      {
        q: "Who performs Halo hybrid laser treatments at Aesthetic Collective?",
        a: "All Halo hybrid laser treatments are performed by experienced providers who customize each treatment to your skin type, concerns, and desired results.",
      },
    ],
    related: ["moxi-laser", "bbl-photofacial", "laser-peels"],
    metaTitle: "Halo Hybrid Laser Treatment in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Improve sun damage, fine lines, texture, and skin tone with Halo hybrid laser treatment in West Des Moines. Book your consultation today.",
    subhead:
      "Reveal smoother, brighter, and healthier-looking skin with Halo, an advanced hybrid fractional laser treatment designed to address multiple signs of aging and sun damage in a single treatment.",
    whatIsTitle: "What Is a Halo Hybrid Laser?",
    whatIs: [
      "Halo is the world's first hybrid fractional laser, combining ablative and non-ablative wavelengths to target both the surface and deeper layers of the skin. This advanced technology allows Halo to improve skin tone, texture, pigmentation, and visible signs of aging while supporting collagen production and long-term skin renewal.",
      "Halo is often chosen by patients looking for more dramatic results than Moxi while avoiding the extended downtime associated with traditional resurfacing lasers.",
    ],
    subTreatmentsTitle: "What Halo Laser Treats",
    subTreatments: [
      { name: "Fine Lines & Texture", desc: "Reduce the appearance of fine lines while improving skin smoothness and overall texture." },
      { name: "Sun Damage & Pigmentation", desc: "Address sun spots, discoloration, age spots, and uneven pigmentation caused by years of UV exposure." },
      { name: "Enlarged Pores", desc: "Refine the appearance of enlarged pores for smoother, healthier-looking skin." },
      { name: "Dull or Uneven Skin Tone", desc: "Restore brightness and improve overall skin clarity for a more radiant complexion." },
    ],
    benefitsTitle: "Benefits of Halo Laser Treatment",
    whyChooseTitle: "Why Choose Aesthetic Collective for Halo Laser in West Des Moines?",
    whyChoose: [
      "Our experienced providers customize every Halo treatment based on your skin type, concerns, and goals. Whether you're targeting sun damage, texture issues, or signs of aging, we create personalized treatment plans focused on achieving natural-looking, noticeable results.",
    ],
    pricing: [
      "Halo treatment pricing varies depending on your skin concerns, treatment areas, and recommended treatment plan. During your complimentary consultation, we'll provide transparent pricing and personalized recommendations.",
    ],
    hubBlurb:
      "Combines ablative and non-ablative wavelengths in one treatment for deeper correction of tone, texture, and fine lines.",
    catBlurb:
      "Halo combines ablative and non-ablative technology to address fine lines, discoloration, texture concerns, and visible signs of aging.",
    ctaHeading: "Book Your Halo Hybrid Laser Appointment in West Des Moines",
    ctaSub:
      "Ready to improve sun damage, texture, fine lines, and overall skin quality? Schedule your complimentary consultation today and learn how Halo laser treatment can help you achieve brighter, smoother, healthier-looking skin.",
  },
  {
    slug: "laser-genesis",
    cat: "laser-treatments",
    name: "Laser Genesis",
    kw: "laser genesis des moines",
    img: TREATMENT.laserGenesis,
    tagline: "Calm redness and refine texture — zero downtime.",
    overview:
      "Laser Genesis gently heats the dermis to reduce redness, diffuse flushing, soften fine lines and refine pores. It's a relaxing, no-downtime treatment that builds collagen over a series.",
    benefits: [
      "Improves facial redness and flushing",
      "Stimulates natural collagen production",
      "Softens fine lines and texture concerns",
      "Reduces the appearance of enlarged pores",
      "Supports healthier-looking skin",
      "Comfortable treatment experience",
      "Suitable for many skin types",
      "Little to no downtime",
    ],
    expect: [
      "Your Consultation: we'll assess your skin concerns, discuss your goals, and determine whether Laser Genesis is the best treatment option for your needs.",
      "The Treatment: during treatment, gentle laser energy is delivered across the skin's surface. Most patients describe the sensation as a comfortable warming feeling.",
      "Results & Aftercare: there is typically little to no downtime following treatment. Improvements develop gradually over a series of four to six sessions as collagen production increases and redness diminishes.",
    ],
    faqs: [
      {
        q: "Is Laser Genesis painful?",
        a: "Most patients find Laser Genesis very comfortable. The treatment is often described as a gentle warming sensation with minimal discomfort.",
      },
      {
        q: "How many Laser Genesis sessions will I need?",
        a: "Many patients benefit from a series of treatments to achieve optimal results. Your provider will recommend a treatment plan based on your goals and skin concerns.",
      },
      {
        q: "Is there any downtime after Laser Genesis?",
        a: "Laser Genesis requires little to no downtime, allowing most patients to return to normal activities immediately after treatment.",
      },
      {
        q: "How long do Laser Genesis results last?",
        a: "Results vary depending on your skin concerns and maintenance routine. Periodic treatments may be recommended to maintain results.",
      },
      {
        q: "How much does Laser Genesis cost in West Des Moines?",
        a: "Pricing varies based on the treatment area and recommended treatment plan. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs Laser Genesis at Aesthetic Collective?",
        a: "All Laser Genesis treatments are performed by experienced providers who tailor each treatment to your skin type, concerns, and goals.",
      },
    ],
    related: ["bbl-photofacial", "vein-removal", "custom-facials"],
    metaTitle: "Laser Genesis in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Reduce redness, improve skin texture, and support collagen production with Laser Genesis in West Des Moines. Book your consultation today.",
    subhead:
      "Improve skin tone, reduce redness, and support healthier-looking skin with Laser Genesis, a gentle laser treatment that delivers noticeable results with little to no downtime.",
    whatIsTitle: "What Is Laser Genesis?",
    whatIs: [
      "Laser Genesis is a non-invasive laser treatment that gently heats the upper dermis to stimulate collagen production and improve overall skin quality. This treatment is commonly used to address facial redness, uneven texture, enlarged pores, and early signs of aging while promoting a smoother, more radiant complexion.",
      "Because Laser Genesis is gentle and requires minimal recovery time, it's a popular option for patients looking for gradual, natural-looking skin improvement.",
    ],
    subTreatmentsTitle: "What Laser Genesis Treats",
    subTreatments: [
      { name: "Diffuse Redness & Rosacea", desc: "Reduce persistent facial redness, flushing, and visible capillaries associated with rosacea and sensitive skin." },
      { name: "Fine Lines & Texture", desc: "Support collagen production to improve skin smoothness and soften the appearance of fine lines." },
      { name: "Large Pores", desc: "Minimize the appearance of enlarged pores while improving overall skin texture." },
      { name: "Scarring", desc: "Help improve the appearance of certain acne scars and other minor texture irregularities." },
    ],
    benefitsTitle: "Benefits of Laser Genesis",
    whyChooseTitle: "Why Choose Aesthetic Collective for Laser Genesis in West Des Moines?",
    whyChoose: [
      "Our experienced providers customize every Laser Genesis treatment based on your skin concerns and desired outcomes. We focus on creating personalized treatment plans that help improve skin quality while maintaining natural-looking results.",
    ],
    pricing: [
      "Laser Genesis treatment pricing depends on the treatment area and the number of sessions recommended. During your complimentary consultation, we'll provide transparent pricing and personalized recommendations.",
    ],
    hubBlurb:
      "A no-downtime laser that calms redness, shrinks pores, and refines texture, suitable as a lunchtime treatment.",
    catBlurb:
      "Laser Genesis helps improve redness, enlarged pores, uneven texture, and overall skin quality with little to no downtime.",
    ctaHeading: "Book Your Laser Genesis Appointment in West Des Moines",
    ctaSub:
      "Ready to reduce redness, improve skin texture, and achieve a healthier-looking complexion? Schedule your complimentary consultation today and discover how Laser Genesis can help you reach your skincare goals.",
  },
  {
    slug: "laser-hair-removal",
    cat: "laser-treatments",
    name: "Laser Hair Removal",
    kw: "laser hair removal west des moines",
    img: TREATMENT.laserHairRemoval,
    tagline: "Smooth, hair-free skin — for good.",
    overview:
      "Our laser hair removal in West Des Moines delivers lasting reduction on the face and body: underarms, legs, bikini, back and more. Fast pulses target the follicle while keeping skin comfortable and protected.",
    benefits: [
      "Long-lasting hair reduction",
      "Reduces ingrown hairs and razor burn",
      "Treats multiple face and body areas",
      "Faster and more convenient than waxing",
      "Smooth, low-maintenance skin",
      "Precise treatment targeting hair follicles",
      "Minimal downtime",
      "Customized treatment plans",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin type, hair growth patterns, and treatment goals to determine the best approach for your needs.",
      "The Treatment: laser energy is delivered to targeted hair follicles while integrated cooling technology helps maximize comfort during treatment. Most patients describe the sensation as a quick rubber-band snap.",
      "Results & Aftercare: hair reduction occurs gradually over a series of treatments. Most patients require multiple sessions because hair grows in different cycles. Treatments are typically scheduled every 4 to 6 weeks.",
    ],
    faqs: [
      {
        q: "How much is laser hair removal in West Des Moines?",
        a: "Pricing varies depending on the treatment area and treatment plan. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "How many sessions will I need?",
        a: "Most patients require a series of 6 or more treatments to achieve optimal results. The exact number depends on the treatment area, hair type, and individual response.",
      },
      {
        q: "Is laser hair removal permanent?",
        a: "Laser hair removal provides long-lasting hair reduction. While some maintenance treatments may be needed over time, most patients experience significant and lasting improvement.",
      },
      {
        q: "Does laser hair removal hurt?",
        a: "Most patients tolerate treatment well and describe the sensation as a brief rubber-band snap. Built-in cooling technology helps improve comfort.",
      },
      {
        q: "Can laser hair removal help with ingrown hairs?",
        a: "Yes. Many patients choose laser hair removal to reduce ingrown hairs and irritation caused by shaving or waxing.",
      },
      {
        q: "Who performs laser hair removal at Aesthetic Collective?",
        a: "All laser hair removal treatments are performed by experienced providers who customize treatment plans based on your skin type and goals.",
      },
    ],
    related: ["laser-genesis", "custom-facials", "dermaplaning"],
    metaTitle: "Laser Hair Removal in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Enjoy long-lasting hair reduction with laser hair removal in West Des Moines. Treat unwanted facial and body hair. Book your consultation today.",
    subhead:
      "Reduce unwanted hair and enjoy smoother skin with advanced laser hair removal treatments designed for long-lasting results and greater convenience.",
    whatIsTitle: "What Is Laser Hair Removal?",
    whatIs: [
      "Laser hair removal is a non-surgical treatment that uses concentrated light energy to target and disable hair follicles, reducing future hair growth. It can be performed on both the face and body and is a popular alternative to shaving, waxing, and other temporary hair removal methods.",
      "At Aesthetic Collective, laser hair removal treatments are customized based on your skin type, hair characteristics, and treatment goals to help achieve safe and effective results.",
    ],
    subTreatmentsTitle: "Laser Hair Removal Treatment Areas",
    subTreatments: [
      { name: "Facial Hair Removal", desc: "Treat unwanted hair on the upper lip, chin, cheeks, jawline, and neck." },
      { name: "Underarms", desc: "Enjoy smoother underarms while reducing the need for frequent shaving." },
      { name: "Bikini & Brazilian Area", desc: "Reduce unwanted hair and ingrown hairs in the bikini area with long-lasting results." },
      { name: "Legs & Arms", desc: "Treat larger body areas efficiently for smoother skin and less maintenance." },
      { name: "Back & Chest", desc: "Laser hair removal is a popular option for reducing unwanted hair on the back, shoulders, and chest." },
    ],
    benefitsTitle: "Benefits of Laser Hair Removal",
    whyChooseTitle: "Why Choose Aesthetic Collective for Laser Hair Removal in West Des Moines?",
    whyChoose: [
      "Our experienced providers use advanced laser technology and personalized treatment planning to help patients achieve smoother skin safely and effectively. Every treatment is tailored to your skin type, treatment area, and goals.",
    ],
    pricing: [
      "Laser hair removal pricing depends on the treatment area and number of sessions recommended. Package pricing may be available for patients treating multiple areas. During your complimentary consultation, we'll provide transparent pricing and personalized recommendations.",
    ],
    hubBlurb:
      "Long-term hair reduction for face and body, safe and effective across a range of skin tones.",
    catBlurb:
      "Achieve smoother skin by reducing unwanted hair on the face and body with advanced laser technology.",
    ctaHeading: "Book Your Laser Hair Removal Appointment in West Des Moines",
    ctaSub:
      "Ready to spend less time shaving and enjoy smoother skin? Schedule your complimentary consultation today and learn how laser hair removal can help you achieve long-lasting hair reduction.",
  },
  {
    slug: "laser-peels",
    cat: "laser-treatments",
    name: "Micro & Nano Laser Peels",
    kw: "laser peel des moines",
    img: TREATMENT.halo,
    tagline: "Tunable resurfacing for tone, texture and fine lines.",
    overview:
      "MicroLaserPeel and NanoLaserPeel precisely remove the outer damaged skin layer to reveal smoother, brighter skin — depth tuned to your goals and downtime tolerance.",
    benefits: [
      "Improves skin tone and texture",
      "Reduces the appearance of fine lines",
      "Helps address pigmentation concerns",
      "Promotes smoother, healthier-looking skin",
      "Enhances overall skin radiance",
      "Customizable based on your goals",
      "Supports long-term skin rejuvenation",
      "Stimulates natural skin renewal",
    ],
    expect: [
      "Your Consultation: we'll evaluate your skin concerns, discuss your goals, and recommend the most appropriate laser peel treatment based on your desired results and downtime preferences.",
      "The Treatment: your provider will customize treatment settings to address your specific concerns. Treatment length varies depending on the area being treated and the depth of resurfacing selected.",
      "Results & Aftercare: following treatment, patients may experience redness, dryness, and skin peeling as the skin renews itself. Recovery varies depending on whether a Nano or Micro Laser Peel is performed. Improvements continue to develop as healthier skin emerges.",
    ],
    faqs: [
      {
        q: "What is the difference between a Nano and Micro Laser Peel?",
        a: "A Nano Laser Peel provides lighter resurfacing with minimal downtime, while a Micro Laser Peel treats deeper layers of damaged skin and typically delivers more dramatic results.",
      },
      {
        q: "How many sessions will I need?",
        a: "Some patients achieve their goals with a single treatment, while others benefit from a series of treatments depending on their skin concerns and desired outcomes.",
      },
      {
        q: "What is the downtime after a laser peel?",
        a: "Downtime varies based on the depth of treatment. Nano Laser Peels typically involve less downtime than Micro Laser Peels.",
      },
      {
        q: "How long do laser peel results last?",
        a: "Results can last for months or longer depending on your skincare routine, sun protection habits, and maintenance treatments.",
      },
      {
        q: "How much does a laser peel cost in West Des Moines?",
        a: "Pricing varies depending on the treatment selected and your personalized treatment plan. You'll receive a customized quote during your consultation.",
      },
      {
        q: "Who performs laser peel treatments at Aesthetic Collective?",
        a: "All laser peel treatments are performed by experienced providers who customize every treatment to your skin type, concerns, and goals.",
      },
    ],
    related: ["halo-laser", "moxi-laser", "custom-facials"],
    metaTitle: "Micro & Nano Laser Peel in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Improve skin tone, texture, and overall radiance with Micro and Nano Laser Peel treatments in West Des Moines. Book your consultation today.",
    subhead:
      "Refresh and renew your skin with customizable laser peel treatments designed to improve texture, tone, and overall skin quality while supporting a brighter, smoother complexion.",
    whatIsTitle: "What Are Micro and Nano Laser Peels?",
    whatIs: [
      "Micro and nano laser peels are advanced skin resurfacing treatments that remove damaged outer layers of skin to reveal healthier, more youthful-looking skin underneath. Depending on your goals and desired downtime, treatments can be customized to provide either gentle skin renewal or more significant resurfacing.",
      "Both micro and nano laser peels can help improve fine lines, uneven texture, pigmentation concerns, and overall skin clarity while stimulating natural skin renewal.",
    ],
    subTreatmentsTitle: "Laser Peel Treatments We Offer",
    subTreatments: [
      { name: "Nano Laser Peel", desc: "A Nano Laser Peel provides light resurfacing with minimal downtime. This treatment helps improve dullness, uneven skin tone, and mild texture concerns while restoring a healthy glow." },
      { name: "Micro Laser Peel", desc: "A Micro Laser Peel removes a deeper layer of damaged skin to address more noticeable texture concerns, pigmentation issues, and signs of aging. This treatment offers more dramatic results while requiring additional recovery time." },
    ],
    benefitsTitle: "Benefits of Micro & Nano Laser Peel",
    whyChooseTitle: "Why Choose Aesthetic Collective for Laser Peel in West Des Moines?",
    whyChoose: [
      "Our experienced providers personalize every laser peel treatment to match your skin type, concerns, and aesthetic goals. We focus on helping patients achieve smoother, brighter skin while balancing results and recovery time.",
    ],
    pricing: [
      "Laser peel pricing varies depending on the treatment type, treatment area, and personalized treatment plan. During your complimentary consultation, we'll provide transparent pricing and treatment recommendations.",
    ],
    hubBlurb:
      "Tunable resurfacing that can be adjusted from a light refresh to a deeper correction, depending on your skin's needs.",
    catBlurb:
      "Laser peels provide customizable skin resurfacing to improve texture, fine lines, pigmentation concerns, and overall skin clarity.",
    ctaHeading: "Book Your Laser Peel Appointment in West Des Moines",
    ctaSub:
      "Ready to improve skin texture, tone, and overall radiance? Schedule your complimentary consultation today and discover whether a Nano or Micro Laser Peel is right for your skincare goals.",
  },
  {
    slug: "vein-removal",
    cat: "laser-treatments",
    name: "Leg & Facial Vein Laser",
    kw: "vein removal des moines",
    img: INTERIOR.detail,
    tagline: "Clear away visible veins and broken capillaries.",
    overview:
      "Laser vein therapy targets spider veins and broken capillaries on the face and legs, collapsing them so your body clears them naturally — for clearer, more even skin.",
    benefits: [
      "Reduces visible facial veins and spider veins",
      "Improves overall skin appearance",
      "Non-surgical treatment option",
      "Minimal downtime",
      "Precise targeting of unwanted vessels",
      "Helps create a clearer, more even complexion",
      "Suitable for multiple treatment areas",
      "Customized treatment plans",
    ],
    expect: [
      "Your Consultation: we'll evaluate your concerns, discuss your treatment goals, and determine whether vein laser treatment is the right option for your needs.",
      "The Treatment: laser energy is delivered directly to the targeted vessels while minimizing impact on surrounding tissue. Treatment sessions are typically quick and tailored to the treatment area.",
      "Results & Aftercare: treated veins gradually fade over the weeks following treatment. Some patients may require multiple sessions depending on the size, location, and number of veins being treated.",
    ],
    faqs: [
      {
        q: "What types of veins can be treated?",
        a: "Vein laser treatments are commonly used to address facial veins, broken capillaries, spider veins, and other small visible vascular concerns.",
      },
      {
        q: "How many sessions will I need?",
        a: "The number of treatments varies depending on the size and severity of the veins being treated. Some patients achieve desired results with a single session, while others may benefit from multiple treatments.",
      },
      {
        q: "Is vein laser treatment painful?",
        a: "Most patients tolerate treatment well. Many describe the sensation as a brief snapping or warming feeling during treatment.",
      },
      {
        q: "Is there downtime after vein laser treatment?",
        a: "Downtime is typically minimal. Some patients may experience temporary redness or mild swelling in the treated area.",
      },
      {
        q: "How much does vein laser treatment cost in West Des Moines?",
        a: "Pricing depends on the treatment area and treatment plan. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs vein laser treatments at Aesthetic Collective?",
        a: "All vein laser treatments are performed by experienced providers who customize treatment plans based on your concerns and aesthetic goals.",
      },
    ],
    related: ["laser-genesis", "bbl-photofacial"],
    metaTitle: "Leg & Facial Vein Laser Treatment in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Reduce the appearance of facial veins, spider veins, and visible vessels with vein laser treatment in West Des Moines. Book your consultation today.",
    subhead:
      "Reduce the appearance of visible veins and broken capillaries with advanced laser treatments designed to restore clearer, more even-looking skin.",
    whatIsTitle: "What Is Vein Laser Treatment?",
    whatIs: [
      "Vein laser treatment uses targeted laser energy to treat unwanted visible veins by causing them to gradually fade and be naturally absorbed by the body. This non-surgical treatment is commonly used to address facial veins, spider veins, and other small vascular concerns while preserving the surrounding skin.",
      "Vein laser treatments can improve skin clarity and help patients feel more confident about areas affected by visible blood vessels.",
    ],
    subTreatmentsTitle: "Vein Treatments We Offer",
    subTreatments: [
      { name: "Facial Vein Laser", desc: "Treat visible facial veins, broken capillaries, and redness commonly found around the nose, cheeks, and chin. Facial vein laser treatments help create a more even complexion and reduce the appearance of unwanted vascular concerns." },
      { name: "Leg Vein Laser", desc: "Reduce the appearance of small spider veins and visible vessels on the legs. Laser treatment can improve the appearance of treated areas without the need for surgery." },
    ],
    benefitsTitle: "Benefits of Vein Laser Treatment",
    whyChooseTitle: "Why Choose Aesthetic Collective for Vein Laser in West Des Moines?",
    whyChoose: [
      "Our experienced providers use advanced laser technology and personalized treatment planning to address vascular concerns safely and effectively. Every treatment plan is customized to your skin type, concerns, and desired outcomes.",
    ],
    pricing: [
      "Vein laser treatment pricing varies depending on the treatment area, number of veins being treated, and the number of sessions recommended. During your complimentary consultation, we'll provide transparent pricing and personalized recommendations.",
    ],
    hubBlurb:
      "Targeted laser treatment to reduce the appearance of visible veins and broken capillaries on the face and legs.",
    catBlurb:
      "Reduce the appearance of visible veins, broken capillaries, and vascular concerns with targeted laser treatments.",
    ctaHeading: "Book Your Vein Laser Appointment in West Des Moines",
    ctaSub:
      "Ready to reduce visible veins and restore clearer-looking skin? Schedule your complimentary consultation today and learn how vein laser treatment can help you achieve your goals.",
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
        q: "How much does a custom facial cost in West Des Moines?",
        a: "Pricing varies depending on the treatment selected. You'll receive personalized recommendations during your consultation.",
      },
      {
        q: "Who performs custom facials at Aesthetic Collective?",
        a: "Custom facials are performed by licensed estheticians who tailor every treatment to your skin type and goals.",
      },
    ],
    related: ["medical-microneedling", "dermaplaning", "laser-genesis"],
    metaTitle: "Custom Facials in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Refresh and revitalize your skin with custom facials in West Des Moines. Personalized treatments for healthy, radiant skin. Book today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Custom Facials in West Des Moines?",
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
    ctaHeading: "Book Your Custom Facial Appointment in West Des Moines",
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
        q: "How much does a DiamondGlow Facial cost in West Des Moines?",
        a: "Pricing varies depending on your treatment plan. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs DiamondGlow treatments at Aesthetic Collective?",
        a: "DiamondGlow treatments are performed by experienced skincare professionals who tailor every treatment to your skin's needs.",
      },
    ],
    related: ["custom-facials", "dermaplaning", "medical-microneedling"],
    metaTitle: "DiamondGlow Facial in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Reveal brighter, smoother skin with a DiamondGlow Facial in West Des Moines. Exfoliate, extract, and infuse in one treatment. Book today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for DiamondGlow Facial in West Des Moines?",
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
    ctaHeading: "Book Your DiamondGlow Facial Appointment in West Des Moines",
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
        q: "How much does Medical Microneedling cost in West Des Moines?",
        a: "Pricing depends on the treatment plan and number of sessions recommended. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs Medical Microneedling at Aesthetic Collective?",
        a: "Medical Microneedling treatments are performed by experienced providers who customize every treatment plan based on your skin concerns and goals.",
      },
    ],
    related: ["rejuvenation-therapies", "custom-facials", "bbl-photofacial"],
    metaTitle: "Medical Microneedling in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Enhance skin renewal with Medical Microneedling featuring VAMP and PDRN in West Des Moines. Book your consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Medical Microneedling in West Des Moines?",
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
    ctaHeading: "Book Your Medical Microneedling Appointment in West Des Moines",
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
        q: "How much does dermaplaning cost in West Des Moines?",
        a: "Pricing varies based on your treatment plan and any additional services. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who performs dermaplaning at Aesthetic Collective?",
        a: "Dermaplaning treatments are performed by experienced skincare professionals who tailor every treatment to your skin's needs and goals.",
      },
    ],
    related: ["custom-facials", "medical-microneedling", "laser-genesis"],
    metaTitle: "Dermaplaning in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Reveal smoother, brighter skin with dermaplaning in West Des Moines. Remove peach fuzz and dead skin for an instant glow. Book today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Dermaplaning in West Des Moines?",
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
    ctaHeading: "Book Your Dermaplaning Appointment in West Des Moines",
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
        q: "How much does hormone therapy cost in West Des Moines?",
        a: "Pricing depends on laboratory testing, treatment recommendations, and ongoing monitoring. You'll receive a personalized treatment plan and quote during your consultation.",
      },
      {
        q: "Who oversees hormone therapy treatment?",
        a: "Hormone therapy is overseen by qualified medical providers who monitor your progress and adjust treatment recommendations as needed.",
      },
    ],
    related: ["weight-loss"],
    metaTitle: "Hormone Therapy in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Personalized hormone therapy in West Des Moines designed to support energy, wellness, and overall quality of life. Book your consultation today.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Hormone Therapy in West Des Moines?",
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
    ctaHeading: "Book Your Hormone Replacement Therapy Consultation in West Des Moines",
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
        q: "How much does medical weight loss cost in West Des Moines?",
        a: "Pricing depends on the treatment plan, services provided, and whether medications are included. You'll receive a personalized quote during your consultation.",
      },
      {
        q: "Who oversees the medical weight loss program?",
        a: "Medical weight loss programs are overseen by qualified healthcare providers who monitor progress and adjust recommendations as needed.",
      },
    ],
    related: ["hormone-therapy"],
    metaTitle: "Medical Weight Loss in West Des Moines, IA | Aesthetic Collective",
    metaDescription:
      "Achieve your health goals with a personalized medical weight loss program in West Des Moines. Physician-guided support and treatment options available.",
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
    whyChooseTitle: "Why Choose Aesthetic Collective for Medical Weight Loss in West Des Moines?",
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
    ctaHeading: "Book Your Medical Weight Loss Consultation in West Des Moines",
    ctaSub:
      "If you're ready for a personalized, physician-guided approach to weight management, our team can help you develop a plan designed around your goals and long-term success.",
  },
];

export const SERVICE_BY_SLUG: Record<string, Service> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
);
export const servicesInCat = (slug: string) => SERVICES.filter((s) => s.cat === slug);
export const catBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export type Location = {
  slug: string;
  name: string;
  drive: string;
  blurb: string;
  /** Real, landmark-based drive description from this suburb to the clinic. */
  route: string;
  /** Recognizable neighborhoods / landmarks in this suburb (local relevance). */
  neighborhoods: string[];
  /** A unique opening paragraph for this suburb (no shared boilerplate). */
  localIntro: string;
  /** Area-specific client testimonial. */
  testimonial: { quote: string; author: string };
  // ---- Brief-sourced content (Phase 2). ----
  metaTitle?: string;
  metaDescription?: string;
  /** "Why Clients From <X> Choose Aesthetic Collective" paragraphs. */
  whyChoose?: string[];
  /** "Popular Treatments for <X> Clients" paragraphs. */
  popularTreatments?: string[];
  /** Location FAQs (visible + FAQPage schema). */
  faqs?: FAQ[];
};

export const LOCATIONS: Location[] = [
  {
    slug: "clive",
    name: "Clive",
    drive: "about 9 minutes",
    blurb:
      "Just minutes from Clive, our West Des Moines med spa is the trusted choice for Botox, fillers, laser and facials.",
    route:
      "From Clive it's a straight shot south down 8th Street or University Avenue to Westown Parkway — roughly five miles, about nine minutes, with free parking right at our door just off I-80 and Jordan Creek Parkway.",
    neighborhoods: [
      "Country Club Glen",
      "Berkshire",
      "the Clive Greenbelt Trail corridor",
      "Campbell Recreation Area",
    ],
    localIntro:
      "Clive sits right on our doorstep, so it's no surprise so many of our regulars come from along Hickman Road and the Greenbelt. For a town that values its trails, parks and tucked-away neighborhoods, a quick, low-key visit for Botox or a facial fits the lifestyle — no highway, no hassle.",
    testimonial: {
      quote:
        "I'm five minutes up the road in Clive, so I can pop in on my lunch break for a quick tox appointment and be back at my desk. The nurses never rush me and my results look like me, just refreshed.",
      author: "Megan R., Clive",
    },
    metaTitle: "Med Spa Near Clive, IA | Aesthetic Collective",
    metaDescription:
      "Visit our med spa near Clive for Botox, fillers, laser treatments, facials, and wellness services by expert nurse injectors.",
    whyChoose: [
      "Just minutes from Clive, Aesthetic Collective makes it easy to access expert aesthetic care without a long drive. Our West Des Moines med spa is trusted by clients seeking natural-looking results delivered by ICU-trained nurses and nurse practitioners.",
      "From wrinkle relaxers and fillers to laser treatments and wellness services, every treatment plan is personalized to your goals, facial anatomy, and lifestyle. It's experienced, nurse-led care that's close to home.",
    ],
    popularTreatments: [
      "Clients from Clive visit us for a wide range of aesthetic and wellness treatments designed to help them look and feel their best. Popular services include Botox, Dysport, and Xeomin to soften expression lines, dermal fillers and lip fillers for facial balance and volume, advanced laser treatments for skin rejuvenation, customized facials, and wellness services such as medical weight loss and hormone optimization.",
      "Whether you're maintaining your results or visiting for the first time, your treatment plan is tailored specifically to you.",
    ],
    faqs: [
      {
        q: "How far is Aesthetic Collective from Clive?",
        a: "Our West Des Moines office is approximately five miles from Clive, with a typical drive time of around nine minutes.",
      },
      {
        q: "Do I need a consultation before treatment?",
        a: "Yes. Every new patient receives a consultation so we can discuss your goals, review your medical history, and recommend the most appropriate treatment plan.",
      },
      {
        q: "What services are most popular?",
        a: "Many Clive clients visit us for Botox, Dysport, Xeomin, dermal fillers, lip fillers, laser skin treatments, facials, and wellness services such as medical weight loss.",
      },
      {
        q: "Is parking available?",
        a: "Yes. We offer complimentary parking directly outside our West Des Moines office.",
      },
    ],
  },
  {
    slug: "waukee",
    name: "Waukee",
    drive: "about 12 minutes",
    blurb:
      "Waukee clients love the short drive to expert, nurse-led injectables and advanced skin treatments.",
    route:
      "From Waukee, take Hickman Road or hop on I-80 east and exit at Jordan Creek Parkway — about twelve minutes door to door from the Alice's Road and Kettlestone area.",
    neighborhoods: [
      "Kettlestone",
      "Waukee Town Center",
      "Glynn Village",
      "the Alice's Road corridor",
    ],
    localIntro:
      "Waukee is one of the fastest-growing communities in Iowa, and we see a lot of busy Kettlestone and Town Center families who want expert care close to home. The drive over on I-80 is quick, and it's worth it to have ICU-trained injectors rather than settling for whoever's nearest.",
    testimonial: {
      quote:
        "We moved to Kettlestone last year and I was nervous about finding a new injector. Aesthetic Collective is an easy drive on 80 and honestly better than the place I left. Worth every minute.",
      author: "Lauren S., Waukee",
    },
    metaTitle: "Med Spa Near Waukee, IA | Aesthetic Collective",
    metaDescription:
      "Visit our med spa near Waukee for Botox, fillers, laser treatments, facials, and wellness services by expert nurse injectors.",
    whyChoose: [
      "A short drive from Waukee, Aesthetic Collective offers advanced aesthetic treatments in a welcoming, nurse-led environment. Many clients make the quick trip to our West Des Moines med spa for experienced injectors, personalized care, and natural-looking results.",
      "Every treatment is performed by ICU-trained nurses and nurse practitioners who take the time to understand your goals and create a plan tailored to your features. From first consultations to long-term maintenance, we're committed to helping you look refreshed and feel confident.",
    ],
    popularTreatments: [
      "Waukee clients visit us for a full range of aesthetic and wellness services, including Botox, Dysport, and Xeomin to reduce expression lines, dermal fillers and lip fillers to restore volume, and advanced laser treatments to improve skin tone and texture. We also offer customized facials, skin rejuvenation therapies, medical weight loss, and hormone optimization.",
      "Whether you're focused on prevention, rejuvenation, or overall wellness, your treatment plan is customized to your goals.",
    ],
    faqs: [
      {
        q: "How far is Aesthetic Collective from Waukee?",
        a: "Our West Des Moines med spa is approximately 12 minutes from central Waukee, making it an easy trip for aesthetic and wellness treatments.",
      },
      {
        q: "Do I need a consultation before treatment?",
        a: "Yes. Every new patient begins with a consultation so we can understand your goals, review your medical history, and recommend the most appropriate treatment plan.",
      },
      {
        q: "What services are most popular?",
        a: "Popular treatments include Botox, Dysport, Xeomin, dermal fillers, lip fillers, laser skin treatments, facials, and wellness services such as medical weight loss.",
      },
      {
        q: "Is parking available?",
        a: "Yes. Complimentary parking is available directly outside our West Des Moines office.",
      },
    ],
  },
  {
    slug: "urbandale",
    name: "Urbandale",
    drive: "about 13 minutes",
    blurb:
      "Serving Urbandale with safety-first aesthetic medicine — from neuromodulators to laser and skincare.",
    route:
      "From Urbandale, drop down I-35/80 or come south on Hickman and you'll reach Westown Parkway in about thirteen minutes — convenient whether you're coming from near Living History Farms or the Douglas Avenue side.",
    neighborhoods: [
      "Walker Johnston Park",
      "Living History Farms",
      "Charles Gabus Memorial Tree Park",
      "the Douglas Avenue corridor",
    ],
    localIntro:
      "Urbandale clients tell us they appreciate a med spa that feels calm and clinical rather than rushed. Whether you're coming from the neighborhoods near Walker Johnston Park or running errands by Living History Farms, our West Des Moines suite is an easy hop down the interstate.",
    testimonial: {
      quote:
        "I've lived in Urbandale for fifteen years and tried a few places around the metro. This is the first one where I actually trust the person holding the needle. The drive down 35/80 is nothing.",
      author: "Christine M., Urbandale",
    },
    metaTitle: "Med Spa Near Urbandale, IA | Aesthetic Collective",
    metaDescription:
      "Visit our med spa near Urbandale for Botox, fillers, laser treatments, facials, and wellness services by expert nurse injectors.",
    whyChoose: [
      "Just a short drive from Urbandale, Aesthetic Collective provides expert aesthetic care in a comfortable, nurse-led setting. Clients choose our West Des Moines med spa for personalized treatments, experienced injectors, and natural-looking results that enhance rather than change their appearance.",
      "Every treatment is performed by ICU-trained nurses and nurse practitioners who prioritize safety, precision, and individualized care. Whether you're new to aesthetics or maintaining long-term results, we're here to help you achieve your goals with confidence.",
    ],
    popularTreatments: [
      "Urbandale clients visit us for Botox, Dysport, and Xeomin to soften expression lines, dermal fillers and lip fillers to restore facial balance, and advanced laser treatments that improve skin tone and texture. We also offer customized facials, skin rejuvenation therapies, medical weight loss, and hormone optimization.",
      "Every treatment plan is tailored to your concerns, helping you achieve refreshed, natural-looking results.",
    ],
    faqs: [
      {
        q: "How far is Aesthetic Collective from Urbandale?",
        a: "Our West Des Moines med spa is approximately 13 minutes from Urbandale, making it convenient for appointments before or after work or while running errands.",
      },
      {
        q: "Do I need a consultation before treatment?",
        a: "Yes. Every new patient receives a consultation to discuss their goals, review their medical history, and create a personalized treatment plan.",
      },
      {
        q: "What services are most popular?",
        a: "Many Urbandale clients visit us for Botox, Dysport, Xeomin, dermal fillers, lip fillers, laser skin treatments, facials, and wellness services including medical weight loss.",
      },
      {
        q: "Is parking available?",
        a: "Yes. Complimentary parking is available directly outside our West Des Moines office.",
      },
    ],
  },
  {
    slug: "johnston",
    name: "Johnston",
    drive: "about 16 minutes",
    blurb:
      "A quick trip from Johnston for personalized, natural-looking results from ICU-trained injectors.",
    route:
      "From Johnston, take Merle Hay Road to I-35/80 and head west to the Jordan Creek Parkway exit — about sixteen minutes from the Johnston Town Center and Terra Park area to our Westown Parkway suite.",
    neighborhoods: [
      "Johnston Town Center",
      "Terra Park",
      "the Merle Hay Road gateway",
      "Green Meadows",
    ],
    localIntro:
      "Johnston families juggle a lot, so we make visits efficient — come down from the Town Center or Terra Park area, get expert injectables or a custom facial, and be home before the next thing on the calendar. The interstate connection makes it a genuinely short trip.",
    testimonial: {
      quote:
        "Between kids' activities at Terra Park and work, I don't have time to waste. I book online, the team is ready when I arrive, and the results last. Easily worth the drive from Johnston.",
      author: "Bethany K., Johnston",
    },
    metaTitle: "Med Spa Near Johnston, IA | Aesthetic Collective",
    metaDescription:
      "Visit our med spa near Johnston for Botox, fillers, laser treatments, facials, and wellness services by expert nurse injectors.",
    whyChoose: [
      "Johnston clients choose Aesthetic Collective for expert, nurse-led aesthetic care that's only a short drive away. Our West Des Moines med spa combines advanced treatments with personalized care, helping you achieve natural-looking results in a comfortable, welcoming environment.",
      "Every treatment is performed by ICU-trained nurses and nurse practitioners who create customized plans based on your goals, facial anatomy, and lifestyle. Whether you're interested in preventative care or full facial rejuvenation, you'll receive thoughtful recommendations and exceptional care.",
    ],
    popularTreatments: [
      "Many Johnston clients visit us for Botox, Dysport, and Xeomin to smooth expression lines, dermal fillers and lip fillers to restore volume and balance, and advanced laser treatments to improve skin quality. We also offer customized facials, skin rejuvenation therapies, medical weight loss, and hormone optimization.",
      "Your treatment plan is designed specifically for you, with a focus on subtle, refreshed results that complement your natural features.",
    ],
    faqs: [
      {
        q: "How far is Aesthetic Collective from Johnston?",
        a: "Our West Des Moines med spa is approximately 16 minutes from Johnston, making it an easy drive for aesthetic and wellness treatments.",
      },
      {
        q: "Do I need a consultation before treatment?",
        a: "Yes. Every new patient starts with a consultation so we can understand your goals, review your medical history, and recommend the best treatment options.",
      },
      {
        q: "What services are most popular?",
        a: "Popular treatments include Botox, Dysport, Xeomin, dermal fillers, lip fillers, laser skin rejuvenation, facials, and wellness services such as medical weight loss.",
      },
      {
        q: "Is parking available?",
        a: "Yes. Complimentary parking is available directly outside our West Des Moines office.",
      },
    ],
  },
  {
    slug: "ankeny",
    name: "Ankeny",
    drive: "about 22 minutes",
    blurb:
      "Worth the drive from Ankeny: discerning clients choose Aesthetic Collective for precision and care.",
    route:
      "From Ankeny, I-35 south connects straight to I-80 west and the Jordan Creek Parkway exit — roughly twenty-two minutes from Prairie Trail to our Westown Parkway door.",
    neighborhoods: [
      "Prairie Trail",
      "The District",
      "Deer Creek",
      "Ankeny's trail network",
    ],
    localIntro:
      "Ankeny has grown its own thriving scene around Prairie Trail and The District, but for nurse-led, safety-first aesthetics our Ankeny clients happily make the straight run down I-35. When it's your face, the right injector matters more than the closest one.",
    testimonial: {
      quote:
        "I looked closer to home in Ankeny but kept hearing about Aesthetic Collective. The drive down 35 is easy and the care is a different level — natural results and zero pressure. I won't go anywhere else.",
      author: "Hannah T., Ankeny",
    },
    metaTitle: "Med Spa Near Ankeny, IA | Aesthetic Collective",
    metaDescription:
      "Visit our med spa near Ankeny for Botox, fillers, laser treatments, facials, and wellness services by expert nurse injectors.",
    whyChoose: [
      "Many Ankeny clients make the short drive to Aesthetic Collective because experience matters when it comes to aesthetic treatments. Our West Des Moines med spa is known for personalized care, natural-looking results, and treatments performed exclusively by ICU-trained nurses and nurse practitioners.",
      "Rather than taking a one-size-fits-all approach, we create customized treatment plans designed around your facial anatomy, goals, and long-term results. It's expert care that's worth the drive.",
    ],
    popularTreatments: [
      "Clients from Ankeny trust us for Botox, Dysport, and Xeomin to soften fine lines, dermal fillers and lip fillers to restore volume and enhance facial balance, and advanced laser treatments for healthier, more radiant skin. We also offer customized facials, skin rejuvenation therapies, medical weight loss, and hormone optimization.",
      "Whether you're maintaining your appearance or addressing specific concerns, every treatment is tailored to help you look refreshed and confident.",
    ],
    faqs: [
      {
        q: "How far is Aesthetic Collective from Ankeny?",
        a: "Our West Des Moines med spa is about a 22-minute drive from central Ankeny via I-35 and I-80.",
      },
      {
        q: "Do I need a consultation before treatment?",
        a: "Yes. Every new patient begins with a consultation to discuss their goals, review their medical history, and receive personalized treatment recommendations.",
      },
      {
        q: "What services are most popular?",
        a: "Many Ankeny clients visit us for Botox, Dysport, Xeomin, dermal fillers, lip fillers, laser skin rejuvenation, facials, and wellness services including medical weight loss.",
      },
      {
        q: "Is parking available?",
        a: "Yes. Complimentary parking is available directly outside our West Des Moines office.",
      },
    ],
  },
];

export const locationBySlug = (slug: string) => LOCATIONS.find((l) => l.slug === slug);

export const FAQS: FAQ[] = [
  {
    q: "Where is Aesthetic Collective located?",
    a: "We're at 6750 Westown Parkway, Suite 110, West Des Moines, IA 50266 — convenient to Clive, Waukee, Urbandale, Johnston and the greater Des Moines metro.",
  },
  {
    q: "Who performs the treatments?",
    a: "Our injectors are ICU-trained nurses and advanced-trained nurse practitioners, led by Dr. Darya Hansen, DNP, ARNP. Knowing who is holding the needle matters — and ours are among the most qualified in Iowa.",
  },
  {
    q: "Is the consultation free?",
    a: "Yes — consultations at our West Des Moines studio are always complimentary. We'll map out a personalized plan and transparent pricing before you commit to anything.",
  },
  {
    q: "How much does Botox cost?",
    a: "Botox starts at $12 per unit at our West Des Moines studio; your total depends on the areas treated and the units you need. Your injector gives you an exact quote at your complimentary consultation — no pressure, no surprises.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes — pay over time with Cherry, Affirm, or Klarna, and ask us about gift cards and our referral program.",
  },
  {
    q: "How do I book?",
    a: "Book online through Boulevard, or call or text us at (515) 220-1838.",
  },
];

// Homepage FAQ — the brief's 10 homepage questions (FAQPage schema + visible
// accordion both render from this single source so they can't drift). Text
// follows the brief, with two project decisions applied:
//   • hormone answer is reworded price-free (no "$249/month") per the locked
//     price-free decision;
//   • TRL laser / Forever Clear BBL stay in copy as plain text per "follow the
//     brief on the main site" (D1) — they have no pages, so no links.
export const HOME_FAQS: FAQ[] = [
  {
    q: "What is a med spa?",
    a: "A med spa sits between a day spa and a medical clinic. Unlike a traditional spa, treatments like injectables and laser therapy are performed under medical supervision by licensed providers. At Aesthetic Collective, that means every treatment is backed by clinical training, not just cosmetic technique.",
  },
  {
    q: "What makes Aesthetic Collective different from other med spas in West Des Moines?",
    a: "Most med spas rely on aestheticians or standard-trained RNs to perform injectable treatments. At Aesthetic Collective, every injector is an ICU-trained nurse or advanced nurse practitioner. That means emergency clinical training comes standard, not as an exception, so you're in the hands of someone trained to recognize and respond to complications before they happen.",
  },
  {
    q: "How much does Botox cost in West Des Moines?",
    a: "Pricing depends on the treatment area and how many units are needed to achieve your goals. Because everyone's anatomy and dosing needs are different, we recommend a free consultation for an accurate, personalized quote.",
  },
  {
    q: "Who performs the injections at Aesthetic Collective?",
    a: "All injectable treatments are performed by ICU-trained registered nurses and advanced nurse practitioners, supervised by Dr. Darya Hansen, DNP, ARNP. We don't use aestheticians for injectable treatments.",
  },
  {
    q: "Do I need a consultation before booking a treatment?",
    a: "A free consultation is available and recommended, especially if you're new to Aesthetic Collective. It gives you a chance to discuss your goals and get a personalized plan before committing to anything. Some treatments can also be booked directly if you already know what you're looking for.",
  },
  {
    q: "What injectable treatments do you offer?",
    a: "We offer Botox, Jeuveau, Xeomin, Daxxify, and Dysport for wrinkle relaxation, along with dermal fillers, biostimulators, and PRF.",
  },
  {
    q: "Do you offer laser treatments?",
    a: "Yes. Our laser and skin health treatments include BBL, Halo, Moxi, Laser Genesis, laser hair removal, leg and facial vein laser, TRL laser, Forever Clear BBL, and nano/micro laser peels.",
  },
  {
    q: "Do you offer hormone replacement therapy?",
    a: "Yes. We offer both hormone therapy and medical weight loss treatment under our Functional Medicine services, with personalized hormone programs tailored to your labs and goals.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. We partner with Cherry to offer flexible payment plans, so cost doesn't have to be a barrier to multi-session treatments.",
  },
  {
    q: "Where are you located?",
    a: "We're located at 6750 Westown Parkway, Suite 110, West Des Moines, IA 50266, near Jordan Creek Town Center.",
  },
];

export type Review = { name: string; text: string; service: string };

export const REVIEWS: Review[] = [
  {
    name: "Carly W.",
    text: "I've been seeing Darya for years. She has given me serious results from Botox to fillers to laser treatments but also keeps it natural. This has become a one-stop shop for me — the environment is unmatched.",
    service: "Botox · Filler · Laser",
  },
  {
    name: "Teresa W.",
    text: "As I'm approaching 50 I was nervous about Botox, especially as a Black woman — I wanted it to still look natural and like me. Madi educated me and it worked beautifully. Refreshed, and still like me, just better.",
    service: "Botox",
  },
  {
    name: "Jessie R.",
    text: "I had a custom facial with Abby and cannot say enough great things. She listened to my concerns and we talked through a plan to reach my skin goals. Relaxing, thoughtful and so personalized.",
    service: "Custom Facial",
  },
  {
    name: "Julia W.",
    text: "Best experience at Aesthetic Collective! Diana does the BEST lip filler. So happy with my results!",
    service: "Lip Filler",
  },
  {
    name: "Sherry V.",
    text: "I've had laser treatments and filler done here for several years. Wonderful, knowledgeable staff that take the time to explain the goals and follow up after. Highly recommend!",
    service: "Laser · Filler",
  },
  {
    name: "Kristyn E.",
    text: "My favorite is Madi. The first place I've been where I haven't had ANY bruising after injections. 100% going to be a lifetime customer.",
    service: "Botox",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  img: string;
  excerpt: string;
  cat: string;
  /** Publish date (ISO YYYY-MM-DD). Shown on the page and used as schema datePublished. */
  date: string;
};

export const POSTS: BlogPost[] = [
  {
    slug: "what-is-botox",
    title: "What Is Botox? Ingredients, How It Works & What to Expect",
    img: PROVIDER.botoxForehead,
    excerpt:
      "What is Botox actually made of, how does it work, and what happens after injection? A clear, no-fluff breakdown before you book.",
    cat: "Injectables",
    date: "2026-08-05",
  },
  {
    slug: "how-does-botox-work",
    title: "How Does Botox Work? Mechanism, Timeline & What It Feels Like",
    img: PROVIDER.foreheadInjection,
    excerpt:
      "How Botox actually blocks nerve signals, what it does to your face muscle by muscle, and what the injection really feels like.",
    cat: "Injectables",
    date: "2026-08-05",
  },
  {
    slug: "how-much-does-botox-cost-in-des-moines",
    title: "How Much Does Botox Cost in Des Moines?",
    img: PROVIDER.injecting1,
    excerpt:
      "A clear breakdown of Botox pricing in the Des Moines metro: per-unit costs, typical treatment totals, and how to budget.",
    cat: "Injectables",
    date: "2026-06-07",
  },
  {
    slug: "botox-vs-dysport",
    title: "Botox vs. Dysport: Which Is Right for You?",
    img: PROVIDER.injecting2,
    excerpt:
      "Both relax wrinkles beautifully: here's how they differ in onset, spread and longevity.",
    cat: "Injectables",
    date: "2026-06-07",
  },
  {
    slug: "laser-hair-removal-vs-waxing",
    title: "Laser Hair Removal vs. Waxing: Which Lasts Longer?",
    img: TREATMENT.laserHairRemoval,
    excerpt:
      "Waxing buys you weeks; laser targets the follicle itself. How each works, what sessions feel like, and the long-term math compared.",
    cat: "Laser Treatments",
    date: "2026-10-06",
  },
  {
    slug: "how-long-do-fillers-last",
    title: "How Long Do Fillers Last? Duration by Area & Type",
    img: PROVIDER.injecting4,
    excerpt:
      "How long dermal fillers really last in the lips, cheeks, jawline, and under-eyes — typical timelines by area and filler type, and what makes results fade faster.",
    cat: "Injectables",
    date: "2026-10-12",
  },
  {
    slug: "moxi-laser-before-and-after",
    title: "Moxi Laser Before and After: Downtime, Results & Timeline",
    img: TREATMENT.moxi,
    excerpt:
      "What Moxi laser looks like before, during, and after treatment: how to prep, what a session feels like, downtime day by day, and when brighter, smoother skin typically shows up.",
    cat: "Laser Treatments",
    date: "2026-10-26",
  },
  {
    slug: "low-estrogen-symptoms",
    title: "Low Estrogen Symptoms: Signs, Causes & What Can Help",
    img: TREATMENT.regenerative,
    excerpt:
      "Fatigue, night sweats, brain fog, and weight changes are easy to mistake for normal aging. The low estrogen symptoms worth testing for, what causes them, and how medically supervised hormone therapy can help.",
    cat: "Functional Medicine",
    date: "2026-11-02",
  },
  {
    slug: "baby-botox",
    title: "Baby Botox: What It Is, What Age to Start & Results",
    img: PROVIDER.consult,
    excerpt:
      "Baby Botox uses smaller doses of the same FDA-approved wrinkle relaxers for subtle softening that keeps your expressions. What micro-dosing is, what age to start, and what a first appointment involves.",
    cat: "Injectables",
    date: "2026-11-09",
  },
  {
    slug: "does-laser-hair-removal-hurt",
    title: "Does Laser Hair Removal Hurt? Pain Scale & What to Expect",
    img: TREATMENT.laserHairRemoval,
    excerpt:
      "The honest answer on laser hair removal pain: what each pulse feels like, which areas sting most, what makes sessions easier, and what your first appointment involves.",
    cat: "Laser Treatments",
    date: "2026-11-16",
  },
  {
    slug: "chin-and-jawline-filler",
    title: "Chin & Jawline Filler: Before and After, What to Expect",
    img: PROVIDER.syringePrep,
    excerpt:
      "How chin filler and jawline filler define the lower face without surgery: what each area addresses, what a first appointment involves, what results look like, and how long they typically last.",
    cat: "Injectables",
    date: "2026-11-23",
  },
  {
    slug: "lower-face-botox",
    title: "Lower Face Botox: Enhance Contours & Reduce Wrinkles",
    img: PROVIDER.perioralInjection,
    excerpt:
      "Discover the benefits of lower face Botox treatments, including Botox for jowls and chin. Learn about its role in facial contouring, wrinkle reduction, and lip flip.",
    cat: "Injectables",
    date: "2026-11-25",
  },
  {
    slug: "best-med-spa-west-des-moines",
    title: "How to Choose the Best Med Spa in West Des Moines",
    img: INTERIOR.waitingMoxi,
    excerpt:
      "What to look for: provider credentials, safety, reviews — when choosing where to get treatments.",
    cat: "Guide",
    date: "2026-06-07",
  },
  {
    slug: "microneedling-vs-bbl",
    title: "Microneedling vs. BBL: Which Should You Try First?",
    img: PRODUCT.moxiGraphic,
    excerpt:
      "Texture and scars, or tone and sun damage? Here's how to decide — and why many clients do both.",
    cat: "Skincare",
    date: "2026-06-07",
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

// ---- Team (injectors, providers, estheticians, operations) ----
// Photos are name-matched to each person's Cloudinary headshot. Bios are
// written in-brand from each provider's credentials, experience and specialties.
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

export const TEAM: TeamMember[] = [
  {
    slug: "darya-hansen",
    name: "Darya Hansen",
    credentials: "DNP, ARNP",
    role: "Founder",
    group: "Leadership",
    note: "Not taking new patients",
    photo: TEAM_PHOTO.darya,
    instagram: "https://www.instagram.com/injectionsbydarya/",
    bio: "Darya founded Aesthetic Collective to hold medical aesthetics to true medical standards. Her career began in the ICU, where patient safety came first, before she moved into aesthetics and plastic surgery. That foundation shapes everything here — a facial-balancing, conservative approach built on clinical excellence and natural-looking results.",
    tags: ["Botox", "Dermal Fillers", "Facial Balancing"],
  },
  {
    slug: "madi-officer",
    name: "Madi Officer",
    credentials: "RN",
    role: "Aesthetic Injector",
    group: "Injectors",
    photo: TEAM_PHOTO.madi,
    instagram: "https://www.instagram.com/madicaesthetics/",
    bio: "Madi pairs 8+ years of adult critical-care nursing with years of aesthetic injecting. Clients love her natural, no-bruise results across Botox, dermal fillers, laser and medical-grade skincare.",
    tags: ["Botox", "Dermal Fillers", "Lasers", "Skincare"],
  },
  {
    slug: "amanda-blunck",
    name: "Amanda Blunck",
    credentials: "RN",
    role: "Aesthetic Injector",
    group: "Injectors",
    photo: TEAM_PHOTO.amanda,
    instagram: "https://www.instagram.com/injectoramanda_/",
    bio: "With 7 years in aesthetic medicine and a background spanning NICU, postpartum and the cosmetics industry, Amanda is passionate about bioregenerative treatments. She offers Sculptra, PRF, neuromodulators, fillers, microneedling and laser services.",
    tags: ["Sculptra", "Regenerative", "Botox", "Fillers"],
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
    slug: "morgan-halbur",
    name: "Morgan Halbur",
    credentials: "ARNP",
    role: "Nurse Practitioner Injector",
    group: "Injectors",
    photo: TEAM_PHOTO.morgan,
    instagram: "https://www.instagram.com/floaestheticsiowa/",
    bio: "Dual board-certified nurse practitioner Morgan has trained extensively in aesthetics since 2019, with a focus on facial balancing and natural results. She offers injectables, medical weight loss, skincare and laser treatments.",
    tags: ["Facial Balancing", "Injectables", "Weight Loss", "Laser"],
  },
  {
    slug: "abby-wittrock",
    name: "Abby Wittrock",
    credentials: "LE",
    role: "Licensed Esthetician & Laser Technician",
    group: "Estheticians",
    photo: TEAM_PHOTO.abby,
    instagram: "https://www.instagram.com/iowaskinbyabby/",
    bio: "Originally from Iowa, Abby honed her craft in Dallas before returning to the Midwest. She specializes in acne treatments, microneedling, laser services and maintenance facials that keep skin glowing.",
    tags: ["Acne", "Microneedling", "Laser", "Facials"],
  },
  {
    slug: "madison-werden",
    name: "Madison Werden",
    credentials: "LE",
    role: "Laser Technician",
    group: "Estheticians",
    photo: TEAM_PHOTO.madison,
    instagram: "https://www.instagram.com/estibymadison/",
    bio: "Madison is a licensed Aesthetician with a passion for skincare, beauty, and helping patients feel confident in their skin. With a background as a CNA, she transitioned into aesthetics, graduating from PCI Academy in 2023 and completing advanced laser training at National Laser Institute. She specializes in laser and skin treatments including BBL, skin rejuvenation and resurfacing, laser hair removal, microneedling, Hydrafacials, chemical peels, and dermaplaning.",
    tags: ["BBL", "Laser", "Microneedling", "Hydrafacials"],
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
    slug: "chloe-gustoff",
    name: "Chloe Gustoff",
    credentials: "",
    role: "Director of Operations",
    group: "Operations",
    photo: TEAM_PHOTO.chloe,
    bio: "Chloe brings several years of experience in administration, customer service and team leadership. She enjoys creating a welcoming experience for every guest and helps ensure operations run smoothly.",
    tags: ["Client Experience", "Operations"],
  },
  {
    slug: "sarah-waage",
    name: "Sarah Waage",
    credentials: "",
    role: "Front Desk Coordinator",
    group: "Operations",
    photo: TEAM_PHOTO.sarah,
    bio: "Sarah is the friendly face who welcomes you to Aesthetic Collective. With a background in cosmetic-dental and SaaS operations, she's passionate about creating a welcoming, effortless experience for every client from the moment you walk in.",
    tags: ["Client Experience", "Operations"],
  },
  {
    slug: "sylena-blanchard",
    name: "Sylena Blanchard",
    credentials: "MSN, ARNP, ACNPC-AG",
    role: "Medical Director",
    group: "Leadership",
    photo: TEAM_PHOTO.sylena,
    bio: "Sylena is a critical-care nurse practitioner with deep experience caring for high-acuity patients. She brings that same evidence-based rigor and attention to safety to every aesthetic plan, ensuring care is as thoughtful as it is beautiful.",
    tags: ["Injectables", "Patient Safety", "Evidence-Based Care"],
  },
];

export const teamBySlug = (slug: string) => TEAM.find((t) => t.slug === slug);

/**
 * Medical reviewer shown on every service page ("Medically reviewed by …")
 * and the shared content last-reviewed date. Update the date whenever the
 * service copy is materially revised. NOTE: confirm the named reviewer with
 * the practice before changing — this is a public clinical-accountability
 * statement, not decoration.
 */
export const MEDICAL_REVIEWER = {
  name: "Sylena Blanchard",
  credentials: "MSN, ARNP, ACNPC-AG",
  role: "Medical Director",
} as const;
export const CONTENT_REVIEWED = "November 2026";

/** The practice's other location — cross-linked in the footer. */
export const OTHER_LOCATIONS = [
  { label: "West Des Moines, IA", href: "/west-des-moines-med-spa", external: false },
  { label: "Plano, TX", href: "https://ac-plano.com", external: true },
] as const;

/* ============================================================
   PPC LANDING PAGES (/lp/*) — registry for the isolated paid-ad
   pages rendered by src/app/(lp)/lp/[slug]. These pages are
   noindex, excluded from the sitemap, and never link to the main
   site (Google Ads healthcare-policy isolation).
   ============================================================ */

export type LandingPage = {
  slug: string;
  /**
   * Which landing-page template to render. "listicle" = the numbered "Top 5"
   * design (ListicleLanding). Omitted = the classic treatment-blocks design.
   */
  design?: "listicle";
  /** Tally form id for this LP's lead form. Omitted = LP_TALLY_FORM_ID. */
  tallyFormId?: string;
  /** The treatment noun used in DKI fallbacks + subhead (e.g. "Botox"). */
  service: string;
  /** Default H1/headline when no ?kw= override is supplied. */
  defaultHeadline: string;
  title: string;
  description: string;
  /** Cloudinary public_id for the OG / link-preview card (padded via cldOg). */
  ogImg: string;
  /** Eyebrow over the "treatment areas" grid / listicle section header. */
  areasEyebrow: string;
  areasTitle: string;
  areasIntro: string;
  /** Numbered benefit cards (classic design only). */
  benefits?: { n: number; title: string; body: string }[];
  /** Fallback "treatment areas" card grid (used when treatmentBlocks is absent). */
  areas?: { name: string; body: string }[];
  /**
   * Optional richer alternative to `areas`: alternating image/video + text
   * content blocks (higher-converting). When present, the LP renders these
   * instead of the `areas` grid. Each block pairs copy with a Cloudinary media.
   * `alt` describes the image; omit it only for true before/after shots (the
   * template falls back to "<title> — before and after …").
   */
  /** In the "listicle" design these are the numbered Top-5 items, in order. */
  treatmentBlocks?: {
    title: string;
    body: string;
    media: { kind: "image" | "video"; id: string; alt?: string };
  }[];
  faqs: FAQ[];
  /** Optional promotional offer shown in the hero + at the lead form. */
  offer?: {
    /** Short badge text, e.g. "New Patient Special". */
    badge: string;
    /** Big offer line, e.g. "$8.99 per unit Botox". */
    headline: string;
    /** Supporting sentence under the headline. */
    sub: string;
    /** Fine print / eligibility + terms (footer + LP terms page). */
    terms: string;
    /** Optional one-line qualifier rendered only beside the form. */
    consentNote?: string;
  };
};

// Tally form ids for landing-page lead forms. The botox LP embeds the
// "Tox Match Quiz – New Patient" form (Iowa workspace). NOTE: marked WIP in
// Tally — finish it there before pointing ads at the page.
export const LP_TALLY_FORM_ID = "PdaWXV";

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "botox",
    service: "Botox",
    defaultHeadline: "Botox in West Des Moines, IA",
    title: "Botox in West Des Moines, IA | Aesthetic Collective",
    description:
      "Natural-looking Botox in West Des Moines by ICU-trained nurses. New patients: $8.99/unit on 50+ units plus a $50 rebate — book your complimentary consultation or call (515) 220-1838.",
    ogImg: "Screenshot_2024-05-20_at_9.35.22_AM_hyobd8", // waiting-lounge wide shot (site OG image)
    areasEyebrow: "Treatment areas",
    areasTitle: "Areas your injector may address",
    areasIntro:
      "Your treatment plan is built around your goals and facial movement during a consultation.",
    benefits: [
      { n: 1, title: "A quick in-office visit", body: "Most wrinkle-relaxer appointments take about 15–30 minutes, so they're easy to fit into your day." },
      { n: 2, title: "A plan built around you", body: "Your injector reviews your goals and natural facial movement to tailor each treatment area." },
      { n: 3, title: "ICU-trained nurse injectors", body: "Treatments are performed by licensed medical professionals with critical-care backgrounds, in a calm clinical setting." },
      { n: 4, title: "Minimal downtime", body: "Most people return to their usual routine the same day. Your injector reviews aftercare with you." },
    ],
    areas: [
      { name: "Forehead lines", body: "The horizontal lines across the forehead that can appear with expression." },
      { name: "Frown lines", body: "The vertical lines between the brows, sometimes called glabellar or “11” lines." },
      { name: "Crow's feet", body: "The fine lines that fan out from the outer corners of the eyes when you smile." },
      { name: "Lip flip", body: "A subtle technique along the upper lip that some patients ask about for lip definition." },
      { name: "Masseter (jaw)", body: "Treatment of the jaw muscles, often discussed for facial slimming or jaw tension." },
    ],
    treatmentBlocks: [
      {
        title: "Forehead lines",
        body: "The horizontal lines that show across the forehead with expression are one of the most-requested wrinkle-relaxer areas. A few precise, conservative units can soften them while keeping your forehead looking natural in motion.",
        media: { kind: "image", id: "west-des-moines-botox-forehead-before-after" },
      },
      {
        title: "A calm, precise appointment",
        body: "Your visit starts with a conversation, not a needle. Your injector maps your natural movement, walks you through the plan and pricing, and the treatment itself takes only minutes — most patients are back to their day right away.",
        media: {
          kind: "image",
          id: "west-des-moines-botox-treatment-forehead",
          alt: "A licensed injector performing a forehead Botox treatment at Aesthetic Collective in West Des Moines, IA",
        },
      },
      {
        title: "More areas patients ask about",
        body: "Frown lines (the “11s”), crow's feet, a lip flip, and masseter (jaw) treatment are popular additions. Your injector reviews what's right for you at your complimentary consultation.",
        media: {
          kind: "image",
          id: "med-spa-consultation-provider-client",
          alt: "A provider reviewing a personalized treatment plan with a client at Aesthetic Collective in West Des Moines, IA",
        },
      },
    ],
    faqs: [
      { q: "How does the $8.99/unit new-patient special work?", a: "New patients get Botox at $8.99 per unit on their first treatment of 50 units or more, plus a $50 rebate. Book your complimentary consultation and your injector will determine the unit count that fits your goals at the visit. It's a one-time offer for new patients only, can't be combined with other offers, and may end at any time." },
      { q: "How much do wrinkle-relaxer treatments cost?", a: "Pricing depends on the areas treated and the amount of product used, which your injector determines during your consultation. We'll review all costs with you before any treatment begins." },
      { q: "Is there any downtime?", a: "Most people return to their usual activities the same day. Your injector will go over aftercare, including a few activities to avoid for a short period afterward." },
      { q: "How do I know if it's right for me?", a: "The best way to find out is a consultation. Your injector reviews your goals, medical history, and facial movement to discuss whether treatment is appropriate for you." },
      { q: "Are wrinkle relaxers safe?", a: "Wrinkle relaxers are administered by licensed medical professionals. As with any medical treatment there are potential risks and side effects, which your provider will review with you beforehand." },
      { q: "What exactly is a “wrinkle relaxer”?", a: "Wrinkle relaxers — sometimes called “tox” or referred to by brand names such as Botox® — are neuromodulators used to temporarily soften the appearance of certain expression lines. Botox® is a registered trademark of its manufacturer." },
    ],
    offer: {
      badge: "New Patient Special",
      headline: "$8.99 per unit Botox",
      sub: "First-time patients — $8.99/unit on 50+ units, plus a $50 rebate. Book your complimentary consultation to claim it.",
      terms:
        "New patients only. $8.99/unit applies to your first Botox treatment of 50 units or more; unit count is determined by your injector at consultation. Includes a $50 new-patient rebate. One-time use, cannot be combined with other offers, and may end at any time. Botox® is a registered trademark of its manufacturer.",
      consentNote:
        "New-patient special: $8.99/unit Botox with a 50-unit minimum, plus a $50 rebate — claimed at your consultation.",
    },
  },
  {
    // Listicle ("Top 5") PPC landing page for the $499 lip filler promotion.
    // Content sourced from the main site's /services/injectables/lip-filler
    // page; lead form is the dedicated Tally form xXk6dJ (Iowa workspace).
    slug: "lip-filler",
    design: "listicle",
    tallyFormId: "xXk6dJ",
    service: "Lip Filler",
    defaultHeadline: "Top 5 Reasons West Des Moines Loves Our Lip Filler",
    title: "$499 Lip Filler in West Des Moines, IA | Aesthetic Collective",
    description:
      "New-patient lip filler special in West Des Moines: $499 for soft, natural-looking lips by ICU-trained nurses. Book your complimentary consultation or call (515) 220-1838.",
    ogImg: "Screenshot_2024-05-20_at_9.35.22_AM_hyobd8", // waiting-lounge wide shot (site OG image)
    areasEyebrow: "The top 5",
    areasTitle: "Why patients pick Aesthetic Collective for lips",
    areasIntro:
      "Five reasons the $499 special is worth claiming — from who does the injecting to results you can see.",
    treatmentBlocks: [
      {
        title: "Results that still look like you",
        body: "Our philosophy is enhance, not overwhelm. Your injector works with your natural lip shape, symmetry, and facial balance — subtle hydration, definition, and volume that moves naturally when you talk and smile.",
        media: { kind: "image", id: "west-des-moines-lip-filler-before-after-2" },
      },
      {
        title: "ICU-trained nurses do the injecting",
        body: "Your lips are treated by licensed medical injectors with critical-care backgrounds — steady hands, conservative dosing, and a clinical standard for safety most med spas can't match.",
        media: {
          kind: "image",
          id: "west-des-moines-lip-filler-treatment-14",
          alt: "A licensed injector performing a lip filler treatment at Aesthetic Collective in West Des Moines, IA",
        },
      },
      {
        title: "Comfort is built into every visit",
        body: "A topical numbing agent goes on before treatment, and most fillers contain lidocaine, so the appointment stays comfortable from start to finish. Most patients are in and out within the hour.",
        media: {
          kind: "image",
          id: "west-des-moines-lip-filler-treatment-16",
          alt: "A provider applying numbing cream before a lip filler treatment at Aesthetic Collective in West Des Moines, IA",
        },
      },
      {
        title: "Buildable — and reversible",
        body: "We use hyaluronic-acid fillers that can be built gradually across visits and dissolved if you ever change your mind. Start conservative, add more only if you want it.",
        media: { kind: "image", id: "west-des-moines-lip-filler-before-after-10" },
      },
      {
        title: "A 5.0-star experience on Google",
        body: "Hundreds of West Des Moines patients have rated their visit five stars — read the live reviews below, then come see why for yourself.",
        media: { kind: "image", id: "west-des-moines-lip-filler-before-after-8" },
      },
    ],
    faqs: [
      { q: "How does the $499 lip filler special work?", a: "Fill out the form and we'll text you to schedule a complimentary consultation. Your injector confirms your treatment plan and the $499 special at that visit. It's for new patients only, can't be combined with other offers, and may end at any time." },
      { q: "Will lip filler look natural?", a: "Yes. Our philosophy is to enhance, not overwhelm. We focus on subtle improvements that complement your facial features while maintaining natural proportions and movement." },
      { q: "How long does lip filler last?", a: "Most hyaluronic acid lip fillers last between 9 and 12 months, though longevity can vary depending on the product used and individual metabolism." },
      { q: "Does lip filler hurt?", a: "Most patients find treatment very manageable. We use topical numbing before treatment, and many filler products contain lidocaine to improve comfort throughout the procedure." },
      { q: "How much lip filler do I need?", a: "The amount of filler needed depends on your starting point and desired outcome. Many first-time patients begin with a conservative amount and build gradually over time if desired." },
      { q: "Is lip filler reversible?", a: "Yes. Hyaluronic acid fillers can be dissolved with hyaluronidase if adjustments are needed or if you decide you'd like to reverse your results." },
    ],
    offer: {
      badge: "New Patient Special",
      headline: "$499 Lip Filler",
      sub: "New patients — soft, natural-looking lips by ICU-trained nurses. Book your complimentary consultation to claim the special.",
      terms:
        "New patients only. $499 applies to a lip filler treatment booked through this page; your treatment plan and candidacy are confirmed at a complimentary consultation. One-time use, cannot be combined with other offers, memberships, or specials, and may end at any time. Product names are registered trademarks of their respective manufacturers.",
      consentNote:
        "New-patient special: $499 lip filler — claimed at your complimentary consultation.",
    },
  },
];

export const landingPageBySlug = (slug: string) =>
  LANDING_PAGES.find((l) => l.slug === slug);
