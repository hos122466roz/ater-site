import Image, { StaticImageData } from "next/image";
import React from "react";

interface HeadProps {
  title: string;
  dec?: string;
  image: StaticImageData | string;
}

const Head = ({ title, dec, image }: HeadProps) => {
  return (
    <div className="relative flex h-[46vh] w-full items-center sm:h-[60vh]">
      {/* Background */}
      <div className="absolute inset-0">
        <Image src={image} className="object-cover" fill alt={title} priority />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#0b0908]/95 via-[#0b0908]/65 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 text-right sm:px-12 lg:px-24">
        <div className="max-w-2xl space-y-5">
          <h1 className="font-morabba-bold text-3xl text-secondary sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {dec && (
            <p className="max-w-xl text-sm leading-8 text-text-primary/90 sm:text-lg sm:leading-10">
              {dec}
            </p>
          )}

          <div className="h-1 w-20 rounded-full bg-secondary" />
        </div>
      </div>
    </div>
  );
};

export default Head;
