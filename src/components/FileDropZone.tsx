'use client';

import { useCallback, useRef, useState } from 'react';
import { CloudArrowUpIcon } from '@heroicons/react/24/outline';

interface FileDropZoneProps {
  onFileSelect: (file: File) => void;
  /** When true, suppress drag/click handling (e.g. while a sample is loading). */
  disabled?: boolean;
}

/**
 * Drag-and-drop file picker for procedure documents.
 *
 * Accepts PDF / DOCX / TXT, validates only the most basic things here
 * (the parent runs MIME + size checks; the API does deeper validation).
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
      className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 transition-colors ${
        disabled
          ? 'cursor-not-allowed border-gray-200 bg-gray-50 opacity-70'
          : isDragging
            ? 'cursor-pointer border-info bg-info-bg'
            : 'cursor-pointer border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50'
      }`}
    >
      <CloudArrowUpIcon
        className={`mb-4 h-12 w-12 ${isDragging ? 'text-info' : 'text-gray-400'}`}
      />
      <p className="text-base font-medium text-gray-700">
        {isDragging ? 'Drop your file here' : 'Drag and drop your procedure document'}
      </p>
      <p className="mt-1 text-sm text-gray-500">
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
