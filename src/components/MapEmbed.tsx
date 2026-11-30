// MapEmbed.tsx — Google Maps embed for the West Des Moines location.

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2983.8332239737797!2d-93.80552032392987!3d41.59449057127441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ec215b318c9f8d%3A0xd52a10c8dd23a6b2!2sAesthetic%20Collective!5e0!3m2!1sen!2sus!4v1717996809348!5m2!1sen!2sus";

export function MapEmbed({ height = 360 }: { height?: number }) {
  return (
    <iframe
      title="Map to Aesthetic Collective"
      src={MAP_SRC}
      style={{ width: "100%", height, border: 0, display: "block" }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
