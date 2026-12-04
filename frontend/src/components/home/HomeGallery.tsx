import Image from "next/image";

import { Locale } from "@/types/locale";

type HomeGalleryProps = {
  locale: Locale;
  images: {
    id: number;
    altText: string;
    image: {
      url: string;
      width: number;
      height: number;
    };
  }[];
};

export default function HomeGallery({ locale, images }: HomeGalleryProps) {
  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 mt-4">
        {images.map((image) => (
          <Image
            key={image.id}
            src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${image.image.url}`}
            height={image.image.height}
            width={image.image.width}
            loading="eager"
            alt={image.altText}
            className="w-full h-auto mb-4"
          />
        ))}
      </div>
    </>
  );
}
