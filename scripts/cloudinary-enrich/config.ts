// config.ts — taxonomy, AI Vision prompts, and runtime config for the
// Cloudinary AI Vision enrichment tool.
//
// Built per the Cloudinary AI Vision add-on docs:
// https://cloudinary.com/documentation/cloudinary_ai_vision_addon
// - ai_vision_tagging: max 10 tag_definitions per call, returns matched names.
// - ai_vision_general: max 10 prompts per call, returns a text value per prompt.

import { config as loadEnv } from "dotenv";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Load env from the repo root. Next.js reads .env.local automatically, but this
// standalone CLI uses plain dotenv, which defaults to .env — so load both,
// with .env.local taking precedence (Next-style ordering).
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
loadEnv({ path: resolve(ROOT, ".env") });
loadEnv({ path: resolve(ROOT, ".env.local"), override: true });

export const CLOUD_NAME =
  process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "aesthetic-collectives";
export const API_KEY = process.env.CLOUDINARY_API_KEY || "";
export const API_SECRET = process.env.CLOUDINARY_API_SECRET || "";

// AI Vision Analyze base (v2). Auth is HTTP basic <key>:<secret>.
export const ANALYZE_BASE = `https://api.cloudinary.com/v2/analysis/${CLOUD_NAME}/analyze`;

// ---- Tag taxonomy (from the brief). Each tag → a precise yes/no description
// the tagging model evaluates; a returned match is treated as high-confidence. ----
export type TagDef = { name: string; description: string; group: string };

export const TAG_TAXONOMY: TagDef[] = [
  // Injectables
  { name: "botox", group: "injectables", description: "Does this clearly show a Botox neurotoxin injection, vial, or branding?" },
  { name: "neuromodulator", group: "injectables", description: "Does this clearly show a neuromodulator product or branding?" },
  { name: "xeomin", group: "injectables", description: "Does this clearly show Xeomin neurotoxin product or branding?" },
  { name: "daxxify", group: "injectables", description: "Does this clearly show Daxxify neurotoxin product or branding?" },
  { name: "lip-filler", group: "injectables", description: "Does this show a lip filler injection or lip enhancement treatment?" },
  { name: "cheek-filler", group: "injectables", description: "Does this show dermal filler being applied to the cheeks?" },
  { name: "chin-filler", group: "injectables", description: "Does this show dermal filler being applied to the chin?" },
  { name: "jawline-filler", group: "injectables", description: "Does this show dermal filler contouring the jawline?" },
  { name: "dermal-filler", group: "injectables", description: "Does this show a dermal filler injection or product (e.g. syringe, hyaluronic acid)?" },

  // Skin
  { name: "microneedling", group: "skin", description: "Does this show a microneedling treatment or device (not radiofrequency)?" },
  { name: "rf-microneedling", group: "skin", description: "Does this show a radiofrequency (RF) microneedling treatment or device?" },
  { name: "laser-treatment", group: "skin", description: "Does this show a laser skin treatment or laser handpiece in use?" },
  { name: "chemical-peel", group: "skin", description: "Does this show a chemical peel being applied to the skin?" },
  { name: "hydrafacial", group: "skin", description: "Does this show a HydraFacial treatment or device?" },
  { name: "facial-treatment", group: "skin", description: "Does this show a facial or skincare treatment on the face?" },

  // Body
  { name: "body-contouring", group: "body", description: "Does this show a body contouring treatment or device on the body?" },
  { name: "emsculpt", group: "body", description: "Does this show an EMSculpt muscle-building device or treatment?" },
  { name: "fat-reduction", group: "body", description: "Does this show a fat reduction treatment or device?" },
  { name: "skin-tightening", group: "body", description: "Does this show a skin tightening treatment or device?" },

  // Brand
  { name: "luxury-medspa", group: "brand", description: "Does this convey an upscale, luxury medical spa environment or aesthetic?" },
  { name: "aesthetic-clinic", group: "brand", description: "Does this depict an aesthetic/medical clinic setting?" },
  { name: "cosmetic-treatment", group: "brand", description: "Does this depict a cosmetic (aesthetic) treatment of any kind?" },
  { name: "beauty-treatment", group: "brand", description: "Does this depict a beauty treatment?" },
  { name: "anti-aging", group: "brand", description: "Does this relate to anti-aging or skin-rejuvenation treatment/results?" },

  // Content type
  { name: "before-after", group: "content", description: "Is this a before-and-after comparison image showing treatment results?" },
  { name: "treatment-room", group: "content", description: "Does this show a treatment room or clinical treatment space?" },
  { name: "injector", group: "content", description: "Does this show a provider actively performing an injection?" },
  { name: "provider", group: "content", description: "Does this show a medical provider, nurse, or practitioner (a staff member)?" },
  { name: "patient", group: "content", description: "Does this show a patient or client receiving care (not staff)?" },
  { name: "team-photo", group: "content", description: "Is this a posed team or staff group/portrait photo?" },
  { name: "clinic-interior", group: "content", description: "Does this show the interior of the clinic (lobby, lounge, hallway, rooms)?" },
  { name: "clinic-exterior", group: "content", description: "Does this show the building exterior, signage, or storefront?" },
  { name: "skincare-product", group: "content", description: "Is this primarily a skincare or treatment product shot?" },
  { name: "lifestyle", group: "content", description: "Is this a lifestyle/marketing image rather than a clinical or product shot?" },
];

