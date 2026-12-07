import Heading from "@/components/blocks/Heading";
import ImageBlock from "@/components/blocks/ImageBlock";
import TextSection from "@/components/blocks/TextSection";

import { getAbout } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type AboutProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function About({ params }: AboutProps) {
  const { locale } = await params;

  const aboutPage = await getAbout(locale);

  console.log(aboutPage);

  return (
    <>
      <Heading title={aboutPage.title} />
      <ImageBlock heroImage={aboutPage.heroImage} />
      <TextSection />
      <TextSection />
      <TextSection />
    </>
  );
}
