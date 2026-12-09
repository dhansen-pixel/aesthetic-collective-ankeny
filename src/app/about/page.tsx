import type { Metadata } from "next";
import { AboutAnkeny } from "@/components/AboutAnkeny";
import { ABOUT_META_DESCRIPTION, ABOUT_PATH, ABOUT_TITLE } from "@/lib/about-page";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: ABOUT_TITLE,
  titleAbsolute: true,
  description: ABOUT_META_DESCRIPTION,
  canonical: ABOUT_PATH,
});

export default function AboutPage() {
  return <AboutAnkeny />;
}
