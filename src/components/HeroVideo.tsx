"use client";

// HeroVideo.tsx — autoplaying, muted, looping Cloudinary background video for
// the homepage hero, with a static poster image fallback (mobile / reduced
// motion / load failure). Sits behind the hero's gradient + copy.

import { useEffect, useRef, useState } from "react";
import { VIDEO, cldVideo, cldVideoPoster } from "@/lib/cloudinary";

const poster = cldVideoPoster(VIDEO.heroLoop, 2);

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Respect reduced-motion only — keep the static poster for those users.
    // Otherwise play on all sizes (incl. mobile); muted + playsInline autoplay
    // is allowed on modern mobile browsers, and the poster remains as a
    // fallback if a device blocks autoplay.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Defer mounting the (heavy) video until the browser is idle, so the poster
    // paints first and wins LCP instead of competing with the video download.
    const start = () => {
      setShow(true);
      requestAnimationFrame(() => {
        ref.current?.play().catch(() => {
          /* autoplay blocked — poster remains */
        });
      });
    };
    const ric = (window as unknown as {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    }).requestIdleCallback;
    if (ric) {
      const id = ric(start, { timeout: 2500 });
      return () => (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const t = setTimeout(start, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* The poster is a real <img> (not a CSS background) so the browser's
          preload scanner discovers it immediately — it's the hero's LCP element.
          fetchPriority high + the matching ReactDOM.preload in Hero() get it on
          the wire first. The video layers on top once it's ready. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt="Inside the Aesthetic Collective medical spa in West Des Moines, Iowa"
        fetchPriority="high"
        decoding="async"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {show && (
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          {/* Smaller, lighter encodes for phones; full-size for larger screens.
              The browser picks the first matching <source>. */}
          <source
            src={cldVideo(VIDEO.heroLoop, "webm", "q_auto:good", 960)}
            type="video/webm"
            media="(max-width: 768px)"
          />
          <source
            src={cldVideo(VIDEO.heroLoop, "mp4", "q_auto:good", 960)}
            type="video/mp4"
            media="(max-width: 768px)"
          />
          <source src={cldVideo(VIDEO.heroLoop, "webm")} type="video/webm" />
          <source src={cldVideo(VIDEO.heroLoop, "mp4")} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
