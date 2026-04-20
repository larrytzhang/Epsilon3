import FileDropZone from './FileDropZone';
import SampleButtons from './SampleButtons';
import type { SampleProcedure } from '@/lib/samples';

interface LandingViewProps {
  onFileSelect: (file: File) => void;
  onPickSample: (sample: SampleProcedure) => void;
  /** True while a sample is being fetched / file is queued. */
  busy?: boolean;
}

/**
 * Landing page rendered before any file is selected.
 *
 * Hero sets context, drop zone + samples let the reviewer start in one click,
 * and a quiet fact strip at the bottom tells them what the output contains
 * without resorting to colorful template chrome.
 */
export default function LandingView({
  onFileSelect,
  onPickSample,
  busy,
}: LandingViewProps) {
  return (
    <div className="w-full max-w-2xl animate-fade-in-up">
      {/* Hero */}
      <div className="mb-12 text-center">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-ink-400">
          A portfolio demo for Epsilon3
        </p>
        <h2 className="font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
          Turn raw procedure docs into compliance reports.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
          Drop a PDF, DOCX, or TXT procedure and Claude returns a structured
          compliance report against eight aerospace standards.
        </p>
      </div>

      {/* Drop zone */}
      <FileDropZone onFileSelect={onFileSelect} disabled={busy} />

      {/* Sample buttons — one-click demo path */}
      <SampleButtons onPick={onPickSample} disabled={busy} />

      {/* Quiet fact strip — replaces boxed colored icons */}
      <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-ink-100 pt-10 sm:grid-cols-3">
        <FactItem
          label="Standards evaluated"
          value="AS9100 · MIL-STD-882 · ANSI Z535 · NASA-STD + more"
        />
        <FactItem
          label="Typical turnaround"
          value="~30 seconds per document"
        />
        <FactItem
          label="Output"
          value="Structured JSON with citations and recommendations"
        />
      </dl>
    </div>
  );
}

/**
 * Single fact item in the bottom strip — small uppercase label + one-line
 * description. Keeps the hero-to-dropzone path uncluttered.
 */
function FactItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-400">
        {label}
      </dt>
      <dd className="mt-2 text-sm leading-snug text-ink-700">{value}</dd>
    </div>
  );
}
