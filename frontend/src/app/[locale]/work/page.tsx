import { getWork } from "@/lib/strapi/strapiQueries";
import type { Locale } from "@/types/locale";

type WorkProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function Work({ params }: WorkProps) {
  const { locale } = await params;

  const workPage = await getWork(locale);

  if (!workPage) return null;

  return <div>Work</div>;
}
