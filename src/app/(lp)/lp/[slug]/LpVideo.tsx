"use client";

// LpVideo — small inline autoplay/loop/muted video for landing-page content
// blocks (e.g. a short before/after clip). Plays inline on mobile; shows a
// poster still first and if autoplay/reduced-motion blocks it. Self-contained.
//
// Perf: these blocks sit BELOW the fold, so the stream mounts only when the
// block scrolls near the viewport (IntersectionObserver, 300px margin) instead
// of during initial page load. Poster + encode are width-capped (900w, q_auto)
// for their card-sized slot rather than q_auto:best full-size.

import { useEffect, useRef, useState } from "react";
import { cldVideo, cldVideoPoster } from "@/lib/cloudinary";

export function LpVideo({
  id,
  label,
  height = 360,
}: {
  id: string;
  label: string;
  height?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const [show, setShow] = useState(false);
  const poster = cldVideoPoster(id, 1, 900, "q_auto");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (show) ref.current?.play().catch(() => {/* autoplay blocked — poster remains */});
  }, [show]);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "relative",
        width: "100%",
        height: `clamp(280px, 42vw, ${height}px)`,
        overflow: "hidden",
        background: `var(--ac-cream) url(${poster}) center/cover no-repeat`,
      }}
    >
      {show && (
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-label={label}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        >
          <source src={cldVideo(id, "webm", "q_auto", 900)} type="video/webm" />
          <source src={cldVideo(id, "mp4", "q_auto", 900)} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
