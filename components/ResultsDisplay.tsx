import React, { useRef, useState, useEffect } from 'react';
import { UserInput, GeneratedImage, OriginalImage } from '../types';
import Poster from './Poster';

interface ResultsDisplayProps {
  userInput: UserInput;
  generatedImages: GeneratedImage[];
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ userInput, generatedImages, onReset }) => {
  const posterRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [originalImage, setOriginalImage] = useState<OriginalImage | null>(null);

  useEffect(() => {
    if (userInput.photo) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage({
          name: userInput.name,
          age: userInput.age,
          src: reader.result as string,
        });
      };
      reader.readAsDataURL(userInput.photo);
    }
  }, [userInput]);


  const handleDownload = async () => {
    if (!posterRef.current || !window.html2canvas) return;
    setIsDownloading(true);
    try {
      const canvas = await window.html2canvas(posterRef.current, {
          useCORS: true,
          scale: 2, // Higher scale for better resolution
          backgroundColor: null, // Use element's background
      });
      const link = document.createElement('a');
      link.download = `Your-Legacy-Poster-${userInput.name.replace(/\s/g, '_')}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.9);
      link.click();
    } catch (error) {
        console.error("Failed to download poster:", error);
    } finally {
        setIsDownloading(false);
    }
  };

  if (!originalImage) {
    return <div>Loading original image...</div>;
  }

  return (
    <div className="p-4 md:p-8 bg-gray-100 dark:bg-gray-900">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Your Generated Legacy, {userInput.name}</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Here is your journey through the decades.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold mb-4 text-center lg:text-left text-gray-800 dark:text-gray-200">Decade Album Poster</h3>
            <div ref={posterRef}>
                <Poster originalImage={originalImage} futureImages={generatedImages} />
            </div>
        </div>

        <div className="flex flex-col space-y-6">
            <div>
                <h3 className="text-2xl font-semibold mb-4 text-center lg:text-left text-gray-800 dark:text-gray-200">Individual Portraits</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {generatedImages.map((image) => (
                        <div key={image.age} className="relative group overflow-hidden rounded-lg shadow-lg">
                            <img src={image.src} alt={`You at age ${image.age}`} className="w-full h-auto object-cover aspect-portrait transition-transform duration-300 group-hover:scale-105" />
                            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-white text-center py-1 text-sm font-bold">
                                Age {image.age}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl sticky top-8">
                <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Actions</h3>
                <div className="flex flex-col space-y-4">
                    <button
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition-colors"
                    >
                        {isDownloading ? 'Downloading...' : 'Download Poster (JPG)'}
                    </button>
                    <button
                        onClick={onReset}
                        className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                        Create Another Legacy
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
