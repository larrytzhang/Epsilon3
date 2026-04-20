interface AnalyzeButtonProps {
  onClick: () => void;
}

/**
 * Primary CTA on the file-ready view. Solid ink fill so it reads as the
 * unambiguous next action against the cream background.
 */
export default function AnalyzeButton({ onClick }: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-md bg-ink-900 px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      Run compliance analysis
      <span aria-hidden>&rarr;</span>
    </button>
  );
}
