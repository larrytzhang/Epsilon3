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
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            active === opt.value
              ? 'bg-navy-900 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {opt.label} ({counts[opt.value]})
        </button>
      ))}
    </div>
  );
}
