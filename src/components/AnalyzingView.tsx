'use client';

import { useEffect, useState } from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { COMPLIANCE_STANDARDS } from '@/lib/ai';

/**
 * Phased "analyzing" indicator shown while Claude is working.
 *
 * Progress dots animate through the eight standards being checked. The
 * dots are illustrative — the real call is one Claude request — but they
 * orient the reviewer to *what* is being evaluated and how long to wait.
 *
 * No fake progress bar. We tell the truth: ~30s with up-to-60s ceiling.
 */

const STEP_INTERVAL_MS = 1500;

export default function AnalyzingView() {
  const [completed, setCompleted] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setCompleted((n) => Math.min(n + 1, COMPLIANCE_STANDARDS.length));
    }, STEP_INTERVAL_MS);
    const elapsedTimer = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => {
      clearInterval(stepTimer);
      clearInterval(elapsedTimer);
    };
  }, []);

  return (
    <div className="w-full max-w-xl animate-fade-in-up">
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="relative h-3 w-3">
            <span className="absolute inset-0 animate-ping rounded-full bg-info opacity-60" />
            <span className="relative block h-3 w-3 rounded-full bg-info" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Analyzing procedure
            </h2>
            <p className="text-xs text-gray-500">
              Claude is reviewing the document against eight standards &mdash;
              this typically takes ~30 seconds.
            </p>
          </div>
          <span className="ml-auto text-xs font-mono text-gray-400">
            {String(elapsed).padStart(2, '0')}s
          </span>
        </div>

        <ul className="space-y-2">
          {COMPLIANCE_STANDARDS.map((s, i) => {
            const isDone = i < completed;
            const isActive = i === completed;
            return (
              <li
                key={s.id}
                className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors ${
                  isActive ? 'bg-info-bg' : ''
                }`}
              >
                {isDone ? (
                  <CheckCircleIcon className="h-4 w-4 flex-shrink-0 text-pass" />
                ) : isActive ? (
                  <span className="h-4 w-4 flex-shrink-0">
                    <span className="block h-4 w-4 animate-spin rounded-full border-2 border-info border-t-transparent" />
                  </span>
                ) : (
                  <span className="h-4 w-4 flex-shrink-0 rounded-full border-2 border-gray-200" />
                )}
                <span
                  className={
                    isDone
                      ? 'text-gray-500 line-through decoration-gray-300'
                      : isActive
                        ? 'font-medium text-gray-900'
                        : 'text-gray-500'
                  }
                >
                  {s.name}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
