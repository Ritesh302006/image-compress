import { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Download, Loader2, Minimize2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { FileDropzone } from '../../components/FileDropzone';
import {
  MAX_PDF_FILE_SIZE,
  downloadBlob,
  formatBytes,
  getSafeBaseName,
  validateFiles,
} from '../../utils/fileHelpers';
import { loadPdfDocument, renderPdfPageToDataUrl } from '../../utils/pdfClient';

type CompressionMode = 'balanced' | 'strong' | 'lossless';

export function CompressPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<CompressionMode>('balanced');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    blob: Blob;
    filename: string;
    pageCount: number;
    note?: string;
  } | null>(null);

  const handleFilesSelected = (files: File[]) => {
    setError(null);
    setResult(null);
    const { valid, errors } = validateFiles(files, {
      allowedExtensions: ['pdf'],
      maxFileSize: MAX_PDF_FILE_SIZE,
      maxFiles: 1,
    });
    if (errors.length > 0) setError(errors.join(' '));
    if (valid[0]) setFile(valid[0]);
  };

  const handleCompress = async () => {
    if (!file) return;
    setProcessing(true);
    setError(null);
    setResult(null);

    try {
      if (mode === 'lossless') {
        setProgress('Optimizing PDF structure…');
        const bytes = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(bytes);
        pdfDoc.setTitle('');
        pdfDoc.setSubject('');
        pdfDoc.setKeywords([]);
        const savedBytes = await pdfDoc.save({ useObjectStreams: true });
        const blob = new Blob([new Uint8Array(savedBytes)], { type: 'application/pdf' });
        const note =
          blob.size >= file.size
            ? 'This PDF is already structurally compact. Switch to "Balanced" or "Strong" compression for a bigger size reduction on embedded images.'
            : undefined;
        setResult({
          blob,
          filename: `${getSafeBaseName(file.name)}-compressed.pdf`,
          pageCount: pdfDoc.getPageCount(),
          note,
        });
        return;
      }

      const scale = mode === 'balanced' ? 1.25 : 0.95;
      const quality = mode === 'balanced' ? 0.68 : 0.48;

      const pdf = await loadPdfDocument(file);
      const total = pdf.numPages;
      let doc: jsPDF | null = null;

      for (let pageNum = 1; pageNum <= total; pageNum++) {
        setProgress(`Compressing page ${pageNum} of ${total}…`);
        const page = await pdf.getPage(pageNum);
        const origViewport = page.getViewport({ scale: 1 });
        const { dataUrl } = await renderPdfPageToDataUrl(pdf, pageNum, {
          scale,
          mimeType: 'image/jpeg',
          quality,
        });

        const ptW = origViewport.width;
        const ptH = origViewport.height;
        const orient = ptW > ptH ? 'landscape' : 'portrait';

        if (!doc) {
          doc = new jsPDF({
            orientation: orient,
            unit: 'pt',
            format: [ptW, ptH],
            compress: true,
          });
        } else {
          doc.addPage([ptW, ptH], orient);
        }

        doc.addImage(dataUrl, 'JPEG', 0, 0, ptW, ptH, undefined, 'FAST');
      }

      if (!doc) throw new Error('The PDF appears to have zero pages.');
      const blob = doc.output('blob');
      const note =
        blob.size >= file.size
          ? 'This text/vector PDF was already smaller than rasterized pages. Try "Lossless Cleanup" or keep your original file.'
          : undefined;

      setResult({
        blob,
        filename: `${getSafeBaseName(file.name)}-compressed.pdf`,
        pageCount: total,
        note,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not compress this PDF. Ensure it is not password-protected.'
      );
    } finally {
      setProcessing(false);
      setProgress('');
    }
  };

  const savedPercent =
    file && result && file.size > 0
      ? Math.round(((file.size - result.blob.size) / file.size) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <FileDropzone
        accept=".pdf,application/pdf"
        maxSizeBytes={MAX_PDF_FILE_SIZE}
        label="Drop a PDF file here to compress"
        hint="Works great on scanned documents, IDs, forms, and image-heavy PDFs"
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
              <p className="text-xs text-slate-500">Original size: {formatBytes(file.size)}</p>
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

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Compression Level
            </legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {[
                {
                  id: 'balanced' as const,
                  title: 'Balanced (Recommended)',
                  desc: 'Crisp readability with major KB savings on scans & photos.',
                },
                {
                  id: 'strong' as const,
                  title: 'Strong Compression',
                  desc: 'Smallest file size for strict upload portals (e.g., 200–500 KB).',
                },
                {
                  id: 'lossless' as const,
                  title: 'Lossless Cleanup',
                  desc: 'Keeps selectable vector text intact; strips metadata & packs streams.',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    mode === opt.id
                      ? 'border-brand-600 bg-brand-50/70 dark:border-brand-500 dark:bg-brand-950/30'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="compression-mode"
                    value={opt.id}
                    checked={mode === opt.id}
                    onChange={() => {
                      setMode(opt.id);
                      setResult(null);
                    }}
                    className="sr-only"
                  />
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{opt.title}</div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{opt.desc}</div>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            disabled={processing}
            onClick={handleCompress}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
          >
            {processing ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{processing ? progress || 'Compressing…' : 'Compress PDF'}</span>
          </button>

          {result && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Compression Complete ({result.pageCount} {result.pageCount === 1 ? 'page' : 'pages'})
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {formatBytes(file.size)} → <strong>{formatBytes(result.blob.size)}</strong>{' '}
                    {savedPercent > 0 && (
                      <span className="ml-1 inline-block rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
                        Saved {savedPercent}%
                      </span>
                    )}
                  </p>
                  {result.note && (
                    <p className="mt-2 text-xs text-amber-800 dark:text-amber-300">{result.note}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => downloadBlob(result.blob, result.filename)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Compressed PDF</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
