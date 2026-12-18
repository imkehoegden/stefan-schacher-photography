import Button from "@/components/elements/Button";
import Heading from "@/components/blocks/Heading";
import ProjectGrid from "@/components/projects/ProjectGrid";

import { getWork } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type WorkProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function Work({ params }: WorkProps) {
  const { locale } = await params;

  const workPage = await getWork(locale);

  console.log(workPage);

  console.log(locale);

  if (!workPage) return null;

  return (
    <>
      <Heading title={workPage.title} />

      {workPage.intro && <h2>{workPage.intro}</h2>}

      <ProjectGrid projects={workPage.projectGrid.projects} />

      <button>
        {workPage.projectGrid.loadMoreLabel || String(locale) === "en"
          ? "Show more projects"
          : "Weitere Projekte anzeigen"}
      </button>
    </>
  );
}
