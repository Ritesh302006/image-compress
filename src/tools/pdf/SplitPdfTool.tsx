import { useState } from 'react';
import { Archive, Download, Loader2, Scissors } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_PDF_FILE_SIZE,
  createZipAndDownload,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  parsePageGroups,
  validateFiles,
} from '../../utils/fileHelpers';

type SplitMode = 'every' | 'chunk' | 'ranges';

interface SplitPart {
  name: string;
  label: string;
  blob: Blob;
}

export function SplitPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [mode, setMode] = useState<SplitMode>('every');
  const [chunkSize, setChunkSize] = useState(2);
  const [rangesInput, setRangesInput] = useState('1-2');
  const [splitting, setSplitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [parts, setParts] = useState<SplitPart[]>([]);

  const handleFilesSelected = async (files: File[]) => {
    setError(null);
    setParts([]);
    const { valid, errors } = validateFiles(files, {
      allowedExtensions: ['pdf'],
      maxFileSize: MAX_PDF_FILE_SIZE,
      maxFiles: 1,
    });
    if (errors.length > 0) setError(errors.join(' '));
    const chosen = valid[0];
    if (!chosen) return;

    try {
      const bytes = await chosen.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const count = doc.getPageCount();
      setFile(chosen);
      setTotalPages(count);
      setRangesInput(count > 1 ? `1-${Math.ceil(count / 2)}, ${Math.ceil(count / 2) + 1}-${count}` : '1');
    } catch {
      setError('Unable to read this PDF. Please check that it is valid and not password-protected.');
    }
  };

  const handleSplit = async () => {
    if (!file) return;
    setSplitting(true);
    setError(null);
    setParts([]);

    try {
      const bytes = await file.arrayBuffer();
      const srcDoc = await PDFDocument.load(bytes);
      const count = srcDoc.getPageCount();
      let groups: number[][] = [];

      if (mode === 'every') {
        groups = Array.from({ length: count }, (_, idx) => [idx]);
      } else if (mode === 'chunk') {
        const size = Math.max(1, Math.min(count, chunkSize));
        for (let i = 0; i < count; i += size) {
          const group: number[] = [];
          for (let j = i; j < Math.min(i + size, count); j++) group.push(j);
          groups.push(group);
        }
      } else {
        groups = parsePageGroups(rangesInput, count);
      }

      const base = getSafeBaseName(file.name);
      const outputParts: SplitPart[] = [];

      for (let i = 0; i < groups.length; i++) {
        const group = groups[i];
        const newDoc = await PDFDocument.create();
        const copied = await newDoc.copyPages(srcDoc, group);
        copied.forEach((p) => newDoc.addPage(p));
        const outBytes = await newDoc.save({ useObjectStreams: true });
        const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });
        const first = group[0] + 1;
        const last = group[group.length - 1] + 1;
        const label = group.length === 1 ? `Page ${first}` : `Pages ${first}–${last}`;
        outputParts.push({
          name: `${base}-part-${i + 1}.pdf`,
          label,
          blob,
        });
      }

      setParts(outputParts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to split PDF.');
    } finally {
      setSplitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept=".pdf,application/pdf"
        maxSizeBytes={MAX_PDF_FILE_SIZE}
        label="Drop a PDF file here to split"
        hint="Divide into single pages, equal chunks, or custom ranges"
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {file && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{file.name}</p>
              <p className="text-xs text-slate-500">
                {totalPages} {totalPages === 1 ? 'page' : 'pages'} • {formatBytes(file.size)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setParts([]);
              }}
              className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Remove
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { id: 'every' as const, title: 'Every Page', desc: '1 PDF per page' },
              { id: 'chunk' as const, title: 'Fixed Interval', desc: 'Every N pages' },
              { id: 'ranges' as const, title: 'Custom Ranges', desc: 'e.g. 1-3, 4, 5-8' },
            ].map((opt) => (
              <label
                key={opt.id}
                className={`cursor-pointer rounded-xl border p-3.5 transition ${
                  mode === opt.id
                    ? 'border-brand-600 bg-brand-50/70 dark:border-brand-500 dark:bg-brand-950/30'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="split-mode"
                  value={opt.id}
                  checked={mode === opt.id}
                  onChange={() => {
                    setMode(opt.id);
                    setParts([]);
                  }}
                  className="sr-only"
                />
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{opt.title}</div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{opt.desc}</div>
              </label>
            ))}
          </div>

          {mode === 'chunk' && (
            <div className="max-w-xs">
              <label htmlFor="split-chunk" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Pages per file
              </label>
              <input
                id="split-chunk"
                type="number"
                min={1}
                max={Math.max(1, totalPages)}
                value={chunkSize}
                onChange={(e) => setChunkSize(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          )}

          {mode === 'ranges' && (
            <div>
              <label htmlFor="split-ranges" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Page ranges (comma-separated, 1 to {totalPages})
              </label>
              <input
                id="split-ranges"
                type="text"
                value={rangesInput}
                onChange={(e) => setRangesInput(e.target.value)}
                placeholder="1-3, 4, 5-8"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          )}

          <button
            type="button"
            disabled={splitting}
            onClick={handleSplit}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
          >
            {splitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scissors className="h-4 w-4" />}
            <span>{splitting ? 'Splitting PDF…' : 'Split PDF'}</span>
          </button>

          {parts.length > 0 && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Created {parts.length} PDF {parts.length === 1 ? 'file' : 'files'}
                </p>
                {parts.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      createZipAndDownload(
                        parts.map((p) => ({ name: p.name, data: p.blob })),
                        `${getSafeBaseName(file.name)}-split.zip`
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <Archive className="h-4 w-4" />
                    <span>Download All as ZIP</span>
                  </button>
                )}
              </div>

              <ul className="grid gap-2 sm:grid-cols-2">
                {parts.map((part) => (
                  <li
                    key={part.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">{part.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {part.label} • {formatBytes(part.blob.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadBlob(part.blob, part.name)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:bg-brand-950/50 dark:text-brand-300"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Save</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
