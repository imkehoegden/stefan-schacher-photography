"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import type { Locale } from "@/types/locale";

type HeroSliderProps = {
  locale: Locale;
  slides: {
    id: number;
    image: {
      altText: string;
      image: { url: string; width: number; height: number };
    };
  }[];
};

export default function HeroSlider({ locale, slides }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(intervalId);
  }, [slides.length]);

  const showPrevPic = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const showNextPic = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative max-w-[1600px] mx-auto aspect-16/9 overflow-hidden flex items-center justify-center">
      {slides.map((slide, index) => (
        <Image
          key={slide.id}
          src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${slide.image.image.url}`}
          height={slide.image.image.height}
          width={slide.image.image.width}
          loading="eager"
          alt={slide.image.altText}
          className={`w-full h-auto transition-opacity duration-1000 ${index === currentIndex ? "opacity-100" : "opacity-0 absolute top-0 left-0"}`}
        />
      ))}

      <button
        type="button"
        aria-label={locale === "de" ? "Vorheriges Bild" : "Previous picture"}
        onClick={showPrevPic}
        className="absolute top-1/2 left-3 transform -translate-y-1/2 text-white text-3xl bg-transparent cursor-pointer"
      >
        &#8592;
      </button>

      <button
        type="button"
        aria-label={locale === "de" ? "Nächstes Bild" : "Next picture"}
        onClick={showNextPic}
        className="absolute top-1/2 right-3 transform -translate-y-1/2 text-white text-3xl bg-transparent cursor-pointer"
      >
        &#8594;
      </button>
    </div>
  );
}
