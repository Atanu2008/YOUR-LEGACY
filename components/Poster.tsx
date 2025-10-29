import React from 'react';
import { OriginalImage, GeneratedImage } from '../types';

interface PosterProps {
  originalImage: OriginalImage;
  futureImages: GeneratedImage[];
}

const getDecade = (currentAge: number, futureAge: number) => {
    const currentYear = new Date().getFullYear();
    const futureYear = currentYear + (futureAge - currentAge);
    const decadeStart = Math.floor(futureYear / 10) * 10;
    return `${decadeStart}s`;
}

const PolaroidFrame: React.FC<{ imageSrc: string, label: string }> = ({ imageSrc, label }) => (
    <div className="bg-white p-2 pb-6 md:p-3 md:pb-8 rounded-sm shadow-lg transform rotate-[-2deg] hover:rotate-2 hover:scale-105 transition-transform duration-300">
        <div className="bg-gray-200 dark:bg-gray-800">
             <img src={imageSrc} alt={label} className="w-full h-auto object-cover aspect-[4/5]" />
        </div>
        <p className="text-center text-sm md:text-base font-semibold text-gray-800 mt-3 font-['Permanent_Marker',_cursive]">{label}</p>
    </div>
);


const Poster: React.FC<PosterProps> = ({ originalImage, futureImages }) => {
  const allImages = [
      { age: originalImage.age, src: originalImage.src }, 
      ...futureImages
  ];

  return (
    <div 
        className="w-full p-4 md:p-8 bg-cream-100" 
        style={{ 
            backgroundColor: '#F5F3ED', 
            fontFamily: "'Helvetica Neue', Arial, sans-serif"
        }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap');
        `}
      </style>
      <div className="text-center mb-6 md:mb-10 text-gray-700">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Generated with ‘Your Legacy’</h1>
        <p className="text-sm md:text-base">on Google AI Studio</p>
        <p className="text-xs md:text-sm">Prompt Author: ‘Atanu Kar’</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {allImages.map((image, index) => (
          <PolaroidFrame
            key={index}
            imageSrc={image.src}
            label={getDecade(originalImage.age, image.age)}
          />
        ))}
      </div>
    </div>
  );
};

export default Poster;
