import React, { useEffect, useRef, useState } from 'react';
import { Crop, Download, Loader2 } from 'lucide-react';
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

interface CropBox {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  w: number; // percentage 1..100
  h: number; // percentage 1..100
}

const RATIOS: { label: string; value: number | null }[] = [
  { label: 'Freeform', value: null },
  { label: '1:1 Square', value: 1 },
  { label: '16:9', value: 16 / 9 },
  { label: '4:3', value: 4 / 3 },
  { label: '3:2', value: 3 / 2 },
  { label: '4:5 Portrait', value: 4 / 5 },
];

export function ImageCropperTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [natW, setNatW] = useState(0);
  const [natH, setNatH] = useState(0);
  const [aspect, setAspect] = useState<number | null>(null);
  const [crop, setCrop] = useState<CropBox>({ x: 10, y: 10, w: 80, h: 80 });
  const [format, setFormat] = useState<OutputImageFormat>('image/png');
  const [cropping, setCropping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    type: 'move' | 'se';
    startX: number;
    startY: number;
    startCrop: CropBox;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (previewSrc) URL.revokeObjectURL(previewSrc);
    };
  }, [previewSrc]);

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
      setFile(chosen);
      setPreviewSrc(loaded.objectUrl);
      setNatW(loaded.width);
      setNatH(loaded.height);
      setCrop({ x: 10, y: 10, w: 80, h: 80 });
      setAspect(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to open image.');
    }
  };

  const applyAspectRatio = (nextRatio: number | null) => {
    setAspect(nextRatio);
    setResult(null);
    if (!nextRatio || !natW || !natH) return;

    // Fit centered box matching desired pixel aspect ratio
    const imgRatio = natW / natH;
    let wPct = 70;
    let hPct = (wPct * imgRatio) / nextRatio;
    if (hPct > 85) {
      hPct = 85;
      wPct = (hPct * nextRatio) / imgRatio;
    }
    setCrop({
      x: (100 - wPct) / 2,
      y: (100 - hPct) / 2,
      w: wPct,
      h: hPct,
    });
  };

  const handlePointerDown = (e: React.PointerEvent, type: 'move' | 'se') => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      type,
      startX: e.clientX,
      startY: e.clientY,
      startCrop: { ...crop },
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const drag = dragStateRef.current;
    const container = containerRef.current;
    if (!drag || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dxPct = ((e.clientX - drag.startX) / rect.width) * 100;
    const dyPct = ((e.clientY - drag.startY) / rect.height) * 100;

    if (drag.type === 'move') {
      const nextX = Math.max(0, Math.min(100 - drag.startCrop.w, drag.startCrop.x + dxPct));
      const nextY = Math.max(0, Math.min(100 - drag.startCrop.h, drag.startCrop.y + dyPct));
      setCrop({ ...drag.startCrop, x: nextX, y: nextY });
    } else {
      let nextW = Math.max(8, Math.min(100 - drag.startCrop.x, drag.startCrop.w + dxPct));
      let nextH = Math.max(8, Math.min(100 - drag.startCrop.y, drag.startCrop.h + dyPct));

      if (aspect && natW && natH) {
        const imgRatio = natW / natH;
        nextH = (nextW * imgRatio) / aspect;
        if (drag.startCrop.y + nextH > 100) {
          nextH = 100 - drag.startCrop.y;
          nextW = (nextH * aspect) / imgRatio;
        }
      }

      setCrop({ ...drag.startCrop, w: nextW, h: nextH });
    }
    setResult(null);
  };

  const handlePointerUp = () => {
    dragStateRef.current = null;
  };

  const pixelCrop = {
    x: Math.round((crop.x / 100) * natW),
    y: Math.round((crop.y / 100) * natH),
    width: Math.max(1, Math.round((crop.w / 100) * natW)),
    height: Math.max(1, Math.round((crop.h / 100) * natH)),
  };

  const handleCrop = async () => {
    if (!file) return;
    setCropping(true);
    setError(null);
    setResult(null);

    try {
      const res = await processImageWithCanvas(file, {
        targetMime: format,
        quality: 0.92,
        crop: pixelCrop,
      });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to crop image.');
    } finally {
      setCropping(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
        maxSizeBytes={MAX_IMAGE_FILE_SIZE}
        label="Drop an image here to crop"
        hint="Drag the selection box or corner handle to frame your photo"
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {file && previewSrc && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {RATIOS.map((r) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => applyAspectRatio(r.value)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    aspect === r.value
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Output: {pixelCrop.width} × {pixelCrop.height} px
            </div>
          </div>

          <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-900/90 p-3 sm:p-5 dark:border-slate-800">
            <div
              ref={containerRef}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="relative inline-block max-w-full select-none touch-none"
            >
              <img
                src={previewSrc}
                alt="Crop workspace"
                draggable={false}
                className="block max-h-[440px] max-w-full object-contain"
              />
              {/* Crop overlay */}
              <div
                onPointerDown={(e) => handlePointerDown(e, 'move')}
                style={{
                  left: `${crop.x}%`,
                  top: `${crop.y}%`,
                  width: `${crop.w}%`,
                  height: `${crop.h}%`,
                }}
                className="absolute cursor-move border-2 border-white shadow-[0_0_0_9999px_rgba(15,23,42,0.55)]"
              >
                <div className="pointer-events-none grid h-full w-full grid-cols-3 grid-rows-3">
                  {Array.from({ length: 9 }).map((_, idx) => (
                    <div key={idx} className="border border-white/25" />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Resize crop area"
                  onPointerDown={(e) => handlePointerDown(e, 'se')}
                  className="absolute -bottom-2.5 -right-2.5 h-5 w-5 cursor-nwse-resize rounded-full border-2 border-white bg-brand-600 shadow"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Output format"
              value={format}
              onChange={(e) => {
                setFormat(e.target.value as OutputImageFormat);
                setResult(null);
              }}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="image/png">PNG (Lossless)</option>
              <option value="image/jpeg">JPG</option>
              <option value="image/webp">WebP</option>
            </select>

            <button
              type="button"
              disabled={cropping}
              onClick={handleCrop}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {cropping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Crop className="h-4 w-4" />}
              <span>{cropping ? 'Cropping…' : 'Crop Image'}</span>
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
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Cropped Result Preview
              </p>
              <img
                src={result.previewUrl}
                alt="Cropped output"
                className="mx-auto max-h-64 rounded-lg object-contain"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
