import HeroSlider from "@/components/home/HeroSlider";
import HomeGallery from "@/components/home/HomeGallery";
import Button from "@/components/elements/Button";
import { getHome } from "@/lib/strapi/strapiQueries";
import { notFound } from "next/navigation";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  if (locale !== "de" && locale !== "en") {
    notFound();
  }

  const homepage = await getHome(locale);

  console.log(homepage);

  return (
    <>
      <HeroSlider locale={locale} slides={homepage.heroSlider.slides} />

      <HomeGallery locale={locale} images={homepage.homeGallery.images} />

      <Button href={`/${locale}/work`}>
        {locale === "de" ? "PORTFOLIO" : "WORK"}
      </Button>
    </>
  );
}
