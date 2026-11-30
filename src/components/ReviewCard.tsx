// ReviewCard.tsx — a single review card (live Google review or curated).
// Standalone (no server-only deps) so both server sections and the client
// ReviewsCarousel can import it. Branding matches the AC card system.

import { Stars } from "./ui";

export function ReviewCard({
  name,
  text,
  avatarUrl,
}: {
  name: string;
  text: string;
  avatarUrl?: string | null;
}) {
  const initial = name.trim().charAt(0).toUpperCase() || "G";
  return (
    <div className="ac-card" style={{ padding: 30, display: "flex", flexDirection: "column", gap: 14 }}>
      <Stars n={5} size={16} />
      <p style={{ font: "var(--ac-small)", color: "var(--ac-ink)", margin: 0, lineHeight: 1.6, flex: 1 }}>
        &ldquo;{text}&rdquo;
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid var(--ac-border)",
          paddingTop: 14,
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
          {avatarUrl ? (
            // Real Google reviewer photo. Plain <img>: external, already small.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={name}
              width={36}
              height={36}
              loading="lazy"
              referrerPolicy="no-referrer"
              style={{ width: 36, height: 36, borderRadius: "var(--ac-radius-pill)", objectFit: "cover", flex: "none" }}
            />
          ) : (
            <span
              aria-hidden
              style={{
                width: 36,
                height: 36,
                borderRadius: "var(--ac-radius-pill)",
                background: "var(--ac-gold)",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                font: "600 16px/1 var(--ac-font)",
                flex: "none",
              }}
            >
              {initial}
            </span>
          )}
          <span style={{ font: "600 14px/1.2 var(--ac-font)", color: "var(--ac-ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {name}
          </span>
        </div>
        <span style={{ font: "var(--ac-meta)", color: "var(--ac-gold)", flex: "none", letterSpacing: ".5px" }}>
          Google
        </span>
      </div>
    </div>
  );
}
