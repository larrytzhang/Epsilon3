import {
  DocumentMagnifyingGlassIcon,
  ShieldCheckIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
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
 * Three jobs:
 *   1) Tell the reviewer what this is and who built it (hero).
 *   2) Let them try it in one click (sample buttons), or upload their own (drop zone).
 *   3) Set expectations for what the report will look like (value props).
 */
export default function LandingView({
  onFileSelect,
  onPickSample,
  busy,
}: LandingViewProps) {
  return (
    <div className="w-full max-w-3xl animate-fade-in-up">
      {/* Hero */}
      <div className="mb-8 text-center">
        <span className="inline-flex items-center rounded-full border border-info-border bg-info-bg px-3 py-1 text-xs font-semibold uppercase tracking-wider text-info">
          Demo prototype
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Turn raw procedure docs into compliance reports
        </h2>
        <p className="mt-3 text-base text-gray-600 sm:text-lg">
          A working prototype of <span className="font-semibold text-gray-900">Epsilon3&rsquo;s &ldquo;Adapt with AI&rdquo;</span> workflow:
          drop a PDF, DOCX, or TXT procedure and Claude returns a structured
          compliance report against eight aerospace standards.
        </p>
      </div>

      {/* Drop zone */}
      <FileDropZone onFileSelect={onFileSelect} disabled={busy} />

      {/* Sample buttons — one-click demo path */}
      <SampleButtons onPick={onPickSample} disabled={busy} />

      {/* Value props */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ValueProp
          icon={<DocumentMagnifyingGlassIcon className="h-5 w-5 text-info" />}
          title="Eight standards"
          desc="AS9100, MIL-STD-882, ANSI Z535, NASA-STD, and more."
        />
        <ValueProp
          icon={<ShieldCheckIcon className="h-5 w-5 text-pass" />}
          title="Actionable findings"
          desc="Each gap cites a section and a specific recommendation."
        />
        <ValueProp
          icon={<ClockIcon className="h-5 w-5 text-warn" />}
          title="~30 seconds"
          desc="Structured JSON output you can export and pipe anywhere."
        />
      </div>
    </div>
  );
}

/**
 * Single value-prop tile shown under the drop zone.
 */
function ValueProp({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-gray-50">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm leading-snug text-gray-500">{desc}</p>
    </div>
  );
}
