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
      <h2 className="mb-2 text-center text-2xl font-bold text-gray-900">
        Ready to analyze
      </h2>
      <p className="mb-6 text-center text-sm text-gray-500">
        Click the button below to send this document to Claude.
      </p>
      <FileInfo file={file} onRemove={onRemove} />
      <div className="mt-6 flex justify-center">
        <AnalyzeButton onClick={onAnalyze} />
      </div>
    </div>
  );
}
