// tallyEvents.ts — bridge Tally embed events into Google Tag Manager.
//
// This is the code-side equivalent of Tally's "Track form events" embed option.
// The landing pages embed Tally forms via a custom iframe (TallyForm) rather
// than Tally's pasted embed snippet, so we wire the bridge ourselves: Tally's
// embed.js posts window messages (Tally.FormLoaded, Tally.FormPageView,
// Tally.FormSubmitted) from the iframe to the parent; we forward them to
// window.dataLayer so they appear in GTM (GTM-MCCVMX68) alongside site events.
//
// One global listener is registered per page (idempotent), regardless of how
// many Tally embeds are on it (hero form + bottom form).

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const TALLY_EVENTS = new Set(["Tally.FormLoaded", "Tally.FormPageView", "Tally.FormSubmitted"]);

let registered = false;

export function initTallyEventBridge(): void {
  if (typeof window === "undefined" || registered) return;
  registered = true;

  window.addEventListener("message", (e: MessageEvent) => {
    // Tally posts a JSON string with { event, payload }. Ignore anything else.
    if (typeof e.data !== "string") return;
    let msg: { event?: string; payload?: Record<string, unknown> };
    try {
      msg = JSON.parse(e.data);
    } catch {
      return;
    }
    if (!msg || !msg.event || !TALLY_EVENTS.has(msg.event)) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: msg.event, ...(msg.payload || {}) });
  });
}
