interface ScoreBadgeProps {
  score: 'pass' | 'warn' | 'fail';
}

const config = {
  pass: {
    label: 'Pass',
    sub: 'No critical or major findings',
    dot: 'bg-pass',
    ring: 'border-pass-border bg-pass-bg',
    text: 'text-pass',
  },
  warn: {
    label: 'Warning',
    sub: 'Major findings present',
    dot: 'bg-warn',
    ring: 'border-warn-border bg-warn-bg',
    text: 'text-warn',
  },
  fail: {
    label: 'Fail',
    sub: 'Critical findings present',
    dot: 'bg-fail',
    ring: 'border-fail-border bg-fail-bg',
    text: 'text-fail',
  },
};

/**
 * Top-of-report verdict chip. A small status dot + label + one-line
 * explanation. Replaces the previous filled icon badge with something
 * quieter that still carries the signal.
 */
export default function ScoreBadge({ score }: ScoreBadgeProps) {
  const c = config[score];

  return (
    <div
      className={`flex shrink-0 items-center gap-3 rounded-md border px-4 py-3 ${c.ring}`}
    >
      <span className={`block h-2.5 w-2.5 rounded-full ${c.dot}`} />
      <div>
        <span className={`block text-sm font-semibold leading-tight ${c.text}`}>
          {c.label}
        </span>
        <span className="block text-xs leading-tight text-ink-500">
          {c.sub}
        </span>
      </div>
    </div>
  );
}
