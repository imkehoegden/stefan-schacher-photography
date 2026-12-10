import { BlocksRenderer } from "@strapi/blocks-react-renderer";

import Heading from "@/components/blocks/Heading";
import RichTextBlocksRenderer from "@/components/blocks/RichTextBlocksRenderer";

import { getLegal } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type ImprintProps = {
  params: Promise<{ locale: Locale }>;
};

type LegalPage = {
  id: number;
  title: string;
  slug: string;
  content: React.ComponentProps<typeof BlocksRenderer>["content"];
};

export default async function Imprint({ params }: ImprintProps) {
  const { locale } = await params;

  const legalPages = await getLegal(locale);

  console.log(legalPages);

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
