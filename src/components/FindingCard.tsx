import type { ComplianceFinding } from '@/lib/types';

interface FindingCardProps {
  finding: ComplianceFinding;
}

const statusConfig: Record<
  ComplianceFinding['status'],
  { dot: string; label: string; labelClass: string }
> = {
  pass: { dot: 'bg-pass', label: 'Pass', labelClass: 'text-pass' },
  fail: { dot: 'bg-fail', label: 'Fail', labelClass: 'text-fail' },
  warning: { dot: 'bg-warn', label: 'Warning', labelClass: 'text-warn' },
  'not-applicable': { dot: 'bg-ink-300', label: 'N/A', labelClass: 'text-ink-500' },
};

const severityStyle: Record<ComplianceFinding['severity'], string> = {
  critical: 'border-fail-border bg-fail-bg text-fail',
  major: 'border-warn-border bg-warn-bg text-warn',
  minor: 'border-info-border bg-info-bg text-info',
  info: 'border-ink-100 bg-paper-2/40 text-ink-500',
};

/**
 * One finding rendered as a card. A small status dot + title + severity
 * chip up top, a dense metadata strip, then the description and an
 * optional recommendation block (only when the finding has one).
 */
export default function FindingCard({ finding }: FindingCardProps) {
  const sc = statusConfig[finding.status];

  return (
    <div className="rounded-lg border border-ink-100 bg-paper p-5 transition-colors hover:border-ink-200">
      <div className="flex flex-wrap items-start gap-3">
        <span className={`mt-1.5 block h-2 w-2 shrink-0 rounded-full ${sc.dot}`} />
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-ink-900">{finding.title}</h4>
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-500">
            <span className={`font-medium ${sc.labelClass}`}>{sc.label}</span>
            <span className="text-ink-300">·</span>
            <span>
              Standard <span className="text-ink-700">{finding.standard}</span>
            </span>
            {finding.location && (
              <>
                <span className="text-ink-300">·</span>
                <span>
                  Location <span className="text-ink-700">{finding.location}</span>
                </span>
              </>
            )}
          </div>
        </div>
        <span
          className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${severityStyle[finding.severity]}`}
        >
          {finding.severity}
        </span>
      </div>

      <p className="mt-3 text-xs italic text-ink-500">
        Requirement: {finding.requirement}
      </p>

      <p className="mt-2 text-sm leading-relaxed text-ink-700">
        {finding.description}
      </p>

      {finding.recommendation && (
        <div className="mt-4 border-l-2 border-accent bg-accent-softer/60 px-4 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
            Recommendation
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-700">
            {finding.recommendation}
          </p>
        </div>
      )}
    </div>
  );
}
