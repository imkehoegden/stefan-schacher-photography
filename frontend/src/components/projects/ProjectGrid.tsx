import Link from "next/link";
import Image from "next/image";

export default function ProjectGrid() {
  return (
    <>
      <div>
        <Link href={""} className="w-full sm:w-80 md:w-120 lg:w-190">
          <div className="relative aspect-16/9 bg-gray-200 cursor-pointer flex items-center justify-center overflow-hidden">
            <Image
              src=""
              width={500}
              height={500}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-2xl font-light tracking-widest">
                Kategorie
              </span>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}
