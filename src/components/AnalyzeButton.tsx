import { ShieldCheckIcon } from '@heroicons/react/24/solid';

interface AnalyzeButtonProps {
  onClick: () => void;
}

/**
 * Primary CTA on the file-ready view. High-contrast navy fill so it reads
 * as the unambiguous next action; "magic" sparkle hint via subtle gradient
 * on hover.
 */
export default function AnalyzeButton({ onClick }: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-info"
    >
      <ShieldCheckIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
      Run compliance analysis
    </button>
  );
}
