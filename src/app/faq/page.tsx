import type { Metadata } from "next";
import { FaqAnkeny } from "@/components/FaqAnkeny";
import { FAQ_META_DESCRIPTION, FAQ_PATH, FAQ_TITLE } from "@/lib/faq-page";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: FAQ_TITLE,
  titleAbsolute: true,
  description: FAQ_META_DESCRIPTION,
  canonical: FAQ_PATH,
});

export default function FaqPage() {
  return <FaqAnkeny />;
}
