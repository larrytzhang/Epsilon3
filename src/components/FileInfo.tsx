import {
  DocumentTextIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

interface FileInfoProps {
  file: File;
  onRemove: () => void;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function extensionLabel(name: string): string {
  const ext = name.split('.').pop()?.toUpperCase() ?? 'FILE';
  return ext;
}

export default function FileInfo({ file, onRemove }: FileInfoProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-info-bg">
        <DocumentTextIcon className="h-5 w-5 text-info" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">
          {file.name}
        </p>
        <p className="text-xs text-gray-500">
          {extensionLabel(file.name)} &middot; {formatSize(file.size)}
        </p>
      </div>
      <button
        onClick={onRemove}
        aria-label="Remove file"
        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
      >
        <XMarkIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
