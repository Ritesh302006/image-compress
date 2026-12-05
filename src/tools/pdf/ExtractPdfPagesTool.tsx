import { useState } from 'react';
import { Check, Download, FileCheck2, Loader2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_PDF_FILE_SIZE,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  parseUniquePages,
  validateFiles,
} from '../../utils/fileHelpers';
import { loadPdfDocument, renderPdfPageToDataUrl } from '../../utils/pdfClient';

interface PageThumb {
  pageNumber: number;
  thumbUrl: string;
}

export function ExtractPdfPagesTool() {
  const [file, setFile] = useState<File | null>(null);
  const [thumbs, setThumbs] = useState<PageThumb[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [rangeText, setRangeText] = useState('');
  const [loadingThumbs, setLoadingThumbs] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; filename: string; pageCount: number } | null>(
    null
  );

  const handleFilesSelected = async (files: File[]) => {
    setError(null);
    setResult(null);
    setThumbs([]);
    setSelected(new Set());
    setRangeText('');

    const { valid, errors } = validateFiles(files, {
      allowedExtensions: ['pdf'],
      maxFileSize: MAX_PDF_FILE_SIZE,
      maxFiles: 1,
    });
    if (errors.length > 0) setError(errors.join(' '));
    const chosen = valid[0];
    if (!chosen) return;

    setFile(chosen);
    setLoadingThumbs(true);
    try {
      const pdf = await loadPdfDocument(chosen);
      const list: PageThumb[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const rendered = await renderPdfPageToDataUrl(pdf, i, {
          scale: 0.4,
          mimeType: 'image/jpeg',
          quality: 0.72,
        });
        list.push({ pageNumber: i, thumbUrl: rendered.dataUrl });
      }
      setThumbs(list);
    } catch {
      setError('Unable to render pages from this PDF. Please verify it is not encrypted.');
    } finally {
      setLoadingThumbs(false);
    }
  };

  const togglePage = (pageNum: number) => {
    setResult(null);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(pageNum)) next.delete(pageNum);
      else next.add(pageNum);
      setRangeText(
        Array.from(next)
          .sort((a, b) => a - b)
          .join(', ')
      );
      return next;
    });
  };

  const applyRangeText = (value: string) => {
    setRangeText(value);
    setResult(null);
    if (!value.trim()) {
      setSelected(new Set());
      setError(null);
      return;
    }
    try {
      const indices = parseUniquePages(value, thumbs.length);
      setSelected(new Set(indices.map((i) => i + 1)));
      setError(null);
    } catch {
      // Allow user to finish typing without noisy errors on partial input
    }
  };

  const handleExtract = async () => {
    if (!file) return;
    setError(null);
    setResult(null);

    let zeroBasedIndices: number[] = [];
    if (rangeText.trim()) {
      try {
        zeroBasedIndices = parseUniquePages(rangeText, thumbs.length);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Invalid page selection.');
        return;
      }
    } else {
      zeroBasedIndices = Array.from(selected)
        .sort((a, b) => a - b)
        .map((n) => n - 1);
    }

    if (zeroBasedIndices.length === 0) {
      setError('Please select at least one page to extract.');
      return;
    }

    setExtracting(true);
    try {
      const bytes = await file.arrayBuffer();
      const srcDoc = await PDFDocument.load(bytes);
      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(srcDoc, zeroBasedIndices);
      copied.forEach((p) => outDoc.addPage(p));
      const outBytes = await outDoc.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });
      setResult({
        blob,
        filename: `${getSafeBaseName(file.name)}-extracted.pdf`,
        pageCount: zeroBasedIndices.length,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract selected pages.');
    } finally {
      setExtracting(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept=".pdf,application/pdf"
        maxSizeBytes={MAX_PDF_FILE_SIZE}
        label="Drop a PDF file here to extract pages"
        hint="Click thumbnails or enter page numbers like 1, 3-5, 8"
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {loadingThumbs && (
        <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading PDF pages…
        </p>
      )}

      {file && thumbs.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <label htmlFor="extract-range-input" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Pages to extract (1–{thumbs.length})
              </label>
              <input
                id="extract-range-input"
                type="text"
                value={rangeText}
                onChange={(e) => applyRangeText(e.target.value)}
                placeholder="e.g. 1, 3-5, 8"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {selected.size} of {thumbs.length} pages selected
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const all = new Set(thumbs.map((t) => t.pageNumber));
                    setSelected(all);
                    setRangeText(`1-${thumbs.length}`);
                    setResult(null);
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(new Set());
                    setRangeText('');
                    setResult(null);
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {thumbs.map((t) => {
              const active = selected.has(t.pageNumber);
              return (
                <button
                  key={t.pageNumber}
                  type="button"
                  onClick={() => togglePage(t.pageNumber)}
                  aria-pressed={active}
                  className={`group relative flex flex-col rounded-xl border p-2 text-left transition ${
                    active
                      ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-500/30 dark:border-brand-500 dark:bg-brand-950/30'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <img
                      src={t.thumbUrl}
                      alt={`Page ${t.pageNumber}`}
                      className="h-full w-full object-contain"
                    />
                    <span
                      className={`absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold ${
                        active
                          ? 'border-brand-600 bg-brand-600 text-white'
                          : 'border-slate-300 bg-white/90 text-transparent dark:border-slate-600 dark:bg-slate-900/90'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <span className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Page {t.pageNumber}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={extracting || selected.size === 0}
              onClick={handleExtract}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {extracting ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileCheck2 className="h-4 w-4" />}
              <span>{extracting ? 'Extracting…' : 'Extract Selected Pages'}</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={() => downloadBlob(result.blob, result.filename)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                <span>
                  Download PDF ({result.pageCount} {result.pageCount === 1 ? 'page' : 'pages'},{' '}
                  {formatBytes(result.blob.size)})
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
