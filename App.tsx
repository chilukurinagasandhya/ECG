
import React, { useState, useCallback } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { analyzeECG } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import type { ECGAnalysisResult } from './types';
import { SAMPLE_ECG_BASE64 } from './constants';

type AppView = 'home' | 'loading' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [ecgImage, setEcgImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ECGAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = useCallback(async (file: File | string) => {
    setView('loading');
    setError(null);
    setAnalysisResult(null);

    try {
      let base64Image: string;
      if (typeof file === 'string') {
        base64Image = file;
      } else {
        base64Image = await fileToBase64(file);
      }
      
      setEcgImage(`data:image/jpeg;base64,${base64Image}`);
      const result = await analyzeECG(base64Image);
      setAnalysisResult(result);
      setView('results');
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
      setView('home');
    }
  }, []);

  const handleImageUpload = useCallback((file: File) => {
    handleAnalysis(file);
  }, [handleAnalysis]);

  const handleSimulate = useCallback(() => {
    handleAnalysis(SAMPLE_ECG_BASE64);
  }, [handleAnalysis]);
  
  const handleReset = useCallback(() => {
    setView('home');
    setEcgImage(null);
    setAnalysisResult(null);
    setError(null);
  }, []);

  const renderView = () => {
    switch (view) {
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        if (analysisResult && ecgImage) {
          return <ResultsScreen analysis={analysisResult} image={ecgImage} onBack={handleReset} />;
        }
        // Fallback to home if results are not ready
        setView('home');
        setError('Failed to load results. Please try again.');
        return <HomeScreen onImageUpload={handleImageUpload} onSimulate={handleSimulate} error={error} />;
      case 'home':
      default:
        return <HomeScreen onImageUpload={handleImageUpload} onSimulate={handleSimulate} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-dark text-text-primary font-sans">
      <header className="bg-surface-dark shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center">
          <svg className="w-8 h-8 text-brand-secondary mr-3" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M3 13H5.06C5.3 15.06 6.94 16.7 9 16.94V19H11V16.94C13.06 16.7 14.7 15.06 14.94 13H17V11H14.94C14.7 8.94 13.06 7.3 11 7.06V5H9V7.06C6.94 7.3 5.3 8.94 5.06 11H3V13ZM9 11H11V13H9V11ZM12 13H14V11H12V13Z" opacity="0.3"/><path d="M2.94,10.06L2,9.12L3.41,7.71L4.36,8.65C4.05,9.08 3.8,9.56 3.6,10.06H2.94V10.06ZM21,11V13H20.4C20.2,13.44 19.95,13.92 19.64,14.35L20.59,15.29L19.17,16.71L18.22,15.77C17.79,16.05 17.31,16.3 16.81,16.5V17H15V13H19V11H21ZM15,11H17V9H15V11ZM8.65,4.36L7.71,3.41L9.12,2L10.06,2.94C9.56,3.2 9.08,3.45 8.65,3.76V3.76L8.65,4.36ZM16.24,8.55L15.77,7.78L16.71,6.83L18.12,8.24L17.17,9.19C16.9,8.96 16.59,8.74 16.24,8.55Z"/></svg>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">AI-Powered 12-Lead ECG Interpretation</h1>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
