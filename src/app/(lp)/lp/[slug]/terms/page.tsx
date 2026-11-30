import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, landingPageBySlug } from "@/lib/site";
import { LegalPage } from "../LegalPage";

type Params = { slug: string };

export function generateStaticParams() {
  return LANDING_PAGES.map((l) => ({ slug: l.slug }));
}

export const metadata: Metadata = {
  title: { absolute: "Terms of Use | Aesthetic Collective – West Des Moines" },
  robots: { index: false, follow: false },
};

export default async function LpTerms({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const lp = landingPageBySlug(slug);
  if (!lp) notFound();
  return <LegalPage kind="terms" backHref={`/lp/${slug}`} offerTerms={lp.offer?.terms} />;
}
