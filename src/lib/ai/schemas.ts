import { z } from 'zod';

export const ComplianceFindingSchema = z.object({
  id: z.string().describe('Sequential finding ID, e.g. "F-001", "F-002"'),
  severity: z.enum(['critical', 'major', 'minor', 'info']).describe(
    'critical = safety risk or regulatory violation, major = significant gap, minor = improvement area, info = observation'
  ),
  standard: z.string().describe('Standard this relates to, e.g. "Document Structure", "MIL-STD-882 Safety"'),
  requirement: z.string().describe('The specific requirement being evaluated'),
  status: z.enum(['pass', 'fail', 'warning', 'not-applicable']).describe(
    'pass = fully compliant, fail = non-compliant, warning = partially compliant, not-applicable = requirement does not apply to this document type'
  ),
  title: z.string().describe('Short finding title, max 100 chars'),
  description: z.string().describe('Detailed explanation of what was found or what is missing'),
  location: z.string().nullable().describe('Section/step reference in the document where the issue exists, or null if document-wide'),
  recommendation: z.string().nullable().describe('Specific action to fix. Null if status is pass or not-applicable'),
});

export const ComplianceReportSchema = z.object({
  documentTitle: z.string().describe('Title extracted from the document content'),
  documentType: z.string().describe('e.g. "Assembly Procedure", "Test Sequence", "Safety Protocol", "Maintenance Procedure"'),
  overallScore: z.enum(['pass', 'warn', 'fail']).describe(
    'pass = no critical/major findings, warn = major findings but no critical, fail = any critical finding'
  ),
  summary: z.string().describe('2-3 sentence executive summary of compliance status'),
  findings: z.array(ComplianceFindingSchema).describe('All compliance findings, ordered by severity (critical first)'),
  standardsChecked: z.array(z.string()).describe('List of all standard categories evaluated'),
});

// This is the schema we pass to Claude's structured output.
// Metadata (analyzedAt, modelUsed, processingTimeMs) is added by our code, not Claude.
// See FIX 4 in the master plan: this omission is intentional, not a bug.
export type ClaudeComplianceOutput = z.infer<typeof ComplianceReportSchema>;
