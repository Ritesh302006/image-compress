import { useEffect, useState } from 'react';
import { Download, Loader2, Lock, Scaling, Unlock } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_IMAGE_FILE_SIZE,
  downloadBlob,
  formatBytes,
  loadImageFromFile,
  validateFiles,
} from '../../utils/fileHelpers';
import {
  OutputImageFormat,
  ProcessedImageResult,
  processImageWithCanvas,
} from '../../utils/imageProcessor';

const PRESETS = [
  { label: 'Instagram Square (1080×1080)', w: 1080, h: 1080 },
  { label: 'YouTube Thumbnail (1280×720)', w: 1280, h: 720 },
  { label: 'Full HD (1920×1080)', w: 1920, h: 1080 },
  { label: 'Profile Avatar (512×512)', w: 512, h: 512 },
  { label: 'Passport Photo 35×45mm (413×531)', w: 413, h: 531 },
];

export function ImageResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lockRatio, setLockRatio] = useState(true);
  const [format, setFormat] = useState<OutputImageFormat>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [resizing, setResizing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);

  useEffect(() => {
    return () => {
      if (result) URL.revokeObjectURL(result.previewUrl);
    };
  }, [result]);

  const handleFilesSelected = async (files: File[]) => {
    setError(null);
    setResult(null);
    const { valid, errors } = validateFiles(files, {
      allowedExtensions: ['jpg', 'jpeg', 'png', 'webp', 'bmp'],
      maxFileSize: MAX_IMAGE_FILE_SIZE,
      maxFiles: 1,
    });
    if (errors.length > 0) setError(errors.join(' '));
    const chosen = valid[0];
    if (!chosen) return;

    try {
      const loaded = await loadImageFromFile(chosen);
      URL.revokeObjectURL(loaded.objectUrl);
      setFile(chosen);
      setOrigW(loaded.width);
      setOrigH(loaded.height);
      setWidth(loaded.width);
      setHeight(loaded.height);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image dimensions.');
    }
  };

  const handleWidthChange = (nextW: number) => {
    const safeW = Math.max(1, Math.min(10000, nextW || 1));
    setWidth(safeW);
    if (lockRatio && origW > 0) {
      setHeight(Math.max(1, Math.round((safeW * origH) / origW)));
    }
    setResult(null);
  };

  const handleHeightChange = (nextH: number) => {
    const safeH = Math.max(1, Math.min(10000, nextH || 1));
    setHeight(safeH);
    if (lockRatio && origH > 0) {
      setWidth(Math.max(1, Math.round((safeH * origW) / origH)));
    }
    setResult(null);
  };

  const applyScalePercent = (pct: number) => {
    if (!origW || !origH) return;
    setWidth(Math.max(1, Math.round((origW * pct) / 100)));
    setHeight(Math.max(1, Math.round((origH * pct) / 100)));
    setResult(null);
  };

  const handleResize = async () => {
    if (!file) return;
    setResizing(true);
    setError(null);
    setResult(null);

    try {
      const res = await processImageWithCanvas(file, {
        targetMime: format,
        quality: quality / 100,
        targetWidth: width,
        targetHeight: height,
      });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resize image.');
    } finally {
      setResizing(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
        maxSizeBytes={MAX_IMAGE_FILE_SIZE}
        label="Drop an image here to resize"
        hint="Change pixel dimensions, scale by percentage, or pick a social preset"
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
                Original: {origW} × {origH} px • {formatBytes(file.size)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setResult(null);
              }}
              className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Remove
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="self-center text-xs font-semibold text-slate-500">Quick %:</span>
            {[25, 50, 75, 100].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => applyScalePercent(pct)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
              >
                {pct}%
              </button>
            ))}
          </div>

          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div>
              <label htmlFor="resize-width" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Width (px)
              </label>
              <input
                id="resize-width"
                type="number"
                min={1}
                max={10000}
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label htmlFor="resize-height" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Height (px)
              </label>
              <input
                id="resize-height"
                type="number"
                min={1}
                max={10000}
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label htmlFor="resize-format" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Format
              </label>
              <select
                id="resize-format"
                value={format}
                onChange={(e) => {
                  setFormat(e.target.value as OutputImageFormat);
                  setResult(null);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>

            <div>
              <label htmlFor="resize-preset" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Presets
              </label>
              <select
                id="resize-preset"
                defaultValue=""
                onChange={(e) => {
                  const found = PRESETS.find((p) => p.label === e.target.value);
                  if (found) {
                    setLockRatio(false);
                    setWidth(found.w);
                    setHeight(found.h);
                    setResult(null);
                  }
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Choose a preset…</option>
                {PRESETS.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setLockRatio((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {lockRatio ? <Lock className="h-3.5 w-3.5 text-brand-600" /> : <Unlock className="h-3.5 w-3.5 text-slate-400" />}
              <span>{lockRatio ? 'Aspect Ratio Locked' : 'Aspect Ratio Unlocked'}</span>
            </button>

            {format !== 'image/png' && (
              <div className="flex items-center gap-3">
                <label htmlFor="resize-quality" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Quality: {quality}%
                </label>
                <input
                  id="resize-quality"
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-32 accent-brand-600"
                />
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={resizing}
              onClick={handleResize}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {resizing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scaling className="h-4 w-4" />}
              <span>{resizing ? 'Resizing…' : `Resize to ${width}×${height}`}</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={() => downloadBlob(result.blob, result.outputName)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                <span>
                  Download ({result.width}×{result.height}, {formatBytes(result.outputSize)})
                </span>
              </button>
            )}
          </div>

          {result && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <img
                src={result.previewUrl}
                alt="Resized preview"
                className="mx-auto max-h-72 rounded-lg object-contain"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
