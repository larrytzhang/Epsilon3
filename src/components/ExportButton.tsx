'use client';

import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import type { ComplianceReport } from '@/lib/types';

interface ExportButtonProps {
  report: ComplianceReport;
}

export default function ExportButton({ report }: ExportButtonProps) {
  const handleExport = () => {
    const json = JSON.stringify(report, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `compliance-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      className="inline-flex items-center gap-1.5 rounded-md border border-ink-200 bg-paper px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-accent hover:text-accent"
    >
      <ArrowDownTrayIcon className="h-4 w-4" />
      Export JSON
    </button>
  );
}
