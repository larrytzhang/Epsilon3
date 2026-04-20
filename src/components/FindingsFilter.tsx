import type { SeverityFilter } from './FindingsSection';

interface FindingsFilterProps {
  active: SeverityFilter;
  onChange: (f: SeverityFilter) => void;
  counts: Record<SeverityFilter, number>;
}

const OPTIONS: { value: SeverityFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'critical', label: 'Critical' },
  { value: 'major', label: 'Major' },
  { value: 'minor', label: 'Minor' },
  { value: 'info', label: 'Info' },
];

export default function FindingsFilter({
  active,
  onChange,
  counts,
}: FindingsFilterProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            active === opt.value
              ? 'bg-ink-900 text-paper'
              : 'border border-ink-100 bg-paper text-ink-500 hover:border-ink-200 hover:text-ink-900'
          }`}
        >
          {opt.label}
          <span className={`ml-1.5 ${active === opt.value ? 'text-paper/60' : 'text-ink-400'}`}>
            {counts[opt.value]}
          </span>
        </button>
      ))}
    </div>
  );
}
