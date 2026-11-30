"use client";

// TallyContactForm.tsx — the /contact page form: the WDM "Contact Aesthetic
// Collective" Tally form (J9GGGJ) embedded via the shared TallyEmbed, stamping
// source=contact_form (overridable by ?source=) plus UTM/kw/page_url/referrer.

import { TallyEmbed } from "./TallyEmbed";

export function TallyContactForm() {
  return (
    <TallyEmbed
      formId="J9GGGJ"
      defaultSource="contact_form"
      title="Contact Aesthetic Collective – West Des Moines"
    />
  );
}
