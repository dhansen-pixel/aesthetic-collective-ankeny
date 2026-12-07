import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpeningListNotice } from "@/components/OpeningListNotice";
import { OPENING_LIST_RESULTS, type OpeningListStatus } from "@/lib/opening-list";
import { pageMeta } from "@/lib/seo";

const COPY: Record<OpeningListStatus, { title: string; body: string; again?: boolean }> = {
  thanks: {
    title: "You're on the list",
    body: "You're on the Ankeny opening list. We'll use it to share opening news.",
  },
  check: {
    title: "Check the form",
    body: "Add your name, a valid email, at least one interest, and confirm you're joining the Ankeny opening list. Phone is optional.",
    again: true,
  },
  unavailable: {
    title: "The list isn't connected yet",
    body: "The Ankeny opening list isn't connected yet, so this signup was not saved. You can book at West Des Moines in the meantime.",
    again: true,
  },
  error: {
    title: "We couldn't save that",
    body: "We couldn't save that signup. Please try again, or book at West Des Moines in the meantime.",
    again: true,
  },
};

function isStatus(value: string): value is OpeningListStatus {
  return value in OPENING_LIST_RESULTS;
}

export function generateStaticParams() {
  return (Object.keys(OPENING_LIST_RESULTS) as OpeningListStatus[]).map((status) => ({ status }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ status: string }>;
}): Promise<Metadata> {
  const { status } = await params;
  if (!isStatus(status)) return {};
  const copy = COPY[status];
  return pageMeta({
    title: `${copy.title} | Aesthetic Collective Ankeny`,
    titleAbsolute: true,
    description: copy.body,
    canonical: OPENING_LIST_RESULTS[status],
    index: false,
  });
}

export default async function OpeningListStatusPage({
  params,
}: {
  params: Promise<{ status: string }>;
}) {
  const { status } = await params;
  if (!isStatus(status)) notFound();
  const copy = COPY[status];
  return <OpeningListNotice title={copy.title} body={copy.body} again={copy.again} />;
}
