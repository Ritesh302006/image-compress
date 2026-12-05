import { ToolMeta } from '../types/tool';

export const imageTools: ToolMeta[] = [
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Image Compressor',
    shortTitle: 'Image Compressor',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Shrink JPG, PNG, and WebP file sizes dramatically while keeping images crisp.',
    seoTitle: 'Image Compressor Online Free – Reduce Photo Size in KB | Convertly Tool',
    seoDescription:
      'Compress JPG, PNG, and WebP images online free without losing visual clarity. Ideal for reducing photo size in KB for websites, forms, and WhatsApp.',
    h1: 'Image Compressor Online Free',
    keywords: ['image compressor online', 'reduce image size in KB', 'compress photo free'],
    popular: true,
    iconName: 'Gauge',
    accentColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50',
    supportedFormats: ['JPG', 'JPEG', 'PNG', 'WebP'],
    features: [
      'Batch compress multiple images at the same time',
      'Adjustable quality slider (10%–100%) and optional max dimension cap',
      'Convert to WebP or JPEG during compression for extra KB savings',
      'Shows exact original size, compressed size, and percentage reduced',
    ],
    howToSteps: [
      'Upload one or more JPG, PNG, or WebP images.',
      'Adjust the compression quality slider and optional maximum width.',
      'Click "Compress Images" to process all files locally in your browser.',
      'Compare file sizes and download individually or as a ZIP file.',
    ],
    explanatoryIntro: [
      'Large smartphone photos often exceed 3–5 MB, slowing down websites and hitting upload limits on online application forms, scholarship portals, and email attachments.',
      'Convertly Tool uses the browser HTML Canvas API to re-encode images cleanly at your chosen quality level—helping you reduce photos to manageable KB sizes while keeping details sharp.',
    ],
    privacyNote:
      'Compression happens directly inside your browser via Canvas. Photos are never uploaded to any cloud server.',
    faqs: [
      {
        question: 'How do I compress a PNG to a much smaller file size?',
        answer:
          'PNG is lossless by default, so changing the output format to WebP or JPEG during compression usually achieves 60%–85% smaller file sizes.',
      },
      {
        question: 'What quality setting gives the best balance?',
        answer:
          'A quality between 75% and 85% typically cuts file size in half or more while looking virtually identical to the original image.',
      },
    ],
    relatedSlugs: ['resize-image', 'jpg-to-webp', 'png-to-jpg', 'compress-pdf'],
  },
  {
    id: 'resize-image',
    slug: 'resize-image',
    name: 'Image Resizer',
    shortTitle: 'Image Resizer',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Resize images by exact pixels, percentage, or social & document presets.',
    seoTitle: 'Resize Image Online Free – Change Photo Dimensions in Pixels | Convertly Tool',
    seoDescription:
      'Resize JPG, PNG, and WebP images online free by exact width and height, percentage, or social media presets. Lock aspect ratio and download instantly.',
    h1: 'Resize Image Online Free',
    keywords: ['resize image online', 'photo resizer in pixels', 'image dimension changer'],
    popular: true,
    iconName: 'Scaling',
    accentColor: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50',
    supportedFormats: ['JPG', 'PNG', 'WebP', 'BMP'],
    features: [
      'Resize by exact pixel dimensions (width × height) with optional aspect-ratio lock',
      'Quick percentage scaling (25%, 50%, 75%, or custom %)',
      'Handy presets for Instagram, YouTube Thumbnails, Full HD, and Profile Avatars',
      'Choose output format (JPG, PNG, WebP) and compression quality',
    ],
    howToSteps: [
      'Upload the image you want to resize.',
      'Select Pixel Dimensions, Percentage, or a quick Preset size.',
      'Keep "Lock Aspect Ratio" enabled to prevent stretching, or unlock for exact dimensions.',
      'Click "Resize & Preview" and download the resized image.',
    ],
    explanatoryIntro: [
      'Whether you need a 1280×720 YouTube thumbnail, a crisp 1080×1080 social post, or smaller dimensions for an online exam registration portal, resizing photos manually in heavy desktop software takes too long.',
      'Our Image Resizer calculates smooth bilinear/high-quality Canvas downscaling right in your browser so your resized images look clean without pixelation.',
    ],
    privacyNote:
      'All resizing is executed locally in your browser memory; no images are transmitted elsewhere.',
    faqs: [
      {
        question: 'How do I resize an image without distorting it?',
        answer:
          'Keep the "Lock Aspect Ratio" toggle turned on. When you change the width, the height updates automatically in proportion.',
      },
      {
        question: 'Can I also change the image format when resizing?',
        answer:
          'Yes, you can export your resized image as JPG, PNG, or WebP.',
      },
    ],
    relatedSlugs: ['image-cropper', 'image-compressor', 'image-format-converter', 'jpg-to-pdf'],
  },
  {
    id: 'image-cropper',
    slug: 'image-cropper',
    name: 'Image Cropper',
    shortTitle: 'Image Cropper',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Crop photos interactively with drag handles and popular aspect ratio presets.',
    seoTitle: 'Image Cropper Online Free – Crop Photos to Any Ratio | Convertly Tool',
    seoDescription:
      'Crop JPG, PNG, and WebP images online for free. Drag the interactive crop box, choose 1:1, 16:9, 4:3, or freeform ratios, and download instantly.',
    h1: 'Online Image Cropper',
    keywords: ['image cropper online', 'crop photo free', 'square image cropper'],
    iconName: 'Crop',
    accentColor: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50',
    supportedFormats: ['JPG', 'PNG', 'WebP', 'BMP'],
    features: [
      'Interactive drag-to-move and corner-resize crop selection',
      'Aspect ratio presets: Freeform, 1:1 Square, 16:9, 4:3, 3:2, and 4:5 Portrait',
      'Live pixel readout showing exact cropped output width and height',
      'Export cropped result in PNG, JPG, or WebP format',
    ],
    howToSteps: [
      'Upload an image from your computer or mobile gallery.',
      'Select Freeform or a fixed aspect ratio like 1:1 or 16:9.',
      'Drag the crop box or its corner handles to frame the exact area you want.',
      'Click "Crop Image", verify the preview, and download your cropped photo.',
    ],
    explanatoryIntro: [
      'Removing unwanted edges, framing a clean square profile photo, or preparing a 16:9 blog banner should be effortless on both desktop and mobile screens.',
      'Convertly Tool provides a touch-friendly interactive crop canvas that outputs pixel-accurate crops directly from the original image resolution.',
    ],
    privacyNote:
      'Cropping happens locally inside your browser using the HTML5 Canvas API.',
    faqs: [
      {
        question: 'Does cropping reduce the resolution of the kept area?',
        answer:
          'No. The cropped output is rendered directly from your original image pixels at full clarity for the selected region.',
      },
      {
        question: 'Does the cropper work on mobile touchscreens?',
        answer:
          'Yes. Pointer events support both mouse dragging and finger touch gestures smoothly.',
      },
    ],
    relatedSlugs: ['resize-image', 'image-compressor', 'jpg-to-png', 'png-to-jpg'],
  },
  {
    id: 'jpg-to-png',
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    shortTitle: 'JPG to PNG',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert JPG and JPEG photos into lossless PNG files in batch.',
    seoTitle: 'JPG to PNG Converter Online Free – Batch Convert JPEG to PNG | Convertly Tool',
    seoDescription:
      'Convert JPG to PNG online free in seconds. Batch convert multiple JPEG photos into lossless PNG format with instant browser-side downloads.',
    h1: 'JPG to PNG Converter',
    keywords: ['JPG to PNG', 'convert JPEG to PNG', 'JPG to PNG online free'],
    iconName: 'ImagePlus',
    accentColor: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/50',
    supportedFormats: ['JPG', 'JPEG'],
    features: [
      'Lossless PNG encoding preserves crisp edges for editing workflows',
      'Supports batch conversion of multiple JPG files at once',
      'Individual file downloads or one-click ZIP archive export',
      'Instant browser conversion with zero file upload delays',
    ],
    howToSteps: [
      'Drop or select one or more JPG/JPEG images.',
      'Click "Convert to PNG" to render lossless PNG files locally.',
      'Download each converted PNG or save all files together in a ZIP.',
    ],
    explanatoryIntro: [
      'When you plan to edit a photo repeatedly, add overlays, or upload graphics to design tools that prefer lossless assets, converting JPG to PNG prevents repeated JPEG compression artifacts.',
      'Convertly Tool decodes each JPG in your browser and encodes a fresh PNG file instantly—no upload queues or account sign-ins.',
    ],
    privacyNote:
      'All JPG to PNG conversions run strictly on your own device.',
    faqs: [
      {
        question: 'Why is the PNG file larger than the original JPG?',
        answer:
          'JPG uses lossy compression designed for small photo sizes, while PNG uses lossless compression that retains exact pixel data, resulting in larger files for complex photographs.',
      },
      {
        question: 'Does converting JPG to PNG automatically make the background transparent?',
        answer:
          'No. JPG files do not contain transparency data, so the existing background remains opaque inside the new PNG.',
      },
    ],
    relatedSlugs: ['png-to-jpg', 'image-format-converter', 'image-compressor', 'jpg-to-webp'],
  },
  {
    id: 'png-to-jpg',
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    shortTitle: 'PNG to JPG',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert heavy PNG screenshots and graphics into lightweight JPG images.',
    seoTitle: 'PNG to JPG Converter Online Free – Reduce Image Size | Convertly Tool',
    seoDescription:
      'Convert PNG to JPG online free. Automatically fill transparent backgrounds with white or any custom color, adjust quality, and download smaller JPG files.',
    h1: 'PNG to JPG Converter',
    keywords: ['PNG to JPG converter', 'convert PNG to JPEG', 'transparent PNG to JPG'],
    popular: true,
    iconName: 'RefreshCw',
    accentColor: 'text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/50',
    supportedFormats: ['PNG'],
    features: [
      'Converts large PNGs into compact, universally accepted JPGs',
      'Custom background color picker for transparent PNG areas (defaults to pure white)',
      'Adjustable JPEG quality slider (10%–100%)',
      'Batch support with ZIP download for multiple files',
    ],
    howToSteps: [
      'Select one or more PNG images from your device.',
      'Choose a background fill color (used if your PNG has transparency) and JPEG quality.',
      'Click "Convert to JPG" to process all images immediately.',
      'Download your smaller JPG files individually or as a ZIP.',
    ],
    explanatoryIntro: [
      'Many government portals, job application sites, and older email or CMS platforms only accept JPG uploads—and reject PNG screenshots or oversized graphics.',
      'Our PNG to JPG converter shrinks file size dramatically while letting you choose how transparent backgrounds appear, preventing unwanted black boxes around logos or icons.',
    ],
    privacyNote:
      'Images are converted locally in your browser; nothing is sent to external servers.',
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer:
          'Because JPG does not support transparency, transparent pixels are filled with your chosen background color (white by default).',
      },
      {
        question: 'Will PNG to JPG reduce my file size?',
        answer:
          'Usually yes—often by 50% to 80%, especially for screenshots or photographic PNGs.',
      },
    ],
    relatedSlugs: ['jpg-to-png', 'webp-to-jpg', 'image-compressor', 'jpg-to-pdf'],
  },
  {
    id: 'webp-to-jpg',
    slug: 'webp-to-jpg',
    name: 'WebP to JPG',
    shortTitle: 'WebP to JPG',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert modern WebP downloads into widely compatible JPG images.',
    seoTitle: 'WebP to JPG Converter Online Free – Save WebP as JPEG | Convertly Tool',
    seoDescription:
      'Convert WebP images to JPG online free in your browser. Fix compatibility issues with older apps, portals, and editors while preserving sharp photo quality.',
    h1: 'WebP to JPG Converter',
    keywords: ['WebP to JPG', 'convert WebP to JPEG', 'WebP image converter'],
    iconName: 'FileImage',
    accentColor: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50',
    supportedFormats: ['WebP'],
    features: [
      'Turns .webp downloads into standard .jpg files accepted everywhere',
      'Handles transparent WebP stickers/graphics cleanly with white or custom backdrop',
      'Batch conversion with quality slider and instant ZIP export',
      'Runs 100% locally in Chrome, Edge, Safari, and Firefox',
    ],
    howToSteps: [
      'Upload one or multiple .webp images.',
      'Set your preferred JPEG quality and transparency background color.',
      'Click "Convert to JPG" and download your ready-to-use JPEG files.',
    ],
    explanatoryIntro: [
      'Images saved from modern websites frequently download in the .webp format. While great for browsers, many desktop presentation apps, print shops, and upload portals still reject WebP files.',
      'Convertly Tool instantly decodes WebP images in your browser and outputs clean JPG files ready for any software or form.',
    ],
    privacyNote:
      'Your WebP files are converted directly on your device with zero server uploads.',
    faqs: [
      {
        question: 'Does WebP to JPG work for batch downloads?',
        answer:
          'Yes, you can drop multiple WebP files at once and download all converted JPGs in a single ZIP archive.',
      },
      {
        question: 'What quality setting should I use for WebP to JPG?',
        answer:
          '90% keeps details crisp without introducing noticeable compression artifacts.',
      },
    ],
    relatedSlugs: ['jpg-to-webp', 'png-to-jpg', 'image-format-converter', 'image-compressor'],
  },
  {
    id: 'jpg-to-webp',
    slug: 'jpg-to-webp',
    name: 'JPG to WebP',
    shortTitle: 'JPG to WebP',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert JPG photos to next-gen WebP for faster websites and smaller storage.',
    seoTitle: 'JPG to WebP Converter Online Free – Optimize Web Images | Convertly Tool',
    seoDescription:
      'Convert JPG to WebP online free for faster page speed and Core Web Vitals. Shrink image sizes by 25–40% compared to JPEG directly in your browser.',
    h1: 'JPG to WebP Converter',
    keywords: ['JPG to WebP', 'convert JPEG to WebP', 'WebP optimizer online'],
    iconName: 'Zap',
    accentColor: 'text-lime-600 dark:text-lime-400 bg-lime-50 dark:bg-lime-950/50',
    supportedFormats: ['JPG', 'JPEG'],
    features: [
      'Produces significantly smaller files than standard JPG at similar visual quality',
      'Helps blogs, e-commerce stores, and portfolios improve Core Web Vitals (LCP)',
      'Supports batch conversion and quality tuning from 10% to 100%',
      'Instant side-by-side size savings comparison',
    ],
    howToSteps: [
      'Select one or more JPG/JPEG images.',
      'Choose your WebP quality target (80% is ideal for most websites).',
      'Click "Convert to WebP" and inspect the KB savings.',
      'Download individual .webp images or all files as a ZIP.',
    ],
    explanatoryIntro: [
      'WebP is Google’s modern image format supported by all major browsers, typically delivering 25% to 40% smaller file sizes than equivalent JPG images—making web pages load noticeably faster on mobile connections.',
      'Developers, bloggers, and store owners can convert product shots or hero banners to WebP right here without installing command-line tools.',
    ],
    privacyNote:
      'Conversions run completely locally using your browser’s built-in WebP encoder.',
    faqs: [
      {
        question: 'Are WebP images supported on modern browsers and WordPress?',
        answer:
          'Yes. Chrome, Safari, Edge, Firefox, Android, iOS, WordPress, and Shopify all support WebP natively.',
      },
      {
        question: 'What quality value works best for web publishing?',
        answer:
          '75% to 85% delivers sharp visuals with major bandwidth savings.',
      },
    ],
    relatedSlugs: ['webp-to-jpg', 'image-compressor', 'resize-image', 'image-format-converter'],
  },
  {
    id: 'image-format-converter',
    slug: 'image-format-converter',
    name: 'Image Format Converter',
    shortTitle: 'Format Converter',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert between JPG, PNG, WebP, BMP, and GIF formats in one flexible workspace.',
    seoTitle: 'Image Format Converter Online Free – JPG, PNG, WebP | Convertly Tool',
    seoDescription:
      'Free online image format converter supporting JPG, PNG, WebP, BMP, and GIF inputs. Batch convert to PNG, JPEG, or WebP with quality and background controls.',
    h1: 'Universal Image Format Converter',
    keywords: ['image format converter', 'convert image online free', 'PNG JPG WebP converter'],
    iconName: 'ArrowLeftRight',
    accentColor: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50',
    supportedFormats: ['JPG', 'JPEG', 'PNG', 'WebP', 'BMP', 'GIF (static)'],
    features: [
      'Accepts mixed image types in a single batch queue',
      'Export any uploaded image as JPG, PNG, or WebP',
      'Custom transparency background color when exporting to JPG',
      'Download results individually or bundled in a ZIP archive',
    ],
    howToSteps: [
      'Upload images of any supported format (JPG, PNG, WebP, BMP, or GIF).',
      'Choose your target output format (JPG, PNG, or WebP) and quality.',
      'Click "Convert All" to transform every file in seconds.',
      'Download the converted images individually or as a single ZIP.',
    ],
    explanatoryIntro: [
      'Instead of switching tools for every file extension, the Universal Image Format Converter handles mixed batches in one step—turning BMPs, WebPs, PNGs, and JPGs into whichever standard format your project demands.',
      'Everything is processed locally in your browser so large batches finish fast with full privacy.',
    ],
    privacyNote:
      'Image decoding and encoding stay completely inside your browser tab.',
    faqs: [
      {
        question: 'What happens if I upload an animated GIF?',
        answer:
          'Static formats like JPG and PNG capture the first frame of the GIF cleanly.',
      },
      {
        question: 'Can I convert a folder of mixed PNG and WebP files to JPG at once?',
        answer:
          'Yes! Select all of them together, pick JPG as the target format, and download them in one ZIP.',
      },
    ],
    relatedSlugs: ['png-to-jpg', 'jpg-to-png', 'webp-to-jpg', 'jpg-to-webp'],
  },
];
