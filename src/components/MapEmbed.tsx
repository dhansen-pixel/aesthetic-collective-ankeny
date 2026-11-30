// MapEmbed.tsx — Google Maps embed for the Ankeny address (keyless embed by
// address query; swap for a place-ID embed once the Google Business Profile
// listing exists).

import { NAP } from "@/lib/site";

export function MapEmbed({ height = 360 }: { height?: number }) {
  return (
    <iframe
      title={`Map to ${NAP.locationName}, ${NAP.street}, ${NAP.city}, ${NAP.state}`}
      src={NAP.mapEmbed}
      style={{ width: "100%", height, border: 0, display: "block" }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
