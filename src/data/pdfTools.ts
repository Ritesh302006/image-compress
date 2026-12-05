import { ToolMeta } from '../types/tool';

export const pdfTools: ToolMeta[] = [
  {
    id: 'jpg-to-pdf',
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    shortTitle: 'JPG to PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert one or multiple JPG photos into a clean, print-ready PDF document in seconds.',
    seoTitle: 'JPG to PDF Online Free – Convert JPEG Images to PDF | Convertly Tool',
    seoDescription:
      'Convert JPG and JPEG images to PDF online free in your browser. Reorder photos, choose A4 or Letter size, set margins, and download instantly with no watermarks.',
    h1: 'JPG to PDF Converter – Free Online Tool',
    keywords: ['JPG to PDF online free', 'JPEG to PDF converter', 'convert photo to PDF'],
    popular: true,
    iconName: 'FileImage',
    accentColor: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50',
    supportedFormats: ['JPG', 'JPEG'],
    features: [
      'Combine multiple JPG photos into a single multi-page PDF',
      'Choose A4, US Letter, or Fit-to-Image page dimensions',
      'Portrait, landscape, or automatic per-image orientation',
      'Adjustable page margins and visual drag-free reordering',
      'Processed 100% locally in your browser without file uploads',
    ],
    howToSteps: [
      'Select or drop one or more JPG/JPEG images into the upload box.',
      'Use the arrow buttons to arrange your photos in the exact page order you need.',
      'Choose your preferred page size (such as A4 for India/global printing or Letter), orientation, and margin.',
      'Click "Convert to PDF" and download your finished PDF file immediately.',
    ],
    explanatoryIntro: [
      'Students, professionals, and small businesses frequently need to turn scanned JPG documents—such as exam forms, invoices, ID proofs, or handwritten notes—into a single PDF file for email or government portal submissions.',
      'Convertly Tool runs the entire conversion right inside your web browser using JavaScript and jsPDF. Your photos never leave your device, making it fast even on mobile data and safe for personal paperwork.',
    ],
    privacyNote:
      'All JPG files are read and assembled into a PDF locally on your device. No images are transmitted to external servers.',
    faqs: [
      {
        question: 'Can I combine multiple JPG images into one PDF?',
        answer:
          'Yes. You can add multiple JPG or JPEG files at once, arrange them in any order, and export them as a single multi-page PDF.',
      },
      {
        question: 'Will my converted PDF have a watermark?',
        answer:
          'No. Every PDF created with Convertly Tool is completely free of watermarks and page limits.',
      },
      {
        question: 'Which page size should I pick for printing in India or Europe?',
        answer:
          'Select A4, which is the standard 210 × 297 mm paper size used across India, the UK, Europe, and most of the world. Choose "Fit to Image" if you want each PDF page to match the photo proportions.',
      },
    ],
    relatedSlugs: ['image-to-pdf', 'compress-pdf', 'merge-pdf', 'pdf-to-jpg'],
  },
  {
    id: 'image-to-pdf',
    slug: 'image-to-pdf',
    name: 'Image to PDF',
    shortTitle: 'Image to PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Turn PNG, JPG, WebP, and BMP images into a structured multi-page PDF file.',
    seoTitle: 'Image to PDF Converter Online Free – PNG, WebP, JPG to PDF | Convertly Tool',
    seoDescription:
      'Convert PNG, JPG, WebP, and BMP images to PDF online for free. Arrange pages, pick paper size and margins, and keep your files private on your own device.',
    h1: 'Image to PDF Converter',
    keywords: ['image to PDF', 'PNG to PDF', 'WebP to PDF', 'photos to PDF online'],
    iconName: 'Images',
    accentColor: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50',
    supportedFormats: ['JPG', 'JPEG', 'PNG', 'WebP', 'BMP', 'GIF (first frame)'],
    features: [
      'Supports mixed image formats (PNG, JPG, WebP, BMP) in one PDF',
      'Preserves sharp graphics and flattens transparent PNGs cleanly on white pages',
      'Custom page layout options including A4, Letter, and Fit-to-Image',
      'Reorder or remove individual images before generating the PDF',
    ],
    howToSteps: [
      'Upload any mix of PNG, JPG, WebP, or BMP files from your phone or computer.',
      'Review the thumbnail list and adjust the sequence if needed.',
      'Select page size, orientation, and padding around each image.',
      'Click "Create PDF" to compile and save the final document.',
    ],
    explanatoryIntro: [
      'Modern screenshots, downloaded graphics, and phone photos often arrive in different formats—PNG for screenshots, WebP from web browsers, and JPG from cameras. Converting each one separately wastes time.',
      'This tool normalizes each supported image in an HTML Canvas and embeds it cleanly into a single PDF using pdf-lib, ensuring consistent page sizing and crisp output without server uploads.',
    ],
    privacyNote:
      'Your images are decoded and packaged into a PDF exclusively within your browser session.',
    faqs: [
      {
        question: 'Can I mix PNG screenshots and JPG photos in one PDF?',
        answer:
          'Yes. You can upload PNG, JPG, and WebP files together and combine them into one unified PDF.',
      },
      {
        question: 'How are transparent PNG images handled?',
        answer:
          'Transparent areas are rendered cleanly against a solid white page background so text and diagrams remain legible in any PDF viewer.',
      },
    ],
    relatedSlugs: ['jpg-to-pdf', 'compress-pdf', 'image-format-converter', 'merge-pdf'],
  },
  {
    id: 'compress-pdf',
    slug: 'compress-pdf',
    name: 'Compress PDF',
    shortTitle: 'Compress PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Reduce PDF file size for email attachments, portals, and faster sharing.',
    seoTitle: 'Compress PDF Free Online – Reduce PDF File Size | Convertly Tool',
    seoDescription:
      'Compress PDF files online free right in your browser. Shrink large scanned PDFs for government portals, job applications, and email with quality presets.',
    h1: 'Compress PDF Online Free',
    keywords: ['compress PDF free', 'reduce PDF size', 'shrink PDF online', 'PDF compressor'],
    popular: true,
    iconName: 'Minimize2',
    accentColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50',
    supportedFormats: ['PDF'],
    features: [
      'Three practical compression levels: Balanced, Strong, and Maximum (or Lossless structure optimization)',
      'Instant before-and-after file size comparison with percentage saved',
      'Great for shrinking scanned documents under strict upload limits (e.g., 200 KB, 500 KB, 2 MB)',
      '100% browser-side processing using PDF.js and jsPDF/pdf-lib',
    ],
    howToSteps: [
      'Choose a PDF file from your device.',
      'Pick a compression mode: Balanced for crisp readability, Strong for smaller email files, or Lossless Cleanup for text PDFs.',
      'Click "Compress PDF" and wait a few seconds while pages are optimized locally.',
      'Check the reduced file size and click "Download Compressed PDF".',
    ],
    explanatoryIntro: [
      'Job portals, university admissions, banking KYC forms, and email providers frequently enforce strict PDF size limits such as 500 KB or 2 MB. Scanned PDFs in particular often contain uncompressed high-resolution images that bloat file size.',
      'Convertly Tool offers both structural lossless optimization (via pdf-lib object streams) and smart page re-sampling (via PDF.js canvas rendering at controlled DPI and JPEG quality), helping you strike the right balance between clarity and file size.',
    ],
    privacyNote:
      'Compression happens inside your browser tab. Sensitive PDFs such as bank statements or ID documents stay on your device.',
    faqs: [
      {
        question: 'Which compression mode should I choose?',
        answer:
          'For scanned PDFs or image-heavy brochures, "Balanced" or "Strong" produces the biggest size reduction. For pure text PDFs, try "Lossless Cleanup" first, or use "Balanced" if you need a much smaller file.',
      },
      {
        question: 'Why does raster compression convert pages to images?',
        answer:
          'Re-rendering pages at an optimized resolution and JPEG quality is the most reliable browser-side method to dramatically shrink heavy scanned PDFs without server software.',
      },
    ],
    relatedSlugs: ['merge-pdf', 'split-pdf', 'image-compressor', 'jpg-to-pdf'],
  },
  {
    id: 'merge-pdf',
    slug: 'merge-pdf',
    name: 'Merge PDF',
    shortTitle: 'Merge PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine multiple PDF documents into one ordered PDF without losing quality.',
    seoTitle: 'Merge PDF Online Free – Combine Multiple PDFs | Convertly Tool',
    seoDescription:
      'Merge PDF files online for free with Convertly Tool. Combine resumes, certificates, invoices, and reports in any order directly in your browser.',
    h1: 'Merge PDF Files Online',
    keywords: ['merge PDF online', 'combine PDF files', 'join PDF free'],
    popular: true,
    iconName: 'Layers',
    accentColor: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50',
    supportedFormats: ['PDF'],
    features: [
      'Merge two or dozens of PDF files into one clean document',
      'Displays exact page count for every uploaded PDF',
      'Move files up or down to control the final page sequence',
      'Preserves original vector text, fonts, and page layouts losslessly',
    ],
    howToSteps: [
      'Select or drop two or more PDF files.',
      'Use the up and down controls to arrange the files in your desired sequence.',
      'Click "Merge PDFs" to combine all pages losslessly.',
      'Download the merged PDF immediately.',
    ],
    explanatoryIntro: [
      'Whether you are assembling a resume with academic transcripts, combining monthly GST invoices, or bundling project reports for a client, sending one clean PDF is far better than attaching five separate files.',
      'Our PDF merger uses pdf-lib to copy pages directly from each source document into a new PDF without re-rasterizing text, keeping fonts sharp and hyperlinks or layouts intact.',
    ],
    privacyNote:
      'Files are merged in browser memory on your computer or phone and are never uploaded to a remote server.',
    faqs: [
      {
        question: 'Does merging PDFs reduce text quality?',
        answer:
          'No. Pages are copied structurally into the output PDF, so vector text and graphics stay as sharp as the originals.',
      },
      {
        question: 'What if one of my PDFs is password-protected?',
        answer:
          'Encrypted PDFs that require a password to open cannot be read automatically unless unlocked first.',
      },
    ],
    relatedSlugs: ['split-pdf', 'extract-pdf-pages', 'compress-pdf', 'rotate-pdf'],
  },
  {
    id: 'split-pdf',
    slug: 'split-pdf',
    name: 'Split PDF',
    shortTitle: 'Split PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Separate a PDF into individual pages, fixed intervals, or custom page ranges.',
    seoTitle: 'Split PDF Online Free – Separate PDF Pages & Ranges | Convertly Tool',
    seoDescription:
      'Split PDF files online free. Divide a large PDF by custom page ranges, every N pages, or into single-page PDFs and download individually or as a ZIP.',
    h1: 'Split PDF into Separate Files',
    keywords: ['split PDF online', 'separate PDF pages', 'divide PDF free'],
    iconName: 'Scissors',
    accentColor: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50',
    supportedFormats: ['PDF'],
    features: [
      'Split every page into individual 1-page PDF files',
      'Split by custom ranges (for example: 1-3, 4-6, 7-10)',
      'Split into equal chunks every N pages',
      'Download individual output files or grab all of them in a single ZIP archive',
    ],
    howToSteps: [
      'Upload the PDF file you want to split.',
      'Choose a splitting method: Every Page, Fixed Chunk Size, or Custom Page Ranges.',
      'Click "Split PDF" to generate the separated documents.',
      'Download any part individually or click "Download All as ZIP".',
    ],
    explanatoryIntro: [
      'Large multi-chapter manuals, combined bank statements, or bulk scanned packs often need to be broken into smaller, focused files before sharing.',
      'With Convertly Tool, you can split a PDF into individual pages or cleanly grouped ranges in seconds, with instant ZIP packaging when multiple output files are produced.',
    ],
    privacyNote:
      'All splitting and ZIP packaging happen locally inside your browser tab.',
    faqs: [
      {
        question: 'How do I format custom page ranges?',
        answer:
          'Separate ranges with commas, such as "1-3, 4, 5-8". Each comma-separated entry creates its own output PDF file.',
      },
      {
        question: 'What is the difference between Split PDF and Extract PDF Pages?',
        answer:
          'Split PDF divides a document into multiple output files, whereas Extract PDF Pages lets you pick specific pages and save them into a single new PDF.',
      },
    ],
    relatedSlugs: ['extract-pdf-pages', 'merge-pdf', 'compress-pdf', 'pdf-to-jpg'],
  },
  {
    id: 'pdf-to-jpg',
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG',
    shortTitle: 'PDF to JPG',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert PDF pages into high-resolution JPG images with instant previews.',
    seoTitle: 'PDF to JPG Converter Online Free – High Quality Images | Convertly Tool',
    seoDescription:
      'Convert PDF pages to high-resolution JPG images online for free. Choose DPI scale and JPEG quality, preview every page, and download individually or as a ZIP.',
    h1: 'PDF to JPG Converter',
    keywords: ['PDF to JPG converter', 'convert PDF to image', 'PDF pages to JPEG'],
    popular: true,
    iconName: 'FileOutput',
    accentColor: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50',
    supportedFormats: ['PDF'],
    features: [
      'Render every PDF page into crisp JPG images using PDF.js',
      'Selectable resolution scale (Standard 1x, Sharp 1.5x, High-Res 2x)',
      'Adjustable JPEG quality slider from 60% to 100%',
      'Preview rendered pages and download individually or together as a ZIP',
    ],
    howToSteps: [
      'Upload the PDF document you wish to turn into images.',
      'Select your desired output resolution and JPEG quality.',
      'Click "Convert to JPG" to render all pages locally.',
      'Save individual page images or click "Download All (ZIP)".',
    ],
    explanatoryIntro: [
      'Sharing a document slide on WhatsApp, embedding a PDF chart in a presentation, or uploading a certificate to an image-only form requires turning PDF pages into standard JPG files.',
      'Our converter renders each page through Mozilla PDF.js onto an HTML5 Canvas and exports crisp JPEG files right on your device.',
    ],
    privacyNote:
      'PDF rendering takes place in your browser using an offline-bundled PDF.js worker—no files leave your device.',
    faqs: [
      {
        question: 'Which resolution scale is best?',
        answer:
          '1.5x offers a great balance of crisp text and fast speed. Choose 2x when you need sharp typography for presentations or zooming in.',
      },
      {
        question: 'Can I download all converted pages at once?',
        answer:
          'Yes, once conversion finishes, click "Download All as ZIP" to get every page in a single archive.',
      },
    ],
    relatedSlugs: ['jpg-to-pdf', 'image-compressor', 'extract-pdf-pages', 'split-pdf'],
  },
  {
    id: 'rotate-pdf',
    slug: 'rotate-pdf',
    name: 'Rotate PDF',
    shortTitle: 'Rotate PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Fix upside-down or sideways PDF pages permanently by rotating 90°, 180°, or 270°.',
    seoTitle: 'Rotate PDF Online Free – Fix Page Orientation Permanently | Convertly Tool',
    seoDescription:
      'Rotate PDF pages online free. Turn all pages or selected pages 90, 180, or 270 degrees with live page previews and save a permanently fixed PDF.',
    h1: 'Rotate PDF Pages Online',
    keywords: ['rotate PDF online', 'fix sideways PDF', 'turn PDF pages 90 degrees'],
    iconName: 'RotateCw',
    accentColor: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50',
    supportedFormats: ['PDF'],
    features: [
      'Preview page thumbnails before downloading',
      'Rotate individual pages or apply rotation to all pages in one click',
      'Supports 90° clockwise, 90° counter-clockwise, and 180° turns',
      'Saves permanent page orientation metadata without re-compressing text',
    ],
    howToSteps: [
      'Upload your PDF to view thumbnails of every page.',
      'Rotate individual pages using their buttons, or use the global buttons to rotate all pages together.',
      'Click "Save Rotated PDF" to apply the new orientations.',
      'Download your properly aligned PDF file.',
    ],
    explanatoryIntro: [
      'Scanned documents and phone-captured PDFs often end up sideways or upside down. Simply rotating the view inside a PDF reader does not fix the file for the person you send it to.',
      'Convertly Tool updates the actual page rotation angle inside the PDF structure using pdf-lib so the document opens upright on every device and viewer.',
    ],
    privacyNote:
      'Page thumbnails and rotation updates are generated locally in your browser without sending the PDF anywhere.',
    faqs: [
      {
        question: 'Can I rotate just one sideways page instead of the whole PDF?',
        answer:
          'Yes! Each page thumbnail has its own rotate button, so you can fix only the pages that are oriented incorrectly.',
      },
      {
        question: 'Does rotating pages blur the document?',
        answer:
          'No. Rotation updates the PDF page orientation property without re-encoding text or images.',
      },
    ],
    relatedSlugs: ['merge-pdf', 'extract-pdf-pages', 'split-pdf', 'compress-pdf'],
  },
  {
    id: 'extract-pdf-pages',
    slug: 'extract-pdf-pages',
    name: 'Extract PDF Pages',
    shortTitle: 'Extract PDF Pages',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Pick specific pages from a PDF by clicking thumbnails or entering page numbers.',
    seoTitle: 'Extract PDF Pages Online Free – Save Selected Pages | Convertly Tool',
    seoDescription:
      'Extract specific pages from any PDF online free. Visually select pages from thumbnails or type page ranges like 1, 3-5 and download a clean new PDF.',
    h1: 'Extract Pages from PDF',
    keywords: ['extract PDF pages', 'remove unwanted PDF pages', 'save specific PDF pages'],
    iconName: 'FileCheck2',
    accentColor: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50',
    supportedFormats: ['PDF'],
    features: [
      'Visual thumbnail selector to click pages on or off',
      'Quick text range input (e.g., 1, 3-5, 8) plus Select All / Clear buttons',
      'Preserves original text, links, and resolution of selected pages',
      'Instant single-file PDF export directly in your browser',
    ],
    howToSteps: [
      'Upload a multi-page PDF to load page previews.',
      'Click the pages you want to keep, or type page numbers/ranges in the selection box.',
      'Click "Extract Selected Pages" to build your new PDF.',
      'Download the resulting document containing only the chosen pages.',
    ],
    explanatoryIntro: [
      'When you only need two relevant pages from a 60-page report, sending the entire file wastes bandwidth and forces recipients to hunt for the right section.',
      'This tool lets you visually pick exact pages—or enter ranges—and copies only those pages into a lightweight, clean PDF without altering your original file.',
    ],
    privacyNote:
      'Your original PDF stays untouched on your device and is processed entirely inside your browser.',
    faqs: [
      {
        question: 'Does extracting pages modify my original PDF file?',
        answer:
          'No. A brand-new PDF is created with your chosen pages while your original file remains unchanged on your device.',
      },
      {
        question: 'Can I select non-consecutive pages like 2, 5, and 9-11?',
        answer:
          'Yes. Either click those thumbnails directly or type "2, 5, 9-11" into the page range field.',
      },
    ],
    relatedSlugs: ['split-pdf', 'merge-pdf', 'rotate-pdf', 'compress-pdf'],
  },
];
