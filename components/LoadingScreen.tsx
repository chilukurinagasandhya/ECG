import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full animate-fade-in text-center" style={{minHeight: '50vh'}}>
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-secondary mb-4"></div>
      <h2 className="text-2xl font-semibold text-text-primary mb-2">Analyzing ECG...</h2>
      <p className="text-lg text-text-secondary max-w-md">
        Our AI is carefully interpreting the 12-lead waveform. This may take a few moments. Please wait.
      </p>
    </div>
  );
};
