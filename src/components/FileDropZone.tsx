'use client';

import { useCallback, useRef, useState } from 'react';
import { ArrowUpTrayIcon } from '@heroicons/react/24/outline';

interface FileDropZoneProps {
  onFileSelect: (file: File) => void;
  /** When true, suppress drag/click handling (e.g. while a sample is loading). */
  disabled?: boolean;
}

/**
 * Drag-and-drop file picker for procedure documents.
 *
 * Accepts PDF / DOCX / TXT. Validation happens in the parent + API; this
 * component only handles the interaction.
 */
export default function FileDropZone({ onFileSelect, disabled }: FileDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (disabled) return;
      if (!isDragging) setIsDragging(true);
    },
    [isDragging, disabled],
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const file = e.dataTransfer.files[0];
      if (file) onFileSelect(file);
    },
    [onFileSelect, disabled],
  );

  const handleClick = useCallback(() => {
    if (disabled) return;
    inputRef.current?.click();
  }, [disabled]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFileSelect(file);
    },
    [onFileSelect],
  );

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
      className={`flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-12 transition-colors ${
        disabled
          ? 'cursor-not-allowed border-ink-100 bg-paper-2/40 opacity-70'
          : isDragging
            ? 'cursor-pointer border-accent bg-accent-softer'
            : 'cursor-pointer border-ink-200 bg-paper-2/40 hover:border-accent hover:bg-accent-softer/60'
      }`}
    >
      <ArrowUpTrayIcon
        className={`mb-3 h-5 w-5 ${isDragging ? 'text-accent' : 'text-ink-400'}`}
      />
      <p className="text-sm font-medium text-ink-900">
        {isDragging ? 'Drop your file here' : 'Drag and drop your procedure document'}
      </p>
      <p className="mt-1 text-xs text-ink-500">
        or click to browse &mdash; PDF, DOCX, or TXT up to 10 MB
      </p>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
        onChange={handleChange}
      />
    </div>
  );
}
