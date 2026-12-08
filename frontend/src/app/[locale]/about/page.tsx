import Heading from "@/components/blocks/Heading";
import ImageBlock from "@/components/blocks/ImageBlock";
import TextSection from "@/components/blocks/TextSection";
import List from "@/components/blocks/List";

import { getAbout } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type AboutProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function About({ params }: AboutProps) {
  const { locale } = await params;

  const aboutPage = await getAbout(locale);

  // console.log(aboutPage);

  return (
    <>
      <Heading title={aboutPage.title} />

      <ImageBlock heroImage={aboutPage.heroImage} />

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-[4] space-y-6">
          <TextSection content={aboutPage.aboutContent.mainText} />
        </div>

        <div className="flex-[2] space-y-6">
          <List content={aboutPage.aboutContent.list} />
        </div>

        <div className="flex-1">
          <TextSection content={aboutPage.aboutContent.sidebar} />
        </div>
      </div>
    </>
  );
}
