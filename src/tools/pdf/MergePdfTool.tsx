import { useState } from 'react';
import { ArrowDown, ArrowUp, Download, Layers, Loader2, Trash2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_PDF_FILE_SIZE,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  validateFiles,
} from '../../utils/fileHelpers';

interface PdfItem {
  id: string;
  file: File;
  pageCount: number;
}

export function MergePdfTool() {
  const [items, setItems] = useState<PdfItem[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [merging, setMerging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; filename: string; totalPages: number } | null>(
    null
  );

  const handleFilesSelected = async (files: File[]) => {
    setError(null);
    setResult(null);
    const { valid, errors } = validateFiles(files, {
      allowedExtensions: ['pdf'],
      maxFileSize: MAX_PDF_FILE_SIZE,
      maxFiles: 30,
    });
    if (errors.length > 0) setError(errors.join(' '));
    if (valid.length === 0) return;

    setLoadingFiles(true);
    const loaded: PdfItem[] = [];
    const loadErrors: string[] = [];

    for (const file of valid) {
      try {
        const bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        loaded.push({
          id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          pageCount: doc.getPageCount(),
        });
      } catch {
        loadErrors.push(`"${file.name}" could not be read (it may be corrupted or encrypted).`);
      }
    }

    if (loadErrors.length > 0) {
      setError((prev) => [prev, ...loadErrors].filter(Boolean).join(' '));
    }
    setItems((prev) => [...prev, ...loaded]);
    setLoadingFiles(false);
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
    setResult(null);
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setResult(null);
  };

  const handleMerge = async () => {
    if (items.length < 2) {
      setError('Please add at least 2 PDF files to merge.');
      return;
    }
    setMerging(true);
    setError(null);
    setResult(null);

    try {
      const mergedPdf = await PDFDocument.create();
      for (const item of items) {
        const bytes = await item.file.arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const copied = await mergedPdf.copyPages(src, src.getPageIndices());
        copied.forEach((p) => mergedPdf.addPage(p));
      }
      const outBytes = await mergedPdf.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });
      const filename = `${getSafeBaseName(items[0].file.name)}-merged.pdf`;
      setResult({ blob, filename, totalPages: mergedPdf.getPageCount() });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to merge PDFs.');
    } finally {
      setMerging(false);
    }
  };

  const totalQueuedPages = items.reduce((sum, i) => sum + i.pageCount, 0);

  return (
    <div className="space-y-6">
      <FileDropzone
        accept=".pdf,application/pdf"
        multiple
        maxSizeBytes={MAX_PDF_FILE_SIZE}
        label="Drop two or more PDF files to merge"
        hint="Reorder files freely before combining them losslessly"
        onFilesSelected={handleFilesSelected}
      />

      {loadingFiles && (
        <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Reading PDF page counts…
        </p>
      )}

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {items.length} PDF {items.length === 1 ? 'file' : 'files'} • {totalQueuedPages} total pages
            </p>
            <button
              type="button"
              onClick={() => {
                setItems([]);
                setResult(null);
              }}
              className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Clear all
            </button>
          </div>

          <ul className="space-y-2">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {item.file.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.pageCount} {item.pageCount === 1 ? 'page' : 'pages'} • {formatBytes(item.file.size)}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    aria-label={`Move ${item.file.name} up`}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => move(idx, 1)}
                    aria-label={`Move ${item.file.name} down`}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    aria-label={`Remove ${item.file.name}`}
                    className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={merging || items.length < 2}
              onClick={handleMerge}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {merging ? <Loader2 className="h-4 w-4 animate-spin" /> : <Layers className="h-4 w-4" />}
              <span>{merging ? 'Merging PDFs…' : 'Merge PDFs'}</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={() => downloadBlob(result.blob, result.filename)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                <span>
                  Download Merged PDF ({result.totalPages} pages, {formatBytes(result.blob.size)})
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
