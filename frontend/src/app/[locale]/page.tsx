import HeroSlider from "@/components/home/HeroSlider";
import HomeGallery from "@/components/home/HomeGallery";
import Button from "@/components/elements/Button";

import { getHome } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type HomeProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  const homepage = await getHome(locale);

  // console.log(homepage);

  return (
    <>
      <HeroSlider locale={locale} slides={homepage.heroSlider.slides} />

      <HomeGallery images={homepage.homeGallery.images} />

      <Button href={`/${locale}/${homepage.button.url}`}>
        {homepage.button.label}
      </Button>
    </>
  );
}
