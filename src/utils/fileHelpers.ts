import JSZip from 'jszip';

export const MAX_IMAGE_FILE_SIZE = 30 * 1024 * 1024; // 30 MB per image
export const MAX_PDF_FILE_SIZE = 100 * 1024 * 1024; // 100 MB per PDF

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, i);
  return `${value >= 100 || i === 0 ? Math.round(value) : value.toFixed(1)} ${units[i]}`;
}

export function getSafeBaseName(filename: string): string {
  const dot = filename.lastIndexOf('.');
  const raw = dot > 0 ? filename.slice(0, dot) : filename;
  return raw.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'file';
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function createZipAndDownload(
  files: { name: string; data: Blob | Uint8Array }[],
  zipFilename: string
): Promise<void> {
  const zip = new JSZip();
  for (const file of files) {
    zip.file(file.name, file.data);
  }
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(zipBlob, zipFilename);
}

export function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return file.arrayBuffer();
}

export function loadImageFromFile(file: File): Promise<{
  image: HTMLImageElement;
  objectUrl: string;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        image: img,
        objectUrl,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Unable to decode image "${file.name}". Please ensure it is a valid image file.`));
    };
    img.src = objectUrl;
  });
}

export function validateFiles(
  files: File[],
  options: {
    allowedExtensions: string[];
    maxFileSize: number;
    maxFiles?: number;
  }
): { valid: File[]; errors: string[] } {
  const valid: File[] = [];
  const errors: string[] = [];
  const exts = options.allowedExtensions.map((e) => e.toLowerCase());

  for (const file of files) {
    const dot = file.name.lastIndexOf('.');
    const ext = dot >= 0 ? file.name.slice(dot + 1).toLowerCase() : '';
    const mimeOk =
      (ext && exts.includes(ext)) ||
      (ext === 'jpeg' && exts.includes('jpg')) ||
      (ext === 'jpg' && exts.includes('jpeg'));

    if (!mimeOk) {
      errors.push(`"${file.name}" has an unsupported format. Allowed: ${exts.join(', ').toUpperCase()}.`);
      continue;
    }
    if (file.size === 0) {
      errors.push(`"${file.name}" is empty (0 bytes).`);
      continue;
    }
    if (file.size > options.maxFileSize) {
      errors.push(
        `"${file.name}" (${formatBytes(file.size)}) exceeds the ${formatBytes(options.maxFileSize)} per-file limit.`
      );
      continue;
    }
    valid.push(file);
  }

  if (options.maxFiles && valid.length > options.maxFiles) {
    errors.push(`You can select up to ${options.maxFiles} files at once.`);
    return { valid: valid.slice(0, options.maxFiles), errors };
  }

  return { valid, errors };
}

/**
 * Parse 1-based page ranges like "1-3, 5, 7-9" into sorted unique 0-based indices or grouped ranges.
 */
export function parsePageGroups(input: string, totalPages: number): number[][] {
  const cleaned = input.trim();
  if (!cleaned) {
    throw new Error('Please enter at least one page number or range (for example: 1-3, 5).');
  }

  const parts = cleaned.split(',').map((p) => p.trim()).filter(Boolean);
  const groups: number[][] = [];

  for (const part of parts) {
    if (/^\d+$/.test(part)) {
      const page = Number(part);
      if (page < 1 || page > totalPages) {
        throw new Error(`Page ${page} is out of range (1–${totalPages}).`);
      }
      groups.push([page - 1]);
    } else if (/^(\d+)\s*-\s*(\d+)$/.test(part)) {
      const match = part.match(/^(\d+)\s*-\s*(\d+)$/)!;
      const start = Number(match[1]);
      const end = Number(match[2]);
      if (start < 1 || end > totalPages || start > end) {
        throw new Error(`Range "${part}" is invalid for a ${totalPages}-page PDF.`);
      }
      const range: number[] = [];
      for (let p = start; p <= end; p++) {
        range.push(p - 1);
      }
      groups.push(range);
    } else {
      throw new Error(`Invalid page token "${part}". Use numbers or ranges like 1-3, 5.`);
    }
  }

  return groups;
}

export function parseUniquePages(input: string, totalPages: number): number[] {
  const groups = parsePageGroups(input, totalPages);
  const seen = new Set<number>();
  const ordered: number[] = [];
  for (const group of groups) {
    for (const idx of group) {
      if (!seen.has(idx)) {
        seen.add(idx);
        ordered.push(idx);
      }
    }
  }
  return ordered;
}
