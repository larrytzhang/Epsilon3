interface StandardsCheckedProps {
  standards: string[];
}

/**
 * Pill list of every standard the analyzer evaluated. Reviewer-facing
 * proof that the analysis is comprehensive, not cherry-picked.
 */
export default function StandardsChecked({
  standards,
}: StandardsCheckedProps) {
  return (
    <div className="mb-10">
      <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-400">
        Standards evaluated
      </h3>
      <div className="flex flex-wrap gap-2">
        {standards.map((s) => (
          <span
            key={s}
            className="rounded-md border border-ink-100 bg-paper-2/40 px-2.5 py-1 text-xs font-medium text-ink-700"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
