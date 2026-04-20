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
    <div className="mb-8">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Standards evaluated
      </h3>
      <div className="flex flex-wrap gap-2">
        {standards.map((s) => (
          <span
            key={s}
            className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
