import { ExclamationCircleIcon } from '@heroicons/react/24/solid';

interface ErrorBannerProps {
  error: { code: string; message: string };
  onReset: () => void;
}

/**
 * Maps backend error codes to friendly headlines + recovery hints.
 * Falls back to a generic title when the code is unknown so a stale
 * client never silently hides new server errors.
 */
const FRIENDLY: Record<string, { title: string; hint: string }> = {
  RATE_LIMITED: {
    title: 'Easy there — rate limit reached',
    hint: 'This demo caps requests per IP to keep API costs in check. Wait a few minutes and try again.',
  },
  DOC_TOO_LONG: {
    title: 'Document is too long for the demo',
    hint: 'Try a single procedure section, or use one of the bundled samples.',
  },
  FILE_TOO_LARGE: {
    title: 'File is too large',
    hint: 'Upload a file under 10 MB, or use one of the bundled samples.',
  },
  EMPTY_FILE: {
    title: 'That file appears to be empty',
    hint: 'Pick a file with actual document text inside.',
  },
  INVALID_FILE_TYPE: {
    title: 'File type not supported',
    hint: 'Upload a PDF, DOCX, or TXT file. Other formats are not handled by this demo.',
  },
  PARSE_ERROR: {
    title: "Couldn't read the document",
    hint: 'The file might be corrupted, password-protected, or scanned without OCR. Try a different copy or one of the samples.',
  },
  AI_ERROR: {
    title: 'Claude analysis failed',
    hint: 'The model returned an error. This is usually transient — please try again.',
  },
  NETWORK_ERROR: {
    title: 'Network error',
    hint: 'The demo server is unreachable. Check your connection and retry.',
  },
  SAMPLE_LOAD_ERROR: {
    title: "Couldn't load the sample",
    hint: 'Try uploading your own file instead.',
  },
  INVALID_RESPONSE: {
    title: 'Unexpected server response',
    hint: 'The server returned something the client couldn\u2019t parse. Please try again.',
  },
  INTERNAL_ERROR: {
    title: 'Something went wrong',
    hint: 'An unexpected error occurred on the server.',
  },
};

export default function ErrorBanner({ error, onReset }: ErrorBannerProps) {
  const friendly = FRIENDLY[error.code] ?? {
    title: 'Analysis failed',
    hint: error.message,
  };

  return (
    <div className="w-full max-w-lg animate-fade-in-up">
      <div className="rounded-xl border border-fail-border bg-fail-bg p-6">
        <div className="flex items-start gap-3">
          <ExclamationCircleIcon className="mt-0.5 h-6 w-6 flex-shrink-0 text-fail" />
          <div className="flex-1">
            <h2 className="text-base font-semibold text-gray-900">
              {friendly.title}
            </h2>
            <p className="mt-1 text-sm text-gray-700">{friendly.hint}</p>
            {error.message !== friendly.hint && (
              <p className="mt-2 text-xs text-gray-500">
                <span className="font-mono">{error.code}</span> &mdash; {error.message}
              </p>
            )}
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button
            onClick={onReset}
            className="rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800"
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}
