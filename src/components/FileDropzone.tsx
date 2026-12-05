import React, { useId, useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { formatBytes } from '../utils/fileHelpers';

interface FileDropzoneProps {
  accept: string;
  multiple?: boolean;
  maxSizeBytes: number;
  label: string;
  hint: string;
  onFilesSelected: (files: File[]) => void;
}

export function FileDropzone({
  accept,
  multiple = false,
  maxSizeBytes,
  label,
  hint,
  onFilesSelected,
}: FileDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    onFilesSelected(Array.from(fileList));
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-8 ${
        dragging
          ? 'border-brand-500 bg-brand-50/70 dark:border-brand-400 dark:bg-brand-950/30'
          : 'border-slate-300 bg-slate-50/70 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900/40 dark:hover:border-brand-500'
      }`}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
        <UploadCloud className="h-6 w-6" aria-hidden="true" />
      </div>

      <p className="text-base font-semibold text-slate-900 dark:text-white">{label}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{hint}</p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Max {formatBytes(maxSizeBytes)} per file • Processed locally on your device
      </p>

      <div className="mt-5">
        <label
          htmlFor={inputId}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-within:ring-2 focus-within:ring-brand-500"
        >
          {multiple ? 'Choose Files' : 'Choose File'}
        </label>
      </div>
    </div>
  );
}
