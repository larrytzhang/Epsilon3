'use client';

import type { ComplianceReport } from '@/lib/types';
import ScoreBadge from './ScoreBadge';
import ReportSummary from './ReportSummary';
import StandardsChecked from './StandardsChecked';
import FindingsSection from './FindingsSection';
import ReportMetadata from './ReportMetadata';
import ExportButton from './ExportButton';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

interface ReportViewProps {
  report: ComplianceReport;
  onReset: () => void;
}

/**
 * Top-level report layout. Order is intentional: title, verdict + summary
 * (the parts a reviewer reads first), standards-checked (proof of breadth),
 * findings (the meat), then a quiet metadata footer.
 */
export default function ReportView({ report, onReset }: ReportViewProps) {
  return (
    <div className="w-full max-w-4xl animate-fade-in-up">
      {/* Title row */}
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Compliance report
          </p>
          <h2 className="mt-1 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
            {report.documentTitle}
          </h2>
          <p className="mt-1 text-sm text-gray-500">{report.documentType}</p>
        </div>
        <div className="flex items-center gap-2">
          <ExportButton report={report} />
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <ArrowPathIcon className="h-4 w-4" />
            New analysis
          </button>
        </div>
      </div>

      {/* Score + Summary */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <ScoreBadge score={report.overallScore} />
          <ReportSummary summary={report.summary} />
        </div>
      </div>

      <StandardsChecked standards={report.standardsChecked} />

      <FindingsSection findings={report.findings} />

      <ReportMetadata metadata={report.metadata} />
    </div>
  );
}
