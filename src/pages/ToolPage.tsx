import React, { Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ToolPageShell } from '../components/ToolPageShell';
import { TOOL_BY_SLUG } from '../data/tools';
import { NotFoundPage } from './NotFoundPage';

// Lazy-load heavy tool bundles so initial page loads stay fast
const ImageToPdfTool = lazy(() =>
  import('../tools/pdf/ImageToPdfTool').then((m) => ({ default: m.ImageToPdfTool }))
);
const CompressPdfTool = lazy(() =>
  import('../tools/pdf/CompressPdfTool').then((m) => ({ default: m.CompressPdfTool }))
);
const MergePdfTool = lazy(() =>
  import('../tools/pdf/MergePdfTool').then((m) => ({ default: m.MergePdfTool }))
);
const SplitPdfTool = lazy(() =>
  import('../tools/pdf/SplitPdfTool').then((m) => ({ default: m.SplitPdfTool }))
);
const PdfToJpgTool = lazy(() =>
  import('../tools/pdf/PdfToJpgTool').then((m) => ({ default: m.PdfToJpgTool }))
);
const RotatePdfTool = lazy(() =>
  import('../tools/pdf/RotatePdfTool').then((m) => ({ default: m.RotatePdfTool }))
);
const ExtractPdfPagesTool = lazy(() =>
  import('../tools/pdf/ExtractPdfPagesTool').then((m) => ({ default: m.ExtractPdfPagesTool }))
);

const ImageCompressorTool = lazy(() =>
  import('../tools/image/ImageCompressorTool').then((m) => ({ default: m.ImageCompressorTool }))
);
const ImageResizerTool = lazy(() =>
  import('../tools/image/ImageResizerTool').then((m) => ({ default: m.ImageResizerTool }))
);
const ImageCropperTool = lazy(() =>
  import('../tools/image/ImageCropperTool').then((m) => ({ default: m.ImageCropperTool }))
);
const ImageConverterTool = lazy(() =>
  import('../tools/image/ImageConverterTool').then((m) => ({ default: m.ImageConverterTool }))
);

const QrCodeGeneratorTool = lazy(() =>
  import('../tools/utilities/QrCodeGeneratorTool').then((m) => ({ default: m.QrCodeGeneratorTool }))
);
const PasswordGeneratorTool = lazy(() =>
  import('../tools/utilities/PasswordGeneratorTool').then((m) => ({ default: m.PasswordGeneratorTool }))
);
const WordCounterTool = lazy(() =>
  import('../tools/utilities/WordCounterTool').then((m) => ({ default: m.WordCounterTool }))
);
const CharacterCounterTool = lazy(() =>
  import('../tools/utilities/CharacterCounterTool').then((m) => ({ default: m.CharacterCounterTool }))
);
const CaseConverterTool = lazy(() =>
  import('../tools/utilities/CaseConverterTool').then((m) => ({ default: m.CaseConverterTool }))
);
const PercentageCalculatorTool = lazy(() =>
  import('../tools/utilities/PercentageCalculatorTool').then((m) => ({
    default: m.PercentageCalculatorTool,
  }))
);
const AgeCalculatorTool = lazy(() =>
  import('../tools/utilities/AgeCalculatorTool').then((m) => ({ default: m.AgeCalculatorTool }))
);
const TextReverserTool = lazy(() =>
  import('../tools/utilities/TextReverserTool').then((m) => ({ default: m.TextReverserTool }))
);

function renderToolWorkspace(slug: string): React.ReactNode {
  switch (slug) {
    // PDF Tools
    case 'jpg-to-pdf':
      return <ImageToPdfTool mode="jpg" />;
    case 'image-to-pdf':
      return <ImageToPdfTool mode="all" />;
    case 'compress-pdf':
      return <CompressPdfTool />;
    case 'merge-pdf':
      return <MergePdfTool />;
    case 'split-pdf':
      return <SplitPdfTool />;
    case 'pdf-to-jpg':
      return <PdfToJpgTool />;
    case 'rotate-pdf':
      return <RotatePdfTool />;
    case 'extract-pdf-pages':
      return <ExtractPdfPagesTool />;

    // Image Tools
    case 'image-compressor':
      return <ImageCompressorTool />;
    case 'resize-image':
      return <ImageResizerTool />;
    case 'image-cropper':
      return <ImageCropperTool />;
    case 'jpg-to-png':
      return (
        <ImageConverterTool
          allowedExtensions={['jpg', 'jpeg']}
          acceptAttr=".jpg,.jpeg,image/jpeg"
          dropLabel="Drop JPG / JPEG images to convert to PNG"
          dropHint="Lossless PNG conversion directly in your browser"
          fixedTarget="image/png"
        />
      );
    case 'png-to-jpg':
      return (
        <ImageConverterTool
          allowedExtensions={['png']}
          acceptAttr=".png,image/png"
          dropLabel="Drop PNG images to convert to JPG"
          dropHint="Includes transparency fill color and quality control"
          fixedTarget="image/jpeg"
        />
      );
    case 'webp-to-jpg':
      return (
        <ImageConverterTool
          allowedExtensions={['webp']}
          acceptAttr=".webp,image/webp"
          dropLabel="Drop WebP images to convert to JPG"
          dropHint="Turn .webp downloads into universally compatible .jpg files"
          fixedTarget="image/jpeg"
        />
      );
    case 'jpg-to-webp':
      return (
        <ImageConverterTool
          allowedExtensions={['jpg', 'jpeg']}
          acceptAttr=".jpg,.jpeg,image/jpeg"
          dropLabel="Drop JPG / JPEG images to convert to WebP"
          dropHint="Create smaller, web-optimized WebP images"
          fixedTarget="image/webp"
        />
      );
    case 'image-format-converter':
      return (
        <ImageConverterTool
          allowedExtensions={['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif']}
          acceptAttr="image/jpeg,image/png,image/webp,image/bmp,image/gif,.jpg,.jpeg,.png,.webp,.bmp,.gif"
          dropLabel="Drop JPG, PNG, WebP, BMP, or GIF images"
          dropHint="Convert mixed image batches to JPG, PNG, or WebP"
          defaultTarget="image/png"
        />
      );

    // Utility Tools
    case 'qr-code-generator':
      return <QrCodeGeneratorTool />;
    case 'password-generator':
      return <PasswordGeneratorTool />;
    case 'word-counter':
      return <WordCounterTool />;
    case 'character-counter':
      return <CharacterCounterTool />;
    case 'case-converter':
      return <CaseConverterTool />;
    case 'percentage-calculator':
      return <PercentageCalculatorTool />;
    case 'age-calculator':
      return <AgeCalculatorTool />;
    case 'text-reverser':
      return <TextReverserTool />;
    default:
      return null;
  }
}

export function ToolPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const tool = TOOL_BY_SLUG[slug];

  if (!tool) {
    return <NotFoundPage />;
  }

  return (
    <ToolPageShell tool={tool}>
      <Suspense
        fallback={
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
            <span>Loading {tool.name}…</span>
          </div>
        }
      >
        {renderToolWorkspace(tool.slug)}
      </Suspense>
    </ToolPageShell>
  );
}
