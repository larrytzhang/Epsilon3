import { describe, it, expect } from 'vitest';
import { ComplianceReportSchema } from '../../lib/ai/schemas';

describe('ComplianceReportSchema', () => {
  const validReport = {
    documentTitle: 'Thermal Blanket Installation',
    documentType: 'Assembly Procedure',
    overallScore: 'warn' as const,
    summary: 'The procedure covers thermal blanket installation but lacks safety warnings before adhesive steps. Revision control is present.',
    findings: [
      {
        id: 'F-001',
        severity: 'critical' as const,
        standard: 'Safety & Hazard Warnings (ANSI Z535 / MIL-STD-882)',
        requirement: 'WARNING/CAUTION blocks must appear BEFORE hazardous steps',
        status: 'fail' as const,
        title: 'Missing safety warning before adhesive step',
        description: 'Step 5.2 uses adhesive with no preceding warning.',
        location: 'Section 5, Step 5.2',
        recommendation: 'Add WARNING block before Step 5.2.',
      },
      {
        id: 'F-002',
        severity: 'info' as const,
        standard: 'Revision Control',
        requirement: 'Document has revision number and effective date',
        status: 'pass' as const,
        title: 'Revision control present',
        description: 'Rev C, dated 2024-11-15.',
        location: 'Header',
        recommendation: null,
      },
    ],
    standardsChecked: [
      'Document Structure',
      'Safety & Hazard Warnings (ANSI Z535 / MIL-STD-882)',
      'Step Clarity & Specificity',
      'Sign-off & Verification',
      'Revision Control',
      'Equipment & Materials',
      'Conditional Logic & Pass/Fail Criteria',
      'Traceability & References',
    ],
  };

  it('accepts a valid report', () => {
    const result = ComplianceReportSchema.safeParse(validReport);
    expect(result.success).toBe(true);
  });

  it('rejects missing documentTitle', () => {
    const { documentTitle, ...rest } = validReport;
    const result = ComplianceReportSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects invalid severity', () => {
    const bad = {
      ...validReport,
      findings: [{ ...validReport.findings[0], severity: 'extreme' }],
    };
    const result = ComplianceReportSchema.safeParse(bad);
    expect(result.success).toBe(false);
  });

  it('rejects invalid overallScore', () => {
    const bad = { ...validReport, overallScore: 'unknown' };
    const result = ComplianceReportSchema.safeParse(bad);
    expect(result.success).toBe(false);
  });

  it('requires recommendation to be string or null', () => {
    const bad = {
      ...validReport,
      findings: [{ ...validReport.findings[0], recommendation: 123 }],
    };
    const result = ComplianceReportSchema.safeParse(bad);
    expect(result.success).toBe(false);
  });
});
