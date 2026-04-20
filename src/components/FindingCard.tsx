import type { ComplianceFinding } from '@/lib/types';
import {
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  MinusCircleIcon,
} from '@heroicons/react/24/solid';

interface FindingCardProps {
  finding: ComplianceFinding;
}

const statusConfig: Record<
  ComplianceFinding['status'],
  { icon: typeof CheckCircleIcon; color: string; label: string }
> = {
  pass: { icon: CheckCircleIcon, color: 'text-pass', label: 'Pass' },
  fail: { icon: XCircleIcon, color: 'text-fail', label: 'Fail' },
  warning: {
    icon: ExclamationTriangleIcon,
    color: 'text-warn',
    label: 'Warning',
  },
  'not-applicable': {
    icon: MinusCircleIcon,
    color: 'text-gray-400',
    label: 'N/A',
  },
};

const severityStyle: Record<ComplianceFinding['severity'], string> = {
  critical: 'bg-fail/10 text-fail border-fail-border',
  major: 'bg-warn/10 text-warn border-warn-border',
  minor: 'bg-info/10 text-info border-info-border',
  info: 'bg-gray-100 text-gray-600 border-gray-200',
};

/**
 * One finding rendered as a card. Layout: icon + title + severity chip on
 * top, dense metadata strip, then description, then a recommendation block
 * (only if the finding has one — pass/N-A findings don't need fixing).
 */
export default function FindingCard({ finding }: FindingCardProps) {
  const sc = statusConfig[finding.status];
  const Icon = sc.icon;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm">
      <div className="flex flex-wrap items-start gap-2">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${sc.color}`} />
        <h4 className="flex-1 text-sm font-semibold text-gray-900">
          {finding.title}
        </h4>
        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${severityStyle[finding.severity]}`}
        >
          {finding.severity}
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
        <span>
          Standard: <span className="font-medium text-gray-700">{finding.standard}</span>
        </span>
        {finding.location && (
          <span>
            Location: <span className="font-medium text-gray-700">{finding.location}</span>
          </span>
        )}
      </div>

      <p className="mt-2 text-xs italic text-gray-500">
        Requirement: {finding.requirement}
      </p>

      <p className="mt-2 text-sm leading-relaxed text-gray-700">
        {finding.description}
      </p>

      {finding.recommendation && (
        <div className="mt-3 rounded-md border border-info-border bg-info-bg p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-info">
            Recommendation
          </p>
          <p className="mt-1 text-sm leading-relaxed text-gray-700">
            {finding.recommendation}
          </p>
        </div>
      )}
    </div>
  );
}
