import Image from "next/image";
import { Btn } from "./ui";
import { WDM } from "@/lib/site-config";

export function OpeningListNotice({
  title,
  body,
  again,
}: {
  title: string;
  body: string;
  again?: boolean;
}) {
  return (
    <main>
      <section style={{ background: "var(--ac-ink)", color: "#fff", minHeight: "100vh" }}>
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "72px var(--ac-gutter) 80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 22,
          }}
        >
          <Image
            src="/brand/logo-ac-blush.svg"
            alt="Aesthetic Collective"
            width={64}
            height={55}
            style={{ height: 56, width: "auto" }}
            priority
            unoptimized
          />
          <h1 style={{ font: "var(--ac-h2)", color: "#fff", margin: 0 }}>{title}</h1>
          <p style={{ font: "var(--ac-body-f)", color: "rgba(255,255,255,.85)", margin: 0 }}>{body}</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 8 }}>
            <Btn variant="secondary" href="/#opening-list">
              {again ? "Back to the form" : "Back to Ankeny"}
            </Btn>
            <Btn variant="outline-light" href={WDM.bookUrl} external>
              Book in West Des Moines
            </Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
