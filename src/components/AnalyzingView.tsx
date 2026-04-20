'use client';

import { useEffect, useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';
import { COMPLIANCE_STANDARDS } from '@/lib/ai';

/**
 * Phased "analyzing" indicator shown while Claude is working.
 *
 * Progress dots animate through the eight standards being checked. The
 * cadence is illustrative — the real call is one Claude request — but it
 * orients the reviewer to *what* is being evaluated and how long to wait.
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
      <div className="rounded-lg border border-ink-100 bg-paper-2/40 p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="relative h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative block h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-medium text-ink-900">
              Analyzing procedure
            </h2>
            <p className="text-xs text-ink-500">
              Reviewing the document against eight standards — typically ~30 seconds.
            </p>
          </div>
          <span className="ml-auto font-mono text-xs text-ink-400">
            {String(elapsed).padStart(2, '0')}s
          </span>
        </div>

        <ul className="space-y-1">
          {COMPLIANCE_STANDARDS.map((s, i) => {
            const isDone = i < completed;
            const isActive = i === completed;
            return (
              <li
                key={s.id}
                className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm"
              >
                {isDone ? (
                  <CheckIcon className="h-4 w-4 flex-shrink-0 text-accent" strokeWidth={2.5} />
                ) : isActive ? (
                  <span className="h-4 w-4 flex-shrink-0">
                    <span className="block h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                  </span>
                ) : (
                  <span className="h-4 w-4 flex-shrink-0 rounded-full border border-ink-200" />
                )}
                <span
                  className={
                    isDone
                      ? 'text-ink-400'
                      : isActive
                        ? 'font-medium text-ink-900'
                        : 'text-ink-500'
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
