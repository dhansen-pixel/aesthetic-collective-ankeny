import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, landingPageBySlug } from "@/lib/site";
import { LegalPage } from "../LegalPage";

type Params = { slug: string };

export function generateStaticParams() {
  return LANDING_PAGES.map((l) => ({ slug: l.slug }));
}

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Aesthetic Collective – West Des Moines" },
  robots: { index: false, follow: false },
};

export default async function LpPrivacy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!landingPageBySlug(slug)) notFound();
  return <LegalPage kind="privacy" backHref={`/lp/${slug}`} />;
}
