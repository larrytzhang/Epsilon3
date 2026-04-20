import FileInfo from './FileInfo';
import AnalyzeButton from './AnalyzeButton';

interface FileReadyViewProps {
  file: File;
  onAnalyze: () => void;
  onRemove: () => void;
}

export default function FileReadyView({
  file,
  onAnalyze,
  onRemove,
}: FileReadyViewProps) {
  return (
    <div className="w-full max-w-lg animate-fade-in-up">
      <h2 className="mb-2 text-center font-[family-name:var(--font-serif)] text-3xl font-medium tracking-tight text-ink-900">
        Ready to analyze
      </h2>
      <p className="mb-8 text-center text-sm text-ink-500">
        Claude will review this document against eight aerospace standards.
      </p>
      <FileInfo file={file} onRemove={onRemove} />
      <div className="mt-8 flex justify-center">
        <AnalyzeButton onClick={onAnalyze} />
      </div>
    </div>
  );
}
