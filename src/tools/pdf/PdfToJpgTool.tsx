import { useState } from 'react';
import { Archive, Download, FileOutput, Loader2 } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_PDF_FILE_SIZE,
  createZipAndDownload,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  validateFiles,
} from '../../utils/fileHelpers';
import { loadPdfDocument, renderPdfPageToDataUrl } from '../../utils/pdfClient';

interface RenderedPage {
  pageNumber: number;
  filename: string;
  dataUrl: string;
  blob: Blob;
  width: number;
  height: number;
}

export function PdfToJpgTool() {
  const [file, setFile] = useState<File | null>(null);
  const [scale, setScale] = useState<number>(1.5);
  const [quality, setQuality] = useState<number>(0.9);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);

  const handleFilesSelected = (files: File[]) => {
    setError(null);
    setPages([]);
    const { valid, errors } = validateFiles(files, {
      allowedExtensions: ['pdf'],
      maxFileSize: MAX_PDF_FILE_SIZE,
      maxFiles: 1,
    });
    if (errors.length > 0) setError(errors.join(' '));
    if (valid[0]) setFile(valid[0]);
  };

  const handleConvert = async () => {
    if (!file) return;
    setConverting(true);
    setError(null);
    setPages([]);

    try {
      const pdf = await loadPdfDocument(file);
      const total = pdf.numPages;
      const base = getSafeBaseName(file.name);
      const rendered: RenderedPage[] = [];

      for (let i = 1; i <= total; i++) {
        setProgress(`Rendering page ${i} of ${total}…`);
        const res = await renderPdfPageToDataUrl(pdf, i, {
          scale,
          mimeType: 'image/jpeg',
          quality,
        });
        rendered.push({
          pageNumber: i,
          filename: `${base}-page-${i}.jpg`,
          dataUrl: res.dataUrl,
          blob: res.blob,
          width: res.width,
          height: res.height,
        });
      }

      setPages(rendered);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to convert PDF pages to JPG. Ensure the PDF is valid and unencrypted.'
      );
    } finally {
      setConverting(false);
      setProgress('');
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept=".pdf,application/pdf"
        maxSizeBytes={MAX_PDF_FILE_SIZE}
        label="Drop a PDF file here to convert pages to JPG"
        hint="Renders every page locally in high resolution"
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
              <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setPages([]);
              }}
              className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Remove
            </button>
          </div>

          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/50">
            <div>
              <label htmlFor="pdf-jpg-scale" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Resolution Scale
              </label>
              <select
                id="pdf-jpg-scale"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={1}>Standard (1x – Fastest)</option>
                <option value={1.5}>Sharp (1.5x – Recommended)</option>
                <option value={2}>High Resolution (2x – Print &amp; Slides)</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="pdf-jpg-quality" className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                  JPEG Quality
                </label>
                <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
                  {Math.round(quality * 100)}%
                </span>
              </div>
              <input
                id="pdf-jpg-quality"
                type="range"
                min={60}
                max={100}
                step={5}
                value={Math.round(quality * 100)}
                onChange={(e) => setQuality(Number(e.target.value) / 100)}
                className="mt-3 w-full accent-brand-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={converting}
              onClick={handleConvert}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {converting ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileOutput className="h-4 w-4" />}
              <span>{converting ? progress || 'Converting…' : 'Convert to JPG'}</span>
            </button>

            {pages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  createZipAndDownload(
                    pages.map((p) => ({ name: p.filename, data: p.blob })),
                    `${getSafeBaseName(file.name)}-jpg-pages.zip`
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Archive className="h-4 w-4" />
                <span>Download All as ZIP ({pages.length} JPGs)</span>
              </button>
            )}
          </div>

          {pages.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <div
                  key={page.pageNumber}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="aspect-[3/4] bg-slate-100 p-2 dark:bg-slate-800">
                    <img
                      src={page.dataUrl}
                      alt={`Page ${page.pageNumber} preview`}
                      className="h-full w-full rounded object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">
                        Page {page.pageNumber}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {page.width}×{page.height} • {formatBytes(page.blob.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadBlob(page.blob, page.filename)}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:bg-brand-950/60 dark:text-brand-300"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>JPG</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
