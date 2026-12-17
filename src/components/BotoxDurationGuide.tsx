import { EducationalGuide } from "./EducationalGuide";
import {
  BOTOX_DURATION_GUIDE_PATH,
  GUIDE_BOOK_LABEL,
  GUIDE_BREADCRUMB,
  GUIDE_COMING_NOTE,
  GUIDE_H1,
  GUIDE_INJECTABLES_LABEL,
  GUIDE_INTRO,
  GUIDE_LINK_URLS,
  GUIDE_META_DESCRIPTION,
  GUIDE_PUBLISHED_ISO,
  GUIDE_PUBLISHED_LABEL,
  GUIDE_SECTIONS,
  guideFaqs,
} from "@/lib/botox-duration-guide";

export function BotoxDurationGuide() {
  return (
    <EducationalGuide
      path={BOTOX_DURATION_GUIDE_PATH}
      h1={GUIDE_H1}
      metaDescription={GUIDE_META_DESCRIPTION}
      publishedIso={GUIDE_PUBLISHED_ISO}
      publishedLabel={GUIDE_PUBLISHED_LABEL}
      breadcrumb={GUIDE_BREADCRUMB}
      comingNote={GUIDE_COMING_NOTE}
      intro={GUIDE_INTRO}
      sections={GUIDE_SECTIONS}
      faqs={guideFaqs()}
      bookLabel={GUIDE_BOOK_LABEL}
      injectablesLabel={GUIDE_INJECTABLES_LABEL}
      linkUrls={GUIDE_LINK_URLS}
    />
  );
}
