import type { Metadata } from "next";
import { NeuromodulatorGuide } from "@/components/NeuromodulatorGuide";
import {
  GUIDE_META_DESCRIPTION,
  GUIDE_TITLE,
  NEUROMODULATOR_GUIDE_PATH,
} from "@/lib/neuromodulator-guide";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: GUIDE_TITLE,
  titleAbsolute: true,
  description: GUIDE_META_DESCRIPTION,
  canonical: NEUROMODULATOR_GUIDE_PATH,
});

export default function NeuromodulatorGuidePage() {
  return <NeuromodulatorGuide />;
}