// ai_vision_tagging allows max 10 tag_definitions per request → batch the taxonomy.
export const TAG_BATCH_SIZE = 10;

// ---- Asset categories (the single "Asset category" output) ----
export const ASSET_CATEGORIES = [
  "before-after",
  "interior",
  "exterior",
  "product",
  "team-provider",
  "procedure",
  "lifestyle",
  "marketing",
  "other",
] as const;
export type AssetCategory = (typeof ASSET_CATEGORIES)[number];

// ---- The structured "general" analysis we ask for in ONE ai_vision_general call.
// We request a single strict-JSON answer to keep token cost to ~1 prompt/image. ----
export const GENERAL_PROMPT = [
  "You are tagging photos for a luxury medical spa (med spa) website in West Des Moines, Iowa.",
  "Analyze the image and respond with ONLY a minified JSON object (no markdown, no prose) with these keys:",
  '{',
  '"primary_subject": string (a few words),',
  '"service": one of ["injectables","laser","skincare","body","wellness","none"] (the treatment shown, or none),',
  '"treatment_type": string (specific treatment if identifiable, else ""),',
  '"location_context": string (any visible location/signage cue, else ""),',
  '"before_after": boolean (true only if it is a before/after comparison),',
  '"is_interior": boolean (clinic interior),',
  '"is_exterior": boolean (building exterior/signage),',
  '"is_product": boolean (primarily a product shot),',
  '"is_team_or_provider": boolean (shows staff/provider/team),',
  '"is_lifestyle": boolean,',
  '"is_procedure": boolean (a treatment/procedure being performed),',
  '"is_marketing": boolean (graphic/banner/marketing creative with text),',
  `"asset_category": one of ${JSON.stringify(ASSET_CATEGORIES)},`,
  '"alt_text": string (<=125 chars, natural, SEO-friendly, describes only what is visible, no keyword stuffing),',
  '"public_id_suggestion": string (kebab-case, SEO-friendly, e.g. "west-des-moines-lip-filler-treatment"),',
  '"confidence": number (0-1, your confidence in this analysis)',
  '}',
].join("\n");

// Brand/geo defaults used to enrich alt text + public_id suggestions.
export const BRAND = {
  city: "West Des Moines",
  region: "IA",
  name: "Aesthetic Collective",
} as const;

export const ALT_MAX = 125;
