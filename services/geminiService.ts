import { GoogleGenAI, Type } from "@google/genai";
import type { ECGAnalysisResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ecgAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: 'A concise overall summary of the ECG findings.'
    },
    findings: {
      type: Type.ARRAY,
      description: 'A list of detected conditions or abnormalities.',
      items: {
        type: Type.OBJECT,
        properties: {
          condition: { type: Type.STRING, description: 'The name of the detected condition (e.g., "Normal Sinus Rhythm", "ST-Elevation Myocardial Infarction").' },
          confidence: { type: Type.STRING, description: 'Confidence level of the finding (e.g., "High", "Medium", "Low").' },
          details: { type: Type.STRING, description: 'Additional details about the finding.' },
        },
        required: ['condition', 'confidence', 'details'],
      },
    },
    measurements: {
      type: Type.OBJECT,
      description: 'Quantitative measurements from the ECG.',
      properties: {
        heartRate: { type: Type.STRING, description: 'Heart Rate in beats per minute (BPM).' },
        prInterval: { type: Type.STRING, description: 'PR Interval in milliseconds (ms).' },
        qrsDuration: { type: Type.STRING, description: 'QRS Duration in milliseconds (ms).' },
        qtInterval: { type: Type.STRING, description: 'QT Interval in milliseconds (ms).' },
        qtc: { type: Type.STRING, description: 'Corrected QT Interval (QTc) in milliseconds (ms).' },
        axes: {
          type: Type.OBJECT,
          properties: {
            p: { type: Type.STRING, description: 'P wave axis in degrees.' },
            r: { type: Type.STRING, description: 'R wave axis in degrees.' },
            t: { type: Type.STRING, description: 'T wave axis in degrees.' },
          },
          required: ['p', 'r', 't'],
        },
      },
      required: ['heartRate', 'prInterval', 'qrsDuration', 'qtInterval', 'qtc', 'axes'],
    },
    explainability: {
      type: Type.ARRAY,
      description: "Explanation of which ECG features led to the AI's conclusions.",
      items: {
        type: Type.OBJECT,
        properties: {
          finding: { type: Type.STRING, description: 'The diagnostic finding this evidence supports.' },
          evidence: { type: Type.STRING, description: 'Description of the waveform feature (e.g., "ST-segment elevation in leads V2-V4", "Wide QRS complex").' },
        },
        required: ['finding', 'evidence'],
      },
    },
  },
  required: ['summary', 'findings', 'measurements', 'explainability'],
};


export const analyzeECG = async (imageBase64: string): Promise<ECGAnalysisResult> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageBase64,
    },
  };

  const textPart = {
    text: `You are an expert cardiologist AI. Analyze this 12-lead ECG image.
    Provide a detailed interpretation including:
    1. A summary of the overall rhythm and findings.
    2. A list of all identified conditions, their confidence level, and details.
    3. Precise measurements for heart rate, PR interval, QRS duration, QT interval, QTc, and P/R/T axes.
    4. An explainability section linking specific findings to visual evidence in the ECG leads.
    
    Return the analysis ONLY in the provided JSON format. Do not include any markdown formatting like \`\`\`json.`,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro', // Using a powerful model for complex medical image analysis
      contents: { parts: [textPart, imagePart] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: ecgAnalysisSchema,
        temperature: 0.2, // Lower temperature for more deterministic medical analysis
      }
    });

    const text = response.text.trim();
    const result = JSON.parse(text);
    return result as ECGAnalysisResult;
  } catch (error) {
    console.error("Error analyzing ECG with Gemini:", error);
    throw new Error("Failed to get a valid analysis from the AI. The model may be unable to process the image, or an API error occurred.");
  }
};
