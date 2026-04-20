'use client';

import { useReducer, useCallback } from 'react';
import type { ComplianceReport } from '@/lib/types';
import { resolveFileType, MAX_FILE_SIZE_BYTES } from '@/lib/constants';
import { fetchSampleAsFile, type SampleProcedure } from '@/lib/samples';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LandingView from '@/components/LandingView';
import FileReadyView from '@/components/FileReadyView';
import AnalyzingView from '@/components/AnalyzingView';
import ReportView from '@/components/ReportView';
import ErrorBanner from '@/components/ErrorBanner';

type AppPhase = 'landing' | 'file-ready' | 'analyzing' | 'report' | 'error';

interface AppState {
  phase: AppPhase;
  file: File | null;
  report: ComplianceReport | null;
  error: { code: string; message: string } | null;
  /** True while we're fetching a bundled sample before it shows up as a file. */
  loadingSample: boolean;
}

type AppAction =
  | { type: 'SAMPLE_LOAD_START' }
  | { type: 'FILE_SELECTED'; file: File }
  | { type: 'FILE_REMOVED' }
  | { type: 'ANALYZE_START' }
  | { type: 'ANALYZE_SUCCESS'; report: ComplianceReport }
  | { type: 'ANALYZE_ERROR'; error: { code: string; message: string } }
  | { type: 'RESET' };

const initialState: AppState = {
  phase: 'landing',
  file: null,
  report: null,
  error: null,
  loadingSample: false,
};

/**
 * State reducer for the single-page demo flow.
 *
 * Phases progress: landing → file-ready → analyzing → (report | error).
 * `loadingSample` is a transient boolean for the brief window between
 * picking a sample and the file landing in state.
 */
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SAMPLE_LOAD_START':
      return { ...state, loadingSample: true, error: null };
    case 'FILE_SELECTED':
      return {
        ...state,
        phase: 'file-ready',
        file: action.file,
        error: null,
        loadingSample: false,
      };
    case 'FILE_REMOVED':
      return { ...state, phase: 'landing', file: null };
    case 'ANALYZE_START':
      return { ...state, phase: 'analyzing' };
    case 'ANALYZE_SUCCESS':
      return { ...state, phase: 'report', report: action.report };
    case 'ANALYZE_ERROR':
      return {
        ...state,
        phase: 'error',
        error: action.error,
        file: null,
        loadingSample: false,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

/**
 * Validate a File against demo constraints (type + size). Returns null on
 * success, or a structured error suitable for the ANALYZE_ERROR action.
 */
function validateFile(
  file: File,
): { code: string; message: string } | null {
  const fileType = resolveFileType(file.type, file.name);
  if (!fileType) {
    return {
      code: 'INVALID_FILE_TYPE',
      message: 'Unsupported file type. Please upload a PDF, DOCX, or TXT file.',
    };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      code: 'FILE_TOO_LARGE',
      message: 'File exceeds 10 MB limit. Please upload a smaller file.',
    };
  }
  if (file.size === 0) {
    return { code: 'EMPTY_FILE', message: 'The selected file is empty.' };
  }
  return null;
}

export default function Home() {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const handleFileSelect = useCallback((file: File) => {
    const error = validateFile(file);
    if (error) {
      dispatch({ type: 'ANALYZE_ERROR', error });
      return;
    }
    dispatch({ type: 'FILE_SELECTED', file });
  }, []);

  const handlePickSample = useCallback(async (sample: SampleProcedure) => {
    dispatch({ type: 'SAMPLE_LOAD_START' });
    try {
      const file = await fetchSampleAsFile(sample);
      dispatch({ type: 'FILE_SELECTED', file });
    } catch (err) {
      dispatch({
        type: 'ANALYZE_ERROR',
        error: {
          code: 'SAMPLE_LOAD_ERROR',
          message:
            err instanceof Error
              ? err.message
              : 'Could not load the sample procedure. Try uploading a file instead.',
        },
      });
    }
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!state.file) return;
    dispatch({ type: 'ANALYZE_START' });

    try {
      const formData = new FormData();
      formData.append('file', state.file);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      // Parse the body defensively — a server that returned a non-JSON
      // response (e.g. an HTML error page from a misconfigured proxy)
      // shouldn't crash the client.
      let data: { success?: boolean; report?: ComplianceReport; error?: { code: string; message: string } } | null = null;
      try {
        data = await response.json();
      } catch {
        dispatch({
          type: 'ANALYZE_ERROR',
          error: {
            code: 'INVALID_RESPONSE',
            message: `Server returned an invalid response (HTTP ${response.status}). Please try again.`,
          },
        });
        return;
      }

      if (!response.ok || !data?.success || !data.report) {
        dispatch({
          type: 'ANALYZE_ERROR',
          error: data?.error ?? {
            code: 'UNKNOWN',
            message: 'An unexpected error occurred.',
          },
        });
        return;
      }

      dispatch({ type: 'ANALYZE_SUCCESS', report: data.report });
    } catch {
      dispatch({
        type: 'ANALYZE_ERROR',
        error: {
          code: 'NETWORK_ERROR',
          message:
            'Unable to reach the server. Check your connection and try again.',
        },
      });
    }
  }, [state.file]);

  const handleReset = useCallback(() => dispatch({ type: 'RESET' }), []);
  const handleRemoveFile = useCallback(
    () => dispatch({ type: 'FILE_REMOVED' }),
    [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex flex-1 flex-col items-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {state.phase === 'landing' && (
          <LandingView
            onFileSelect={handleFileSelect}
            onPickSample={handlePickSample}
            busy={state.loadingSample}
          />
        )}
        {state.phase === 'file-ready' && state.file && (
          <FileReadyView
            file={state.file}
            onAnalyze={handleAnalyze}
            onRemove={handleRemoveFile}
          />
        )}
        {state.phase === 'analyzing' && <AnalyzingView />}
        {state.phase === 'report' && state.report && (
          <ReportView report={state.report} onReset={handleReset} />
        )}
        {state.phase === 'error' && state.error && (
          <ErrorBanner error={state.error} onReset={handleReset} />
        )}
      </main>
      <Footer />
    </div>
  );
}
