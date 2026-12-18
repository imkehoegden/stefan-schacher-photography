import Link from "next/link";
import Image from "next/image";

type Project = {
  id: number;
  project: {
    category: string;
    year: number;
    coverImage: {
      altText: string;
      id: number;
      image: {
        url: string;
        height: number;
        width: number;
      };
    };
    slug: string;
    title: string;
  };
};

type ProjectGridProps = {
  projects: Project[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <>
      <div className="flex flex-wrap justify-center gap-4">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={project.project.slug}
            className="w-full sm:w-80 md:w-120 lg:w-190 group"
          >
            <div className="relative aspect-16/9 bg-gray-200 cursor-pointer flex items-center justify-center overflow-hidden">
              <Image
                src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${project.project.coverImage.image.url}`}
                width={project.project.coverImage.image.width}
                height={project.project.coverImage.image.height}
                alt={project.project.coverImage.altText}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="flex flex-col items-center justify-center gap-3 px-4">
                  <h2 className="text-white text-2xl md:text-3xl font-light text-xs md:text-sm uppercase tracking-[0.2em] text-center">
                    {project.project.title}
                  </h2>
                  <p className="text-white/90 text-[12px] md:text-xs font-light tracking-widest uppercase text-center">
                    {project.project.category && project.project.category}
                    {project.project.year &&
                      `${" "}|${" "}${String(project.project.year)}`}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
