import Heading from "@/components/blocks/Heading";
import ImageBlock from "@/components/blocks/ImageBlock";
import TextSection from "@/components/blocks/TextSection";
import projectGallery from "@/components/projects/projectGallery";

import { getProjects } from "@/lib/strapi/strapiQueries";

import type { Locale } from "@/types/locale";

type ProjectProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export default async function Project({ params }: ProjectProps) {
  const { locale, slug } = await params;

  const projects = await getProjects(locale);

  const projectPage = projects.find((project: any) => {
    return project.slug === slug;
  });

  console.log("project:", projectPage);

  if (!projectPage) {
    return <p>Project not found.</p>;
  }

  return (
    <>
      <Heading title={projectPage.title} />

      {projectPage.content.map((block: any) => {
        switch (block.__component) {
          case "blocks.hero-image":
            return <ImageBlock key={block.id} heroImage={block} />;
          case "blocks.text-section":
            return <TextSection key={block.id} content={block} />;
          // case "projects.project-gallery":
          //   return <ProjectGallery key={block.id} projectGallery={block} />;

          default:
            return null;
        }
      })}
    </>
  );
}
