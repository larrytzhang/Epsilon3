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
 * Top-level report layout. Order is intentional: title, verdict + summary,
 * standards-checked (breadth), findings (the meat), then a quiet metadata
 * footer.
 */
export default function ReportView({ report, onReset }: ReportViewProps) {
  return (
    <div className="w-full max-w-4xl animate-fade-in-up">
      {/* Title row */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-400">
            Compliance report
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-medium leading-tight tracking-tight text-ink-900 sm:text-4xl">
            {report.documentTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-500">{report.documentType}</p>
        </div>
        <div className="flex items-center gap-2">
          <ExportButton report={report} />
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-md border border-ink-200 bg-paper px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowPathIcon className="h-4 w-4" />
            New analysis
          </button>
        </div>
      </div>

      {/* Score + Summary */}
      <div className="mb-10 rounded-lg border border-ink-100 bg-paper-2/40 p-6 sm:p-7">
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
