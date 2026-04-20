'use client';

import { SAMPLE_PROCEDURES, type SampleProcedure } from '@/lib/samples';

interface SampleButtonsProps {
  /** Called when the reviewer picks a sample. Parent loads + analyzes it. */
  onPick: (sample: SampleProcedure) => void;
  /** Disable inputs while another action is in flight. */
  disabled?: boolean;
}

/**
 * "Try a sample" row beneath the file drop zone.
 *
 * Why this exists: a cold reviewer (e.g. an Epsilon3 engineer) won't have
 * a procedure document handy. A one-click sample is the difference between
 * a 10-second demo and a closed tab.
 */
export default function SampleButtons({ onPick, disabled }: SampleButtonsProps) {
  return (
    <div className="mt-8">
      <p className="mb-3 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-ink-400">
        Or try a sample
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SAMPLE_PROCEDURES.map((sample) => (
          <button
            key={sample.slug}
            type="button"
            onClick={() => onPick(sample)}
            disabled={disabled}
            className="group flex flex-col items-start gap-1 rounded-lg border border-ink-100 bg-paper-2/40 px-4 py-3 text-left transition-colors hover:border-accent hover:bg-accent-softer disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="text-sm font-medium text-ink-900 group-hover:text-accent">
              {sample.label}
            </span>
            <span className="text-xs leading-snug text-ink-500">
              {sample.expectation}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
