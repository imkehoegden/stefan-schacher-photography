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

  // console.log(locale);

  if (!workPage) return null;

  return (
    <>
      <Heading title={workPage.title} />

      {workPage.intro && (
        <div className="max-w-3xl mx-auto px-6 mb-16 text-center">
          <p className="text-base md:text-lg lg:text-xl font-light leading-relaxed text-neutral-600 uppercase">
            {workPage.intro}
          </p>
        </div>
      )}

      <ProjectGrid
        projects={workPage.projectGrid.projects}
        initialLimit={workPage.projectGrid.initialLimit}
        loadMore={workPage.projectGrid.loadMore}
        loadMoreLabel={workPage.projectGrid.loadMoreLabel}
        locale={locale}
      />

      {/* <button>
        {workPage.projectGrid.loadMoreLabel ||
          (String(locale) === "en"
            ? "Show more projects"
            : "Weitere Projekte anzeigen")}
      </button> */}
    </>
  );
}
