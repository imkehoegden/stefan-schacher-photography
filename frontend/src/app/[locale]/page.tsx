import HeroSlider from "@/components/home/HeroSlider";
import HomeGallery from "@/components/home/HomeGallery";
import Button from "@/components/elements/Button";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <HeroSlider />
      <HomeGallery />
      <Button href={`/${locale}/work`}>
        {locale === "de" ? "PORTFOLIO" : "WORK"}
      </Button>
    </>
  );
}
