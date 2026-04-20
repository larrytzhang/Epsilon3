export type Severity = "critical" | "major" | "minor" | "info";
export type FindingStatus = "pass" | "fail" | "warning" | "not-applicable";
export type OverallScore = "pass" | "warn" | "fail";

export interface ComplianceFinding {
  id: string;
  severity: Severity;
  standard: string;
  requirement: string;
  status: FindingStatus;
  title: string;
  description: string;
  location: string | null;
  recommendation: string | null;
}

export interface ComplianceReport {
  documentTitle: string;
  documentType: string;
  overallScore: OverallScore;
  summary: string;
  findings: ComplianceFinding[];
  standardsChecked: string[];
  metadata: {
    analyzedAt: string;
    modelUsed: string;
    processingTimeMs: number;
  };
}

export interface AnalysisInput {
  documentText: string;
  metadata: {
    filename: string;
    fileType: string;
    pageCount: number;
  };
}
