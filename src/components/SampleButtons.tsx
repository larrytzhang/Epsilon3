'use client';

import { DocumentTextIcon } from '@heroicons/react/24/outline';
import { SAMPLE_PROCEDURES, type SampleProcedure } from '@/lib/samples';

interface SampleButtonsProps {
  /** Called when the reviewer picks a sample. Parent loads + analyzes it. */
  onPick: (sample: SampleProcedure) => void;
  /** Disable inputs while another action is in flight. */
  disabled?: boolean;
}

/**
 * Renders the "Try a sample procedure" row beneath the file drop zone.
 *
 * Why this exists: a cold reviewer (e.g. an Epsilon3 engineer) won't have
 * a procedure document handy. A one-click sample is the difference between
 * a 10-second demo and a closed tab.
 */
export default function SampleButtons({ onPick, disabled }: SampleButtonsProps) {
  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
          Or try a sample
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SAMPLE_PROCEDURES.map((sample) => (
          <button
            key={sample.slug}
            type="button"
            onClick={() => onPick(sample)}
            disabled={disabled}
            className="group flex flex-col items-start gap-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-left transition-all hover:border-info hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            <div className="flex items-center gap-2">
              <DocumentTextIcon className="h-4 w-4 text-info" />
              <span className="text-sm font-semibold text-gray-900">
                {sample.label}
              </span>
            </div>
            <span className="text-xs leading-snug text-gray-500">
              {sample.expectation}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
