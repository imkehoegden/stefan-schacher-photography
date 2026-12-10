import Heading from "@/components/blocks/Heading";
import RichTextBlocksRenderer from "@/components/blocks/RichTextBlocksRenderer";

import { getLegal } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";
import type { LegalPage } from "@/types/legalPages";

type ImprintProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function Imprint({ params }: ImprintProps) {
  const { locale } = await params;

  const legalPages = await getLegal(locale);

  const imprint = legalPages.find((page: LegalPage) => page.slug === "imprint");

  if (!imprint) {
    return null;
  }

  return (
    <>
      <Heading title={imprint.title} />

      <RichTextBlocksRenderer content={imprint.content} />
    </>
  );
}
