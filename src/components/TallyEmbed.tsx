"use client";

// TallyEmbed.tsx — shared Tally form embed (auto-resizing iframe) that stamps
// lead-attribution hidden fields onto the embed URL:
//   • source       → `defaultSource` prop; an explicit ?source= on the page URL
//                    overrides it (so a Google Ads landing URL can relabel).
//   • utm_source/medium/campaign/content/term, kw → forwarded from the current
//                    page URL when present.
//   • gclid/gbraid/wbraid → Google Ads click IDs, forwarded the same way (Tally
//                    ignores params with no matching hidden field, so these are
//                    safe even on forms without those fields; they also ride
//                    inside page_url regardless).
//   • page_url     → the full current URL.   • referrer → document.referrer.
// Tally maps each query-param name to the hidden field of the same name.
//
// Events: formEventsForwarding=1 makes Tally's embed.js post form events
// (FormLoaded / FormPageView / FormSubmitted) to this page, and
// initTallyEventBridge forwards them into window.dataLayer for GTM.
//
// The src is built in useEffect (needs window/document); we set data-tally-src
// on the iframe and load embed.js imperatively (next/script can't sit mid-tree),
// then call Tally.loadEmbeds().

import { useEffect, useRef } from "react";
import { initTallyEventBridge } from "@/lib/tallyEvents";

const EMBED_JS = "https://tally.so/widgets/embed.js";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "kw",
  "gclid",
  "gbraid",
  "wbraid",
] as const;

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

function buildSrc(formId: string, defaultSource: string): string {
  const params = new URLSearchParams();
  const here = new URLSearchParams(window.location.search);

  params.set("source", here.get("source") || defaultSource);
  for (const k of UTM_KEYS) {
    const v = here.get(k);
    if (v) params.set(k, v);
  }
  params.set("page_url", window.location.href);
  params.set("referrer", document.referrer || "");

  params.set("transparentBackground", "1");
  params.set("alignLeft", "1");
  params.set("hideTitle", "1");
  params.set("dynamicHeight", "1");
  params.set("formEventsForwarding", "1");

  return `https://tally.so/embed/${formId}?${params.toString()}`;
}

export function TallyEmbed({
  formId,
  defaultSource,
  title,
  initialHeight = 500,
  style,
}: {
  formId: string;
  defaultSource: string;
  title: string;
  initialHeight?: number;
  style?: React.CSSProperties;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    initTallyEventBridge();

    const el = iframeRef.current;
    if (el) el.setAttribute("data-tally-src", buildSrc(formId, defaultSource));

    if (window.Tally) {
      window.Tally.loadEmbeds();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_JS}"]`);
    if (existing) {
      existing.addEventListener("load", () => window.Tally?.loadEmbeds(), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = EMBED_JS;
    s.async = true;
    s.onload = () => window.Tally?.loadEmbeds();
    document.body.appendChild(s);
  }, [formId, defaultSource]);

  return (
    <iframe
      ref={iframeRef}
      data-tally-src=""
      loading="lazy"
      width="100%"
      height={initialHeight}
      title={title}
      style={{ border: 0, width: "100%", ...style }}
    />
  );
}
