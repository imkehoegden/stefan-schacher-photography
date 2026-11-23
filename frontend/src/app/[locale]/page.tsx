import HeroSlider from "@/components/home/HeroSlider";
import HomeGallery from "@/components/home/HomeGallery";
import Button from "@/components/elements/Button";
import { getHome } from "@/lib/strapi/strapiQueries";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  const homepage = await getHome(locale);

  return (
    <>
      {/* <HeroSlider /> */}
      {/* <HeroSlider slides={homepage.heroSlides} /> */}
      {/* <HomeGallery /> */}
      <Button href={`/${locale}/work`}>
        {locale === "de" ? "PORTFOLIO" : "WORK"}
      </Button>
    </>
  );
}
