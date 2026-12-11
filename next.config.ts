import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project (a parent lockfile exists in $HOME).
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    // All photography/video is delivered from Cloudinary, already optimized
    // (f_auto, q_auto) by our custom loader in src/lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Defaults jump from 384 to 640. 480 is the 1x team-portrait candidate.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480],
    remotePatterns: [
      // Cloud was renamed dvxujkd0u → aesthetic-collectives (2026-06-07).
      // Canonical name is lowercase; delivery is case-insensitive, so allow both
      // casings in case any older capitalized URL is still referenced anywhere.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/aesthetic-collectives/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/Aesthetic-Collectives/**",
      },
    ],
  },
  async redirects() {
    // Permanent (308) redirects to the best current destination. Next uses 308
    // for permanent redirects; Google treats it identically to 301 for SEO.
    // Sources are written without trailing slashes — Next normalizes incoming
    // "/foo/" → "/foo" before matching, so both forms are covered.
    return [
      // --- Current-app slug changes ---
      { source: "/pricing", destination: "/services", permanent: true },
      // PRF & PRP → Rejuvenation Therapies
      {
        source: "/services/injectables/prf-prp",
        destination: "/services/injectables/rejuvenation-therapies",
        permanent: true,
      },
      // PRP Microneedling → Medical Microneedling
      {
        source: "/services/skincare/prp-microneedling",
        destination: "/services/skincare/medical-microneedling",
        permanent: true,
      },
      // Standalone Microneedling removed (2026-08) → Medical Microneedling
      {
        source: "/services/skincare/microneedling",
        destination: "/services/skincare/medical-microneedling",
        permanent: true,
      },
      // IV Therapy removed → functional medicine hub
      {
        source: "/services/functional-medicine/iv-therapy",
        destination: "/services/functional-medicine",
        permanent: true,
      },

      // --- Legacy WordPress URLs (old site) → new equivalents ---
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      // /faq/ → /faq is handled automatically by Next's trailing-slash
      // normalization; an explicit self-redirect here would loop, so it's omitted.
      { source: "/services-west-des-moines", destination: "/services", permanent: true },
      {
        source: "/portfolio/dermal-fillers-west-des-moines",
        destination: "/services/injectables/dermal-fillers",
        permanent: true,
      },
      {
        source: "/portfolio/prf-platelet-rich-fibrin-west-des-moines",
        destination: "/services/injectables/rejuvenation-therapies",
        permanent: true,
      },
      {
        source: "/portfolio/hair-restoration-treatment-west-des-moines",
        destination: "/services/injectables/hair-restoration",
        permanent: true,
      },
      {
        source: "/portfolio/broadband-light-therapy-west-des-moines",
        destination: "/services/laser-treatments/bbl-photofacial",
        permanent: true,
      },
      {
        source: "/portfolio/halo-laser-treatments-west-des-moines",
        destination: "/services/laser-treatments/halo-laser",
        permanent: true,
      },
      {
        source: "/portfolio/laser-genesis-west-des-moines",
        destination: "/services/laser-treatments/laser-genesis",
        permanent: true,
      },
      {
        source: "/portfolio/leg-and-facial-veins-laser-west-des-moines",
        destination: "/services/laser-treatments/vein-removal",
        permanent: true,
      },
      {
        source: "/portfolio/moxi-laser-west-des-moines",
        destination: "/services/laser-treatments/moxi-laser",
        permanent: true,
      },
      {
        source: "/portfolio/nanolaser-peel-and-micro-peel-west-des-moines",
        destination: "/services/laser-treatments/laser-peels",
        permanent: true,
      },
      {
        source: "/portfolio/weight-loss-treatment-west-des-moines",
        destination: "/services/functional-medicine/weight-loss",
        permanent: true,
      },
      {
        source: "/portfolio/hormone-therapy",
        destination: "/services/functional-medicine/hormone-therapy",
        permanent: true,
      },
      {
        source: "/portfolio/facials-west-des-moines",
        destination: "/services/skincare/custom-facials",
        permanent: true,
      },
      {
        source: "/cherry-payment-west-des-moines-test",
        destination: "/financing",
        permanent: true,
      },
      // NOTE: /portfolio/trl-laser-west-des-moines and
      // /portfolio/forever-clear-bbl are intentionally NOT redirected yet —
      // their destination service pages don't exist. Add once those pages are
      // created (point to /services/laser-treatments/{trl-laser,forever-clear-bbl}).
    ];
  },
};

export default nextConfig;
