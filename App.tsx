import React, { useState, useCallback } from 'react';
import { UserInput, GeneratedImage } from './types';
import { generateFutureImages } from './services/geminiService';
import UserInputForm from './components/UserInputForm';
import LoadingScreen from './components/LoadingScreen';
import ResultsDisplay from './components/ResultsDisplay';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<UserInput | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const handleGeneration = useCallback(async (input: UserInput) => {
    setIsLoading(true);
    setError(null);
    setProgress(0);
    setUserInput(input);
    setGeneratedImages([]);

    try {
      const { name, age, photo } = input;
      if (!photo) {
        throw new Error("No photo provided");
      }
      
      const base64Image = await fileToBase64(photo);
      
      const updateProgress = (newProgress: number) => {
        setProgress(newProgress);
      };

      const images = await generateFutureImages(base64Image, photo.type, age, name, updateProgress);
      setGeneratedImages(images);
    } catch (err) {
      console.error("Generation failed:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during image generation.");
    } finally {
      setIsLoading(false);
      setProgress(100);
    }
  }, []);

  const handleReset = () => {
    setUserInput(null);
    setGeneratedImages([]);
    setIsLoading(false);
    setError(null);
    setProgress(0);
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingScreen progress={progress} />;
    }
    if (error) {
      return (
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Generation Failed</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75"
          >
            Try Again
          </button>
        </div>
      );
    }
    if (generatedImages.length > 0 && userInput) {
      return <ResultsDisplay userInput={userInput} generatedImages={generatedImages} onReset={handleReset} />;
    }
    return <UserInputForm onGenerate={handleGeneration} />;
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col items-center justify-center p-4 transition-colors duration-300">
      <div className="w-full max-w-7xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">
                Your Legacy
            </h1>
            <p className="text-md md:text-lg text-gray-600 dark:text-gray-400 mt-2">
                Generate future versions of yourself with AI
            </p>
        </header>
        <main className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          {renderContent()}
        </main>
        <footer className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
          <p>Powered by Google Gemini. Prompt Author: 'Atanu Kar'.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;