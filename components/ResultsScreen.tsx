import React from 'react';
import type { ECGAnalysisResult } from '../types';

interface ResultsScreenProps {
  analysis: ECGAnalysisResult;
  image: string;
  onBack: () => void;
}

const getConfidenceColor = (confidence: string) => {
    switch (confidence.toLowerCase()) {
        case 'high': return 'bg-green-500 text-green-900';
        case 'medium': return 'bg-yellow-500 text-yellow-900';
        case 'low': return 'bg-red-500 text-red-900';
        default: return 'bg-gray-500 text-gray-900';
    }
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ analysis, image, onBack }) => {
  return (
    <div className="animate-fade-in">
      <button
        onClick={onBack}
        className="mb-6 bg-surface-dark hover:bg-gray-600 text-text-secondary font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Analyze New ECG
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: ECG Image */}
        <div className="lg:col-span-2 bg-surface-dark p-4 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-text-primary mb-4 border-b border-gray-700 pb-2">ECG Waveform</h2>
          <div className="bg-black rounded-lg p-2">
            <img src={image} alt="ECG Waveform" className="w-full h-auto rounded-md" />
          </div>
        </div>

        {/* Right column: Measurements */}
        <div className="bg-surface-dark p-4 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-text-primary mb-4 border-b border-gray-700 pb-2">Measurements</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-background-dark p-3 rounded-md">
              <p className="text-text-secondary">Heart Rate</p>
              <p className="text-xl font-semibold text-text-primary">{analysis.measurements.heartRate}</p>
            </div>
            <div className="bg-background-dark p-3 rounded-md">
              <p className="text-text-secondary">PR Interval</p>
              <p className="text-xl font-semibold text-text-primary">{analysis.measurements.prInterval}</p>
            </div>
            <div className="bg-background-dark p-3 rounded-md">
              <p className="text-text-secondary">QRS Duration</p>
              <p className="text-xl font-semibold text-text-primary">{analysis.measurements.qrsDuration}</p>
            </div>
            <div className="bg-background-dark p-3 rounded-md">
              <p className="text-text-secondary">QT/QTc</p>
              <p className="text-xl font-semibold text-text-primary">{`${analysis.measurements.qtInterval} / ${analysis.measurements.qtc}`}</p>
            </div>
             <div className="col-span-2 bg-background-dark p-3 rounded-md">
              <p className="text-text-secondary">Axes (P/R/T)</p>
              <p className="text-lg font-semibold text-text-primary">{`${analysis.measurements.axes.p} / ${analysis.measurements.axes.r} / ${analysis.measurements.axes.t}`}</p>
            </div>
          </div>
        </div>

        {/* Full width bottom section */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Diagnostic Findings */}
          <div className="bg-surface-dark p-4 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-text-primary mb-4 border-b border-gray-700 pb-2">Diagnostic Findings</h2>
            <div className="space-y-3">
              <div className="p-3 bg-brand-primary bg-opacity-20 border border-brand-secondary rounded-lg">
                <p className="text-lg font-semibold text-brand-secondary">Primary Interpretation</p>
                <p className="text-text-primary">{analysis.summary}</p>
              </div>
              {analysis.findings.map((finding, index) => (
                <div key={index} className="p-3 bg-background-dark rounded-lg">
                  <div className="flex justify-between items-center">
                    <h3 className="text-md font-semibold text-text-primary">{finding.condition}</h3>
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${getConfidenceColor(finding.confidence)}`}>
                        {finding.confidence}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">{finding.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Explainability */}
          <div className="bg-surface-dark p-4 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-text-primary mb-4 border-b border-gray-700 pb-2">AI Explainability</h2>
            <div className="space-y-3">
              {analysis.explainability.map((item, index) => (
                <div key={index} className="p-3 bg-background-dark rounded-lg">
                  <h3 className="text-md font-semibold text-text-primary">{item.finding}</h3>
                  <p className="text-sm text-text-secondary mt-1 flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-brand-secondary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {item.evidence}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
