import { useEffect, useState } from 'react';
import { Archive, Download, Gauge, Loader2, Trash2 } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_IMAGE_FILE_SIZE,
  createZipAndDownload,
  downloadBlob,
  formatBytes,
  validateFiles,
} from '../../utils/fileHelpers';
import {
  OutputImageFormat,
  ProcessedImageResult,
  mimeFromFile,
  processImageWithCanvas,
} from '../../utils/imageProcessor';

export function ImageCompressorTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [quality, setQuality] = useState<number>(75);
  const [maxWidth, setMaxWidth] = useState<number>(0); // 0 = no limit
  const [formatMode, setFormatMode] = useState<'original' | OutputImageFormat>('original');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ProcessedImageResult[]>([]);

  useEffect(() => {
    return () => {
      results.forEach((r) => URL.revokeObjectURL(r.previewUrl));
    };
  }, [results]);

  const handleFilesSelected = (selected: File[]) => {
    setError(null);
    setResults([]);
    const { valid, errors } = validateFiles(selected, {
      allowedExtensions: ['jpg', 'jpeg', 'png', 'webp'],
      maxFileSize: MAX_IMAGE_FILE_SIZE,
      maxFiles: 30,
    });
    if (errors.length > 0) setError(errors.join(' '));
    if (valid.length > 0) setFiles((prev) => [...prev, ...valid]);
  };

  const handleCompress = async () => {
    if (files.length === 0) return;
    setProcessing(true);
    setError(null);
    setResults([]);

    try {
      const processed: ProcessedImageResult[] = [];
      for (const file of files) {
        const targetMime = formatMode === 'original' ? mimeFromFile(file) : formatMode;
        const res = await processImageWithCanvas(file, {
          targetMime,
          quality: quality / 100,
          maxWidth: maxWidth > 0 ? maxWidth : undefined,
          backgroundColor: targetMime === 'image/jpeg' ? '#ffffff' : undefined,
        });
        processed.push(res);
      }
      setResults(processed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to compress images.');
    } finally {
      setProcessing(false);
    }
  };

  const totalOrig = results.reduce((s, r) => s + r.originalSize, 0);
  const totalOut = results.reduce((s, r) => s + r.outputSize, 0);
  const savedPct = totalOrig > 0 ? Math.round(((totalOrig - totalOut) / totalOrig) * 100) : 0;

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        maxSizeBytes={MAX_IMAGE_FILE_SIZE}
        label="Drop JPG, PNG, or WebP images to compress"
        hint="Batch compress multiple photos locally without uploading"
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/50">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="img-comp-quality" className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                  Quality
                </label>
                <span className="text-xs font-bold text-brand-600 dark:text-brand-400">{quality}%</span>
              </div>
              <input
                id="img-comp-quality"
                type="range"
                min={10}
                max={100}
                step={5}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-3 w-full accent-brand-600"
              />
            </div>

            <div>
              <label htmlFor="img-comp-maxwidth" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Max Width
              </label>
              <select
                id="img-comp-maxwidth"
                value={maxWidth}
                onChange={(e) => setMaxWidth(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={0}>Keep Original Dimensions</option>
                <option value={1920}>Max 1920 px (Full HD)</option>
                <option value={1280}>Max 1280 px (Web Standard)</option>
                <option value={800}>Max 800 px (Small / Portal)</option>
              </select>
            </div>

            <div>
              <label htmlFor="img-comp-format" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Output Format
              </label>
              <select
                id="img-comp-format"
                value={formatMode}
                onChange={(e) => setFormatMode(e.target.value as 'original' | OutputImageFormat)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="original">Keep Original Format</option>
                <option value="image/webp">WebP (Smallest Size)</option>
                <option value="image/jpeg">JPEG (Universal)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {files.length} {files.length === 1 ? 'image' : 'images'} ready
            </p>
            <button
              type="button"
              onClick={() => {
                setFiles([]);
                setResults([]);
              }}
              className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Clear all
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleCompress}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Gauge className="h-4 w-4" />}
              <span>{processing ? 'Compressing…' : 'Compress Images'}</span>
            </button>

            {results.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  createZipAndDownload(
                    results.map((r) => ({ name: r.outputName, data: r.blob })),
                    'convertly-compressed-images.zip'
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Archive className="h-4 w-4" />
                <span>Download All ZIP ({savedPct > 0 ? `-${savedPct}%` : formatBytes(totalOut)})</span>
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                Total: {formatBytes(totalOrig)} → <strong>{formatBytes(totalOut)}</strong>{' '}
                {savedPct > 0
                  ? `(${savedPct}% smaller)`
                  : '(Tip: switch Output Format to WebP or JPEG for PNG files to compress further)'}
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {results.map((res) => {
                  const diffPct = Math.round(((res.originalSize - res.outputSize) / res.originalSize) * 100);
                  return (
                    <li
                      key={res.id}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <img
                        src={res.previewUrl}
                        alt={res.outputName}
                        className="h-14 w-14 shrink-0 rounded-lg object-cover bg-slate-100 dark:bg-slate-800"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                          {res.outputName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {formatBytes(res.originalSize)} → <strong>{formatBytes(res.outputSize)}</strong>{' '}
                          {diffPct > 0 && (
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                              (-{diffPct}%)
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {res.width}×{res.height} px
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadBlob(res.blob, res.outputName)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:bg-brand-950/50 dark:text-brand-300"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Save</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {files.map((f, idx) => (
                <li
                  key={`${f.name}-${idx}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                    {f.name} ({formatBytes(f.size)})
                  </span>
                  <button
                    type="button"
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label={`Remove ${f.name}`}
                    className="ml-2 text-rose-500 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
