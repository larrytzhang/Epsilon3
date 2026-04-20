'use client';

import { useState, useMemo } from 'react';
import type { ComplianceFinding } from '@/lib/types';
import FindingsFilter from './FindingsFilter';
import FindingCard from './FindingCard';

interface FindingsSectionProps {
  findings: ComplianceFinding[];
}

export type SeverityFilter = 'all' | 'critical' | 'major' | 'minor' | 'info';

const SEVERITY_ORDER: Record<string, number> = {
  critical: 0,
  major: 1,
  minor: 2,
  info: 3,
};

export default function FindingsSection({ findings }: FindingsSectionProps) {
  const [filter, setFilter] = useState<SeverityFilter>('all');

  const filtered = useMemo(() => {
    const list =
      filter === 'all'
        ? findings
        : findings.filter((f) => f.severity === filter);
    return [...list].sort(
      (a, b) =>
        (SEVERITY_ORDER[a.severity] ?? 4) - (SEVERITY_ORDER[b.severity] ?? 4),
    );
  }, [findings, filter]);

  const counts = useMemo(() => {
    const c = { all: findings.length, critical: 0, major: 0, minor: 0, info: 0 };
    findings.forEach((f) => {
      c[f.severity]++;
    });
    return c;
  }, [findings]);

  return (
    <div className="mb-8">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
        Findings ({filtered.length})
      </h3>
      <FindingsFilter
        active={filter}
        onChange={setFilter}
        counts={counts}
      />
      <div className="mt-4 space-y-3">
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-400">
            No findings match this filter.
          </p>
        )}
        {filtered.map((f) => (
          <FindingCard key={f.id} finding={f} />
        ))}
      </div>
    </div>
  );
}
