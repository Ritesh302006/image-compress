import { getSafeBaseName, loadImageFromFile } from './fileHelpers';

export type OutputImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface ProcessedImageResult {
  id: string;
  originalName: string;
  outputName: string;
  originalSize: number;
  outputSize: number;
  width: number;
  height: number;
  blob: Blob;
  previewUrl: string;
}

export function extensionForMime(mime: OutputImageFormat): string {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  return 'jpg';
}

export function mimeFromFile(file: File): OutputImageFormat {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

export async function processImageWithCanvas(
  file: File,
  options: {
    targetMime: OutputImageFormat;
    quality?: number; // 0.1 to 1.0
    targetWidth?: number;
    targetHeight?: number;
    maxWidth?: number;
    maxHeight?: number;
    backgroundColor?: string;
    crop?: { x: number; y: number; width: number; height: number };
  }
): Promise<ProcessedImageResult> {
  const { image, objectUrl, width: origW, height: origH } = await loadImageFromFile(file);

  try {
    const sx = options.crop ? Math.max(0, Math.round(options.crop.x)) : 0;
    const sy = options.crop ? Math.max(0, Math.round(options.crop.y)) : 0;
    const sw = options.crop ? Math.max(1, Math.min(origW - sx, Math.round(options.crop.width))) : origW;
    const sh = options.crop ? Math.max(1, Math.min(origH - sy, Math.round(options.crop.height))) : origH;

    let outW = options.targetWidth ? Math.max(1, Math.round(options.targetWidth)) : sw;
    let outH = options.targetHeight ? Math.max(1, Math.round(options.targetHeight)) : sh;

    if (!options.targetWidth && !options.targetHeight && (options.maxWidth || options.maxHeight)) {
      const ratioW = options.maxWidth && sw > options.maxWidth ? options.maxWidth / sw : 1;
      const ratioH = options.maxHeight && sh > options.maxHeight ? options.maxHeight / sh : 1;
      const scale = Math.min(ratioW, ratioH, 1);
      outW = Math.max(1, Math.round(sw * scale));
      outH = Math.max(1, Math.round(sh * scale));
    }

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Unable to create 2D Canvas context.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Fill background for formats without transparency (JPEG) or when explicitly supplied
    if (options.targetMime === 'image/jpeg' || options.backgroundColor) {
      ctx.fillStyle = options.backgroundColor || '#ffffff';
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, outW, outH);

    const quality = options.quality ?? 0.85;
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) resolve(result);
          else reject(new Error(`Failed to encode "${file.name}".`));
        },
        options.targetMime,
        options.targetMime === 'image/png' ? undefined : quality
      );
    });

    const previewUrl = URL.createObjectURL(blob);
    const ext = extensionForMime(options.targetMime);
    const outputName = `${getSafeBaseName(file.name)}.${ext}`;

    return {
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
      originalName: file.name,
      outputName,
      originalSize: file.size,
      outputSize: blob.size,
      width: outW,
      height: outH,
      blob,
      previewUrl,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
