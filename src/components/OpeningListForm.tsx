// Opening-list form. Posts without client JavaScript. The honeypot
// (`company_website`) is for bots; people never see it.

import {
  OPENING_LIST_CONSENT,
  OPENING_LIST_INTERESTS,
  OPENING_LIST_SOURCE,
} from "@/lib/opening-list";

const fieldGap = { display: "flex", flexDirection: "column" as const, gap: 8 };

export function OpeningListForm() {
  return (
    <form
      action="/api/opening-list"
      method="post"
      className="ac-card"
      style={{ position: "relative", padding: "clamp(22px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: 18 }}
    >
      <input type="hidden" name="source" value={OPENING_LIST_SOURCE} />
      <div className="ac-hp" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div style={fieldGap}>
        <label className="ac-label" htmlFor="opening-name">
          Name
        </label>
        <input id="opening-name" className="ac-input" name="name" type="text" required maxLength={80} autoComplete="name" />
      </div>

      <div style={fieldGap}>
        <label className="ac-label" htmlFor="opening-email">
          Email
        </label>
        <input
          id="opening-email"
          className="ac-input"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          inputMode="email"
        />
      </div>

      <div style={fieldGap}>
        <label className="ac-label" htmlFor="opening-phone">
          Phone (optional)
        </label>
        <input
          id="opening-phone"
          className="ac-input"
          name="phone"
          type="tel"
          maxLength={30}
          autoComplete="tel"
          inputMode="tel"
        />
      </div>

      <fieldset style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        <legend className="ac-label" id="opening-interests-label">
          Interests
        </legend>
        <p id="opening-interests-hint" style={{ font: "var(--ac-small)", color: "var(--ac-muted)", margin: 0 }}>
          Select at least one.
        </p>
        <div className="ac-interest-grid" role="group" aria-labelledby="opening-interests-label" aria-describedby="opening-interests-hint">
          {OPENING_LIST_INTERESTS.map((interest) => (
            <label key={interest.id} className="ac-check">
              <input type="checkbox" name="interest" value={interest.id} />
              <span>{interest.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="ac-check" style={{ alignItems: "flex-start" }}>
        <input type="checkbox" name="consent" value="yes" required style={{ marginTop: 3 }} />
        <span>{OPENING_LIST_CONSENT}</span>
      </label>

      <button className="ac-btn ac-btn--primary ac-prelaunch-submit" type="submit">
        Join the opening list
      </button>
    </form>
  );
}
