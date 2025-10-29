import React from 'react';

interface LoadingScreenProps {
  progress: number;
}

const loadingMessages = [
    "Analyzing your unique features...",
    "Consulting the sands of time...",
    "Applying realistic aging algorithms...",
    "Rendering your first future decade...",
    "Crafting your legacy, one pixel at a time...",
    "Finalizing your personalized decade album...",
];

const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress }) => {
  const messageIndex = Math.min(
    Math.floor(progress / (100 / loadingMessages.length)),
    loadingMessages.length - 1
  );
  const message = loadingMessages[messageIndex];

  return (
    <div className="flex flex-col items-center justify-center p-10 md:p-20 min-h-[400px]">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600 mb-4">
          Generating Your Future...
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{message}</p>
      </div>
      <div className="w-full max-w-md bg-gray-200 dark:bg-gray-700 rounded-full h-4">
        <div
          className="bg-gradient-to-r from-purple-500 to-indigo-600 h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300">{Math.round(progress)}%</p>
      <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 text-center">
        This process can take a minute or two. Please don't close this window.
      </p>
    </div>
  );
};

export default LoadingScreen;
