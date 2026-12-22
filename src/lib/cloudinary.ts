// Central Cloudinary asset map + URL helpers for Aesthetic Collective.
// Cloud: aesthetic-collectives (canonical lowercase — the Admin API is
// case-sensitive and only accepts lowercase; delivery URLs are case-insensitive).
// Every photo/video here lives in the client's Cloudinary account; we deliver
// with f_auto + q_auto. (Cloud was renamed from "dvxujkd0u" on 2026-06-07.)

export const CLOUD_NAME = "aesthetic-collectives";

const IMG_BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;
const VID_BASE = `https://res.cloudinary.com/${CLOUD_NAME}/video/upload`;

/**
 * Second line on every branded OG card. Checked at 1200×630 with the existing
 * Montserrat 21 / letter-spacing 10 treatment: the line stays fully on the card
 * with about 220px of margin on each side. Season only — no exact opening date.
 */
export const OG_CARD_PLACE_LINE = "OPENING SPRING 2027 · ANKENY, IOWA";

/** Alt text for the branded card: the photo plus the place line burned into it. */
export const OG_IMAGE_ALT = `Aesthetic Collective photo labeled ${OG_CARD_PLACE_LINE}`;

/** A file in /public. Delivery helpers must not prepend the Cloudinary host. */
function isPublicFile(publicId: string): boolean {
  return publicId.startsWith("/");
}

/**
 * Branded Open Graph / link-unfurl card (1200×630): the photo filled edge to
 * edge with an ink-colored brand band along the bottom ("AESTHETIC COLLECTIVE"
 * in white, "OPENING SPRING 2027 · ANKENY, IOWA" in blush). Built entirely from
 * Cloudinary text-overlay transformations, so every page/category gets a branded
 * card from its own photo with no pre-rendered assets.
 */
export function cldOgCard(publicId: string): string {
  if (isPublicFile(publicId)) return publicId;
  // Commas/slashes in overlay text must be DOUBLE-encoded (%252C) — a
  // single-encoded %2C decodes to "," and breaks Cloudinary's URL parsing.
  const enc = (s: string) => encodeURIComponent(s).replace(/%2C/g, "%252C").replace(/%2F/g, "%252F");
  const line1 = enc("  AESTHETIC  COLLECTIVE  ");
  const line2 = enc(`  ${OG_CARD_PLACE_LINE}  `);
  return [
    IMG_BASE,
    "f_jpg,q_auto:good,c_fill,g_auto,w_1200,h_630",
    // Full-width ink band anchored to the bottom (a stretched 1×1 ink pixel
    // would need an uploaded asset; a text layer with an ink background and
    // enough padding spaces reads as a clean band).
    `l_text:montserrat_40_600_letter_spacing_8:${line1},co_white,b_rgb:292A26/fl_layer_apply,g_south,y_94`,
    `l_text:montserrat_21_600_letter_spacing_10:${line2},co_rgb:E8C9BB,b_rgb:292A26/fl_layer_apply,g_south,y_40`,
    publicId,
  ].join("/");
}

// Default site-wide OG image — the wide waiting-lounge photo, branded.
// (Replaced the old raw 2024 screenshot slot on 2026-11-15; every service
// category now passes its own photo through cldOgCard instead of sharing this.)
// Ankeny: a treatment photo rather than the West Des Moines interior, so link
// previews don't show another location's space. TODO: swap for an Ankeny photo.
export const OG_IMAGE_ID = "west-des-moines-lip-filler-treatment-16";
export const OG_IMAGE_URL = cldOgCard(OG_IMAGE_ID);

/**
 * Build an optimized Cloudinary image URL from a public_id.
 * Defaults to auto format + auto quality. Pass crop/size for fixed slots.
 */
export function cld(
  publicId: string,
  opts: { w?: number; h?: number; crop?: string; gravity?: string } = {}
): string {
  if (isPublicFile(publicId)) return publicId;
  const { w, h, crop = "fill", gravity = "auto" } = opts;
  const parts = ["f_auto", "q_auto", `c_${crop}`];
  if (crop === "fill" || crop === "thumb") parts.push(`g_${gravity}`);
  if (w) parts.push(`w_${w}`);
  if (h) parts.push(`h_${h}`);
  return `${IMG_BASE}/${parts.join(",")}/${publicId}`;
}

/**
 * Cloudinary delivery URL for next/image srcset (slash-separated transforms,
 * so a comma cannot split the candidate). A root-relative id is a file in
 * /public and is returned unchanged.
 */
export function cldDelivery(publicId: string, width: number, quality?: number): string {
  if (isPublicFile(publicId)) return publicId;
  const q = quality ? `q_${quality}` : "q_auto";
  const id = publicId.replace(/^\/+/, "");
  return `${IMG_BASE}/f_auto/${q}/c_limit/w_${width}/${id}`;
}

/**
 * Build an optimized Cloudinary video URL (auto format + tunable quality).
 * The hero source is now 4K (4096×2160); we cap delivery width (default 1920)
 * and let `q_auto:best` scale it down — a crisp ~1080p background loop without
 * shipping the 154 MB master. `c_limit` only downscales (never upscales), so
 * smaller sources pass through untouched. Pass width:0 to deliver native size.
 */
export function cldVideo(
  publicId: string,
  ext: "mp4" | "webm" = "mp4",
  quality: string = "q_auto:best",
  width: number = 1920
): string {
  const size = width > 0 ? `,c_limit,w_${width}` : "";
  return `${VID_BASE}/f_auto,${quality}${size}/${publicId}.${ext}`;
}

/**
 * A poster (still frame) extracted from a video, for the <video> poster attr and
 * the hero's CSS background. It sits behind a dark gradient + copy, so q_auto:good
 * (not :best) is visually identical here but much lighter — it's the LCP image.
 * Width defaults to 1280 (ample for the hero; mobile downsamples fine). The
 * landing pages pass q_auto:eco for their srcSet posters (also under a gradient).
 */
export function cldVideoPoster(
  publicId: string,
  second = 2,
  width = 1280,
  quality: string = "q_auto:good"
): string {
  return `${VID_BASE}/so_${second},f_auto,${quality},c_fill,w_${width}/${publicId}.jpg`;
}

/**
 * Open Graph / link-preview card (1200×630) for a specific page. Pads (never
 * crops) the source onto a brand-toned canvas so the full image shows in the
 * unfurl. Used by the /lp/* landing pages; the site-wide default is OG_IMAGE_URL.
 */
export function cldOg(publicId: string, bg = "BA9A88"): string {
  if (isPublicFile(publicId)) return publicId;
  return `${IMG_BASE}/f_jpg,q_auto:good,c_pad,b_rgb:${bg},w_1200,h_630/${publicId}`;
}

// ---- Named asset slots (verified against the Cloudinary library) ----

export const VIDEO = {
  // HD master (4096×2160 H.264 MP4, ~53 Mbps). Delivered downscaled + q_auto by
  // cldVideo() so visitors get a crisp ~1080p stream, not the 154 MB source.
  // (Replaced the old 1280px loop on 2026-06-11 for a much sharper hero.)
  heroLoop: "Aesthetic_Collective_2026_-_Website_Loop_zunej7",
  heroLoopSmall: "Aesthetic_Collective_2026_-_Website_Loop_960x506_jcwbx5",
  header4k: "aesthetic_collective_des_moines_-_2024_website_header_2160p_j1ezz9",
} as const;

// Provider-at-work / injectable treatment imagery
export const PROVIDER = {
  injecting1: "west-des-moines-lip-filler-treatment-14",
  injecting2: "west-des-moines-lip-filler-treatment-15",
  injecting3: "west-des-moines-lip-filler-procedure-5",
  injecting4: "west-des-moines-dermal-filler-treatment", // "elena-patient" (replaced DaryaNov7 — no usage permission)
  injecting5: "west-des-moines-lip-filler-treatment-16", // numbing-cream prep, blue gloves (client pick 2026-08)
  // NOTE (client, 2026-08-30): the patient in "west-des-moines-dermal-filler-
  // treatment-2" (deleted from Cloudinary) did NOT consent to website use, and
  // the same patient appears in "west-des-moines-dermal-filler-injection-4" —
  // do not use either.
  syringePrep: "west-des-moines-med-spa-provider-preparing-syringe", // provider in focus, no identifiable patient
  botoxForehead: "west-des-moines-botox-treatment-forehead",
  foreheadInjection: "west-des-moines-forehead-injectable-treatment",
  consult: "med-spa-consultation-provider-client", // provider reviewing plan with a client
  perioralInjection: "west-des-moines-lip-filler-injection", // gloved injector at the mouth/chin area (lower-face Botox post)
} as const;

// Clinic interiors / brand environment
export const INTERIOR = {
  waitingMoxi: "west-des-moines-med-spa-waiting-area-moxi-banner",
  lounge: "west-des-moines-med-spa-treatment-room-skincare-products",
  room1: "west-des-moines-med-spa-interior-orchid-plant",
  room2: "aesthetic-collective-interior-sign-flowers-2",
  detail: "west-des-moines-med-spa-waiting-room-interior",
  reception: "west-des-moines-skincare-products-shelf",
  waitingArea: "west-des-moines-med-spa-waiting-area", // wide lounge shot (landscape)
} as const;

