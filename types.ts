
export interface Axes {
  p: string;
  r: string;
  t: string;
}

export interface Measurements {
  heartRate: string;
  prInterval: string;
  qrsDuration: string;
  qtInterval: string;
  qtc: string;
  axes: Axes;
}

export interface Finding {
  condition: string;
  confidence: string;
  details: string;
}

export interface ExplainabilityItem {
  finding: string;
  evidence: string;
}

export interface ECGAnalysisResult {
  summary: string;
  findings: Finding[];
  measurements: Measurements;
  explainability: ExplainabilityItem[];
}
