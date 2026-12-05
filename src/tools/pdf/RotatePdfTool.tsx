import { useState } from 'react';
import { Download, Loader2, RotateCcw, RotateCw } from 'lucide-react';
import { PDFDocument, degrees } from 'pdf-lib';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_PDF_FILE_SIZE,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  validateFiles,
} from '../../utils/fileHelpers';
import { loadPdfDocument, renderPdfPageToDataUrl } from '../../utils/pdfClient';

interface PagePreview {
  pageNumber: number;
  thumbUrl: string;
  rotationDelta: number; // 0, 90, 180, 270
}

export function RotatePdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previews, setPreviews] = useState<PagePreview[]>([]);
  const [loadingThumbs, setLoadingThumbs] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; filename: string } | null>(null);

  const handleFilesSelected = async (files: File[]) => {
    setError(null);
    setResult(null);
    setPreviews([]);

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
      const thumbs: PagePreview[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const rendered = await renderPdfPageToDataUrl(pdf, i, {
          scale: 0.45,
          mimeType: 'image/jpeg',
          quality: 0.75,
        });
        thumbs.push({
          pageNumber: i,
          thumbUrl: rendered.dataUrl,
          rotationDelta: 0,
        });
      }
      setPreviews(thumbs);
    } catch {
      setError('Could not load PDF previews. Ensure the PDF is valid and unencrypted.');
    } finally {
      setLoadingThumbs(false);
    }
  };

  const rotateAll = (delta: number) => {
    setResult(null);
    setPreviews((prev) =>
      prev.map((p) => ({
        ...p,
        rotationDelta: (p.rotationDelta + delta + 360) % 360,
      }))
    );
  };

  const rotatePage = (pageNumber: number, delta: number) => {
    setResult(null);
    setPreviews((prev) =>
      prev.map((p) =>
        p.pageNumber === pageNumber
          ? { ...p, rotationDelta: (p.rotationDelta + delta + 360) % 360 }
          : p
      )
    );
  };

  const handleSave = async () => {
    if (!file || previews.length === 0) return;
    setSaving(true);
    setError(null);

    try {
      const bytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(bytes);
      const pages = pdfDoc.getPages();

      previews.forEach((preview, idx) => {
        const page = pages[idx];
        if (!page || preview.rotationDelta === 0) return;
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + preview.rotationDelta) % 360));
      });

      const outBytes = await pdfDoc.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' });
      setResult({ blob, filename: `${getSafeBaseName(file.name)}-rotated.pdf` });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save rotated PDF.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept=".pdf,application/pdf"
        maxSizeBytes={MAX_PDF_FILE_SIZE}
        label="Drop a PDF file here to rotate pages"
        hint="Rotate all pages or adjust individual sideways pages"
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {loadingThumbs && (
        <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Rendering page thumbnails…
        </p>
      )}

      {file && previews.length > 0 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{file.name}</p>
              <p className="text-xs text-slate-500">
                {previews.length} pages • {formatBytes(file.size)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => rotateAll(-90)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Rotate All Left
              </button>
              <button
                type="button"
                onClick={() => rotateAll(90)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
              >
                <RotateCw className="h-3.5 w-3.5" /> Rotate All Right
              </button>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setPreviews((prev) => prev.map((p) => ({ ...p, rotationDelta: 0 })));
                }}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {previews.map((page) => (
              <div
                key={page.pageNumber}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg bg-slate-100 p-2 dark:bg-slate-800">
                  <img
                    src={page.thumbUrl}
                    alt={`Page ${page.pageNumber}`}
                    style={{ transform: `rotate(${page.rotationDelta}deg)` }}
                    className="max-h-full max-w-full object-contain transition-transform duration-200"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-1">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Page {page.pageNumber} {page.rotationDelta > 0 ? `(${page.rotationDelta}°)` : ''}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => rotatePage(page.pageNumber, -90)}
                      aria-label={`Rotate page ${page.pageNumber} left`}
                      className="rounded-md border border-slate-200 p-1 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => rotatePage(page.pageNumber, 90)}
                      aria-label={`Rotate page ${page.pageNumber} right`}
                      className="rounded-md border border-slate-200 p-1 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCw className="h-4 w-4" />}
              <span>{saving ? 'Applying Rotation…' : 'Save Rotated PDF'}</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={() => downloadBlob(result.blob, result.filename)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                <span>Download Rotated PDF ({formatBytes(result.blob.size)})</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
