import Heading from "@/components/blocks/Heading";
import RichTextBlocksRenderer from "@/components/blocks/RichTextBlocksRenderer";

import { getLegal } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";
import type { LegalPage } from "@/types/legalPages";

type DataPrivacyProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function DataPrivacy({ params }: DataPrivacyProps) {
  const { locale } = await params;

  const legalPages = await getLegal(locale);

  const dataPrivacy = legalPages.find(
    (page: LegalPage) => page.slug === "data-privacy",
  );

  if (!dataPrivacy) {
    return null;
  }

  return (
    <>
      <Heading title={dataPrivacy.title} />

      <RichTextBlocksRenderer content={dataPrivacy.content} />
    </>
  );
}
