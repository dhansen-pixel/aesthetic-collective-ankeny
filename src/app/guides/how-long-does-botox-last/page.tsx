import type { Metadata } from "next";
import { BotoxDurationGuide } from "@/components/BotoxDurationGuide";
import {
  BOTOX_DURATION_GUIDE_PATH,
  GUIDE_META_DESCRIPTION,
  GUIDE_TITLE,
} from "@/lib/botox-duration-guide";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: GUIDE_TITLE,
  titleAbsolute: true,
  description: GUIDE_META_DESCRIPTION,
  canonical: BOTOX_DURATION_GUIDE_PATH,
});

export default function BotoxDurationGuidePage() {
  return <BotoxDurationGuide />;
}
