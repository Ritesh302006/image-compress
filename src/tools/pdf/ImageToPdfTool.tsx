import { useEffect, useState } from 'react';
import { jsPDF } from 'jspdf';
import { ArrowDown, ArrowUp, Download, FilePlus2, Loader2, Trash2 } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_IMAGE_FILE_SIZE,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  loadImageFromFile,
  validateFiles,
} from '../../utils/fileHelpers';

interface QueuedImage {
  id: string;
  file: File;
  previewUrl: string;
}

interface ImageToPdfToolProps {
  mode: 'jpg' | 'all';
}

export function ImageToPdfTool({ mode }: ImageToPdfToolProps) {
  const [items, setItems] = useState<QueuedImage[]>([]);
  const [pageSize, setPageSize] = useState<'a4' | 'letter' | 'fit'>('a4');
  const [orientation, setOrientation] = useState<'auto' | 'portrait' | 'landscape'>('auto');
  const [marginPt, setMarginPt] = useState<number>(20);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; filename: string; pageCount: number } | null>(
    null
  );

  useEffect(() => {
    return () => {
      items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  const allowedExtensions =
    mode === 'jpg' ? ['jpg', 'jpeg'] : ['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif'];

  const handleFilesSelected = (files: File[]) => {
    setError(null);
    setResult(null);
    const { valid, errors } = validateFiles(files, {
      allowedExtensions,
      maxFileSize: MAX_IMAGE_FILE_SIZE,
      maxFiles: 50,
    });
    if (errors.length > 0) {
      setError(errors.join(' '));
    }
    if (valid.length > 0) {
      const next = valid.map((file) => ({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      }));
      setItems((prev) => [...prev, ...next]);
    }
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
    setResult(null);
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
    setResult(null);
  };

  const clearAll = () => {
    items.forEach((i) => URL.revokeObjectURL(i.previewUrl));
    setItems([]);
    setResult(null);
    setError(null);
  };

  const convertToPdf = async () => {
    if (items.length === 0) return;
    setProcessing(true);
    setError(null);
    setResult(null);

    try {
      let doc: jsPDF | null = null;

      for (let i = 0; i < items.length; i++) {
        setProgress(`Processing image ${i + 1} of ${items.length}…`);
        const { image, objectUrl, width, height } = await loadImageFromFile(items[i].file);

        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Unable to initialize canvas context.');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(image, 0, 0);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.92);

          const isLandscapeImg = width > height;
          const pageOrient: 'portrait' | 'landscape' =
            orientation === 'auto' ? (isLandscapeImg ? 'landscape' : 'portrait') : orientation;

          let pageW: number;
          let pageH: number;
          if (pageSize === 'fit') {
            // Convert pixels at 96dpi -> 72pt/in (0.75 pt/px)
            pageW = Math.max(72, width * 0.75) + marginPt * 2;
            pageH = Math.max(72, height * 0.75) + marginPt * 2;
          } else {
            const baseW = pageSize === 'a4' ? 595.28 : 612;
            const baseH = pageSize === 'a4' ? 841.89 : 792;
            pageW = pageOrient === 'landscape' ? baseH : baseW;
            pageH = pageOrient === 'landscape' ? baseW : baseH;
          }

          if (!doc) {
            doc = new jsPDF({
              orientation: pageOrient,
              unit: 'pt',
              format: [pageW, pageH],
              compress: true,
            });
          } else {
            doc.addPage([pageW, pageH], pageOrient);
          }

          const maxDrawW = Math.max(20, pageW - marginPt * 2);
          const maxDrawH = Math.max(20, pageH - marginPt * 2);
          const scale = Math.min(maxDrawW / width, maxDrawH / height);
          const drawW = width * scale;
          const drawH = height * scale;
          const x = (pageW - drawW) / 2;
          const y = (pageH - drawH) / 2;

          doc.addImage(dataUrl, 'JPEG', x, y, drawW, drawH, undefined, 'FAST');
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      }

      if (!doc) throw new Error('No images were converted.');
      const blob = doc.output('blob');
      const base = getSafeBaseName(items[0].file.name);
      const filename = items.length === 1 ? `${base}.pdf` : `${base}-converted.pdf`;
      setResult({ blob, filename, pageCount: items.length });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to convert images to PDF.');
    } finally {
      setProcessing(false);
      setProgress('');
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept={mode === 'jpg' ? '.jpg,.jpeg,image/jpeg' : 'image/jpeg,image/png,image/webp,image/bmp,image/gif,.jpg,.jpeg,.png,.webp,.bmp,.gif'}
        multiple
        maxSizeBytes={MAX_IMAGE_FILE_SIZE}
        label={mode === 'jpg' ? 'Drop JPG / JPEG images here' : 'Drop JPG, PNG, WebP, or BMP images here'}
        hint={mode === 'jpg' ? 'Supports single or multiple JPG/JPEG photos' : 'Mix different image formats into one PDF'}
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {items.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/50">
            <div>
              <label htmlFor="pdf-page-size" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Page Size
              </label>
              <select
                id="pdf-page-size"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(e.target.value as 'a4' | 'letter' | 'fit');
                  setResult(null);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="a4">A4 (210 × 297 mm)</option>
                <option value="letter">US Letter (8.5 × 11 in)</option>
                <option value="fit">Fit to Image Size</option>
              </select>
            </div>

            <div>
              <label htmlFor="pdf-orientation" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Orientation
              </label>
              <select
                id="pdf-orientation"
                value={orientation}
                disabled={pageSize === 'fit'}
                onChange={(e) => {
                  setOrientation(e.target.value as 'auto' | 'portrait' | 'landscape');
                  setResult(null);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="auto">Auto (Match each image)</option>
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            <div>
              <label htmlFor="pdf-margin" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Page Margin
              </label>
              <select
                id="pdf-margin"
                value={marginPt}
                onChange={(e) => {
                  setMarginPt(Number(e.target.value));
                  setResult(null);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={0}>No Margin (Full bleed)</option>
                <option value={20}>Small Margin (7 mm)</option>
                <option value={40}>Standard Margin (14 mm)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {items.length} {items.length === 1 ? 'image' : 'images'} queued
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Clear all
            </button>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <img
                  src={item.previewUrl}
                  alt={item.file.name}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover bg-slate-100 dark:bg-slate-800"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {item.file.name}
                  </p>
                  <p className="text-[11px] text-slate-500">{formatBytes(item.file.size)}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label={`Move ${item.file.name} up`}
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label={`Move ${item.file.name} down`}
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.file.name}`}
                  className="rounded p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={convertToPdf}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {processing ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{processing ? progress || 'Creating PDF…' : 'Convert to PDF'}</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={() => downloadBlob(result.blob, result.filename)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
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
