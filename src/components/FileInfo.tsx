import { XMarkIcon } from '@heroicons/react/24/outline';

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
    <div className="flex items-center gap-4 rounded-lg border border-ink-100 bg-paper-2/40 px-4 py-3">
      <span className="rounded border border-ink-200 bg-paper px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-500">
        {extensionLabel(file.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-900">
          {file.name}
        </p>
        <p className="text-xs text-ink-500">{formatSize(file.size)}</p>
      </div>
      <button
        onClick={onRemove}
        aria-label="Remove file"
        className="rounded p-1 text-ink-400 transition-colors hover:bg-paper hover:text-accent"
      >
        <XMarkIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
