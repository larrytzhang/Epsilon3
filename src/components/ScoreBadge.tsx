import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
} from '@heroicons/react/24/solid';

interface ScoreBadgeProps {
  score: 'pass' | 'warn' | 'fail';
}

const config = {
  pass: {
    label: 'Pass',
    sub: 'No critical or major findings',
    icon: CheckCircleIcon,
    bg: 'bg-pass-bg',
    border: 'border-pass-border',
    text: 'text-pass',
  },
  warn: {
    label: 'Warning',
    sub: 'Major findings present',
    icon: ExclamationTriangleIcon,
    bg: 'bg-warn-bg',
    border: 'border-warn-border',
    text: 'text-warn',
  },
  fail: {
    label: 'Fail',
    sub: 'Critical findings present',
    icon: XCircleIcon,
    bg: 'bg-fail-bg',
    border: 'border-fail-border',
    text: 'text-fail',
  },
};

/**
 * Top-of-report verdict pill. Combines a color-coded icon, a short label,
 * and a one-line explanation so the reviewer doesn't have to learn the
 * pass / warn / fail rubric.
 */
export default function ScoreBadge({ score }: ScoreBadgeProps) {
  const c = config[score];
  const Icon = c.icon;

  return (
    <div
      className={`flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3 ${c.bg} ${c.border}`}
    >
      <Icon className={`h-9 w-9 ${c.text}`} />
      <div>
        <span className={`block text-base font-bold leading-tight ${c.text}`}>
          {c.label}
        </span>
        <span className="block text-xs leading-tight text-gray-600">
          {c.sub}
        </span>
      </div>
    </div>
  );
}
