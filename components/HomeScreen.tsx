import React, { useRef, useState, useCallback } from 'react';

interface HomeScreenProps {
  onImageUpload: (file: File) => void;
  onSimulate: () => void;
  error: string | null;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onImageUpload, onSimulate, error }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  }, [onImageUpload]);


  return (
    <div className="flex flex-col items-center justify-center animate-fade-in">
      {error && (
        <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg relative mb-6 w-full max-w-lg" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      
      <div 
        className={`w-full max-w-lg p-8 border-2 ${isDragging ? 'border-brand-primary' : 'border-dashed border-gray-600'} rounded-xl text-center cursor-pointer transition-all duration-300 ease-in-out bg-surface-dark shadow-lg`}
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/jpeg, image/png, image/webp"
          aria-label="Upload ECG Image"
        />
        <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-text-primary">Upload or drop an ECG image</h3>
        <p className="mt-1 text-sm text-text-secondary">PNG, JPG, WEBP accepted</p>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <p className="text-text-secondary">Or, for demonstration purposes:</p>
        <button
          onClick={onSimulate}
          className="bg-brand-secondary hover:bg-brand-primary text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
        >
          Use Sample ECG
        </button>
      </div>
    </div>
  );
};