// Product / treatment marketing stills
export const PRODUCT = {
  bottles: "west-des-moines-glass-skin-spring-package-marketing",
  bottles2: "west-des-moines-glass-skin-spring-promotion",
  moxiGraphic: "west-des-moines-moxi-laser-skin-resurfacing-marketing",
} as const;

// Named per-treatment photos (client-uploaded, matched by Cloudinary display_name).
export const TREATMENT = {
  hairRestoration: "west-des-moines-male-hair-restoration-before-after",
  regenerative: "west-des-moines-blood-draw-procedure", // Rejuvenation Therapies (was PRF/PRP)
  bbl: "woman-receiving-bbl-laser-treatment-face",
  moxi: "west-des-moines-moxi-laser-treatment",
  halo: "halo-hybrid-fractional-laser-treatment",
  laserGenesis: "west-des-moines-laser-skin-treatment",
  microneedling: "west-des-moines-microneedling-treatment",
  dermaplaning: "west-des-moines-eyebrow-skincare-treatment",
  facial: "west-des-moines-cryotherapy-facial-treatment", // custom facials
  laserHairRemoval: "west-des-moines-laser-skin-treatment-7", // handheld laser on face (client pick 2026-08)
} as const;

// Team member portraits — matched to each person by the Cloudinary asset's
// display_name (the client tagged these). The "Headshots" folder is display-only,
// so delivery public_ids do NOT include the folder path — use the bare IDs.
export const TEAM_PHOTO = {
  // "darya-scrubs-black" — high-res studio portrait (3297×4945) in black AC scrubs.
  darya: "west-des-moines-dr-darya-hansen-arnt",
  sylena: "west-des-moines-med-spa-team-member-6",
  madi: "west-des-moines-med-spa-team-member-13",
  amanda: "west-des-moines-med-spa-team-member-15",
  diana: "young-woman-smiling-med-spa-team",
  morgan: "west-des-moines-med-spa-team-member-22",
  abby: "west-des-moines-med-spa-team-member-2",
  kellee: "west-des-moines-med-spa-team-member-5",
  // Client-uploaded 2026-09 (public_ids are case-sensitive in delivery).
  madison: "Madison_Werden",
  chloe: "chloe_youzde",
  sarah: "west-des-moines-med-spa-team-member-portrait",
  // Owner-approved cream/white studio portraits served from /public/team.
  allie: "/team/allie-arthur.jpg",
  jaclyn: "/team/jaclyn-campioni.jpg",
  cassidy: "/team/cassidy-cox.jpg",
} as const;

// Local portraits stay root-relative. Cloudinary ids still get a delivery URL.
for (const id of [TEAM_PHOTO.cassidy, TEAM_PHOTO.allie, TEAM_PHOTO.jaclyn]) {
  if (cld(id) !== id || cldDelivery(id, 640) !== id || cldOgCard(id) !== id) {
    throw new Error(`Local team photo must bypass Cloudinary: ${id}`);
  }
}
if (!cld(TEAM_PHOTO.diana).startsWith(`${IMG_BASE}/`)) {
  throw new Error("Cloudinary team photos must still use the delivery host");
}

// The About-page hero portrait of Dr. Darya Hansen (founder) — the original
// "dr-darya-hansen" headshot. Kept separate from her team-slider photo
// (TEAM_PHOTO.darya = "darya-scrubs-black"), which is a different shot.
/** Team member without a headshot yet — the UI shows the brand mark instead. */
export const TEAM_PHOTO_PLACEHOLDER = "";

export const DARYA_PORTRAIT = "west-des-moines-dr-darya-hansen-headshot";

// Financing / buy-now-pay-later payment badges (client-provided logo PNGs).
// Affirm and Cherry are bare dark wordmarks on transparency (need a light chip
// behind them); Klarna ships with its own pink pill. Delivered via c_limit so
// they scale to a fixed height without cropping or distortion.
export const PAYMENT = {
  cherry: { id: "cherry-financing_jsz3uu", w: 1024, h: 285 },
  affirm: { id: "affirm_owl8zi", w: 429, h: 171 },
  klarna: { id: "klarna_kf7aq1", w: 691, h: 289 },
} as const;

// Marble texture on Cloudinary. No page references it. The 1.4 MB JPEG that
// used to live at public/brand/texture-marble.jpg was unreferenced and is not
// deployed.
export const MARBLE = `${IMG_BASE}/f_auto,q_auto,w_1200/texture-marble`;
