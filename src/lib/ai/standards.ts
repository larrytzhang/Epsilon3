export interface ComplianceStandard {
  id: string;
  name: string;
  description: string;
}

export const COMPLIANCE_STANDARDS: ComplianceStandard[] = [
  {
    id: 'DOC-STRUCT',
    name: 'Document Structure',
    description: 'Required sections: purpose/scope, safety warnings, prerequisites, equipment/materials list, step-by-step instructions, sign-off/approval blocks.',
  },
  {
    id: 'SAFETY-WARN',
    name: 'Safety & Hazard Warnings (ANSI Z535 / MIL-STD-882)',
    description: 'WARNING/CAUTION/NOTE blocks present and placed BEFORE the hazardous step. Proper severity classification. Hazard consequences stated.',
  },
  {
    id: 'STEP-CLARITY',
    name: 'Step Clarity & Specificity',
    description: 'Instructions are specific, unambiguous, and actionable. No vague language ("ensure proper", "as needed", "approximately"). Each step has one action. Measurable criteria where applicable.',
  },
  {
    id: 'SIGNOFF-VERIF',
    name: 'Sign-off & Verification',
    description: 'Critical steps have independent verification checkpoints. Roles/titles specified for sign-offs. Hold points identified.',
  },
  {
    id: 'REV-CTRL',
    name: 'Revision Control',
    description: 'Document has revision number/letter, effective date, document ID/number, and revision history.',
  },
  {
    id: 'EQUIP-MATL',
    name: 'Equipment & Materials',
    description: 'All tools, materials, and equipment listed with part numbers, specifications, or standards. Calibration requirements noted where applicable.',
  },
  {
    id: 'COND-LOGIC',
    name: 'Conditional Logic & Pass/Fail Criteria',
    description: 'Pass/fail criteria defined for inspections/tests. Contingency steps ("if X fails, do Y") for critical operations. Decision points clearly marked.',
  },
  {
    id: 'TRACE',
    name: 'Traceability & References',
    description: 'References to parent requirements, related procedures, drawing numbers, or specifications included where needed.',
  },
];
