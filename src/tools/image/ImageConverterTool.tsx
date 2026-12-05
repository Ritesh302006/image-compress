import { useEffect, useState } from 'react';
import { Archive, ArrowLeftRight, Download, Loader2, Trash2 } from 'lucide-react';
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
  processImageWithCanvas,
} from '../../utils/imageProcessor';

interface ImageConverterToolProps {
  allowedExtensions: string[];
  acceptAttr: string;
  dropLabel: string;
  dropHint: string;
  fixedTarget?: OutputImageFormat;
  defaultTarget?: OutputImageFormat;
}

export function ImageConverterTool({
  allowedExtensions,
  acceptAttr,
  dropLabel,
  dropHint,
  fixedTarget,
  defaultTarget = 'image/jpeg',
}: ImageConverterToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [targetFormat, setTargetFormat] = useState<OutputImageFormat>(fixedTarget || defaultTarget);
  const [quality, setQuality] = useState<number>(90);
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [converting, setConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ProcessedImageResult[]>([]);

  useEffect(() => {
    setFiles([]);
    setResults([]);
    setError(null);
    setTargetFormat(fixedTarget || defaultTarget);
  }, [fixedTarget, defaultTarget, acceptAttr]);

  useEffect(() => {
    return () => {
      results.forEach((r) => URL.revokeObjectURL(r.previewUrl));
    };
  }, [results]);

  const handleFilesSelected = (selected: File[]) => {
    setError(null);
    setResults([]);
    const { valid, errors } = validateFiles(selected, {
      allowedExtensions,
      maxFileSize: MAX_IMAGE_FILE_SIZE,
      maxFiles: 40,
    });
    if (errors.length > 0) setError(errors.join(' '));
    if (valid.length > 0) setFiles((prev) => [...prev, ...valid]);
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    setConverting(true);
    setError(null);
    setResults([]);

    try {
      const converted: ProcessedImageResult[] = [];
      for (const file of files) {
        const res = await processImageWithCanvas(file, {
          targetMime: targetFormat,
          quality: quality / 100,
          backgroundColor: targetFormat === 'image/jpeg' ? bgColor : undefined,
        });
        converted.push(res);
      }
      setResults(converted);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed.');
    } finally {
      setConverting(false);
    }
  };

  const showBgColor = targetFormat === 'image/jpeg';
  const showQuality = targetFormat !== 'image/png';

  return (
    <div className="space-y-6">
      <FileDropzone
        accept={acceptAttr}
        multiple
        maxSizeBytes={MAX_IMAGE_FILE_SIZE}
        label={dropLabel}
        hint={dropHint}
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-5">
          {(fixedTarget === undefined || showQuality || showBgColor) && (
            <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/50">
              {!fixedTarget && (
                <div>
                  <label htmlFor="conv-target" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                    Convert To
                  </label>
                  <select
                    id="conv-target"
                    value={targetFormat}
                    onChange={(e) => {
                      setTargetFormat(e.target.value as OutputImageFormat);
                      setResults([]);
                    }}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="image/jpeg">JPG / JPEG</option>
                    <option value="image/png">PNG (Lossless)</option>
                    <option value="image/webp">WebP (Lightweight)</option>
                  </select>
                </div>
              )}

              {showQuality && (
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="conv-quality" className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                      Output Quality
                    </label>
                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400">{quality}%</span>
                  </div>
                  <input
                    id="conv-quality"
                    type="range"
                    min={20}
                    max={100}
                    step={5}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="mt-3 w-full accent-brand-600"
                  />
                </div>
              )}

              {showBgColor && (
                <div>
                  <label htmlFor="conv-bg" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                    Transparency Fill Color
                  </label>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <input
                      id="conv-bg"
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800"
                    />
                    <span className="text-xs text-slate-500">Replaces transparent pixels</span>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {files.length} {files.length === 1 ? 'image' : 'images'} selected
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
              disabled={converting}
              onClick={handleConvert}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {converting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowLeftRight className="h-4 w-4" />}
              <span>{converting ? 'Converting…' : 'Convert Images'}</span>
            </button>

            {results.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  createZipAndDownload(
                    results.map((r) => ({ name: r.outputName, data: r.blob })),
                    'convertly-converted-images.zip'
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Archive className="h-4 w-4" />
                <span>Download All as ZIP</span>
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {results.map((res) => (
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
                      {formatBytes(res.originalSize)} → <strong>{formatBytes(res.outputSize)}</strong> •{' '}
                      {res.width}×{res.height}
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
              ))}
            </ul>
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
