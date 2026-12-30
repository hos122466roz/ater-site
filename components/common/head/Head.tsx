import Image, { StaticImageData } from 'next/image';
import React from 'react';
interface HeadProps {
  title: string;
  dec?: string;
  image: StaticImageData
}
const Head = ({title,dec,image}: HeadProps) => {
  return <div className='relative flex h-[46vh] w-full items-center justify-center sm:h-[60vh]'>
    <div className='absolute size-full'>
        <Image src={image} className='object-cover' fill alt={title} priority/>

    </div>
    <div className='z-10 space-y-3 px-4 text-center'>
        <h1 className='font-morabba-bold text-3xl text-secondary sm:text-5xl lg:text-6xl'>{title}</h1>
        <p className='mx-auto max-w-3xl text-base leading-8 text-primary sm:text-2xl'>{dec}</p>
    </div>
  </div>;
};

export default Head;
