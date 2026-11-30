"use client";

// LpHeroVideo — full-bleed autoplay background video for PPC landing-page heroes.
// Reuses the homepage hero loop. Muted + loop + playsInline so it autoplays on
// mobile; a poster still shows first (and remains if autoplay is blocked or
// reduced-motion is set). Self-contained so it never pulls in main-site chrome.
//
// Perf design (mobile LCP): poster is a real <img fetchpriority="high"> (wins
// LCP, discovered by the preload scanner); the stream mounts only ~3s after the
// window load event, with a viewport-matched encode — the pre-encoded 960px
// loop on mobile, the HD master capped at 1920w on desktop — instead of the
// full q_auto:best stream.

import { useEffect, useRef, useState } from "react";
import { VIDEO, cldVideo, cldVideoPoster } from "@/lib/cloudinary";

const POSTER_SM = cldVideoPoster(VIDEO.heroLoop, 2, 828, "q_auto:eco");
const POSTER_LG = cldVideoPoster(VIDEO.heroLoop, 2, 1600, "q_auto:eco");

export function LpHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<{ webm: string; mp4: string } | null>(null);

  useEffect(() => {
    // Respect reduced-motion — those users just get the poster still.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const arm = () => {
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      const id = mobile ? VIDEO.heroLoopSmall : VIDEO.heroLoop;
      const w = mobile ? 960 : 1920;
      setSrc({
        webm: cldVideo(id, "webm", "q_auto", w),
        mp4: cldVideo(id, "mp4", "q_auto", w),
      });
    };

    // Defer the stream until well AFTER the window load event so it sits fully
    // outside the initial-load window (see HeroVideo for rationale).
    let handle: number | undefined;
    const armDeferred = () => {
      handle = window.setTimeout(arm, 3000);
    };
    if (document.readyState === "complete") armDeferred();
    else window.addEventListener("load", armDeferred, { once: true });
    return () => {
      window.removeEventListener("load", armDeferred);
      if (handle !== undefined) window.clearTimeout(handle);
    };
  }, []);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {/* autoplay blocked — poster remains */});
  }, [src]);

  return (
    <div aria-hidden style={{ position: "absolute", inset: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={POSTER_LG}
        srcSet={`${POSTER_SM} 828w, ${POSTER_LG} 1600w`}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      {src && (
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        >
          <source src={src.webm} type="video/webm" />
          <source src={src.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
