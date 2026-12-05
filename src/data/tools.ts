import { StaticPageMeta, ToolCategoryId, ToolMeta } from '../types/tool';
import { pdfTools } from './pdfTools';
import { imageTools } from './imageTools';
import { utilityTools } from './utilityTools';

export const ALL_TOOLS: ToolMeta[] = [...pdfTools, ...imageTools, ...utilityTools];

export const TOOL_BY_SLUG: Record<string, ToolMeta> = Object.fromEntries(
  ALL_TOOLS.map((tool) => [tool.slug, tool])
);

export const POPULAR_TOOLS: ToolMeta[] = ALL_TOOLS.filter((tool) => tool.popular);

export const CATEGORIES: {
  id: ToolCategoryId;
  name: string;
  description: string;
  tools: ToolMeta[];
}[] = [
  {
    id: 'pdf',
    name: 'PDF Tools',
    description: 'Convert, compress, merge, split, rotate, and extract PDF pages directly in your browser.',
    tools: pdfTools,
  },
  {
    id: 'image',
    name: 'Image Tools',
    description: 'Compress, resize, crop, and convert JPG, PNG, and WebP images without quality surprises.',
    tools: imageTools,
  },
  {
    id: 'utilities',
    name: 'Other Useful Tools',
    description: 'Fast everyday utilities for QR codes, secure passwords, text analysis, and calculations.',
    tools: utilityTools,
  },
];

export const STATIC_PAGES: StaticPageMeta[] = [
  {
    slug: '',
    title: 'Convertly Tool – Free Online Tools to Convert, Compress and Simplify',
    description:
      'Free online PDF, image, text, QR code, and calculator tools by Convertly Tool. Fast, private, browser-based utilities for India and worldwide—no signup required.',
    h1: 'Free Online Tools for Everyday Tasks',
  },
  {
    slug: 'tools',
    title: 'All Free Online Tools Directory | Convertly Tool',
    description:
      'Browse all 24 free online PDF, image, text, QR code, password, and calculator tools on Convertly Tool.',
    h1: 'All Free Online Utility Tools',
  },
  {
    slug: 'about',
    title: 'About Us – Convertly Tool',
    description:
      'Learn about Convertly Tool, our mission to provide fast, privacy-first, free online PDF, image, and productivity utilities for users in India and worldwide.',
    h1: 'About Convertly Tool',
  },
  {
    slug: 'contact',
    title: 'Contact Us – Convertly Tool',
    description:
      'Get in touch with the Convertly Tool team for support, feedback, bug reports, or partnership inquiries.',
    h1: 'Contact Convertly Tool',
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy – Convertly Tool',
    description:
      'Read how Convertly Tool processes files locally in your browser and handles site preferences, analytics, and advertising compliance.',
    h1: 'Privacy Policy',
  },
  {
    slug: 'terms',
    title: 'Terms and Conditions – Convertly Tool',
    description:
      'Review the terms of service and acceptable use guidelines for Convertly Tool free online utilities.',
    h1: 'Terms and Conditions',
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer – Convertly Tool',
    description:
      'Important accuracy, file-handling, and third-party liability disclaimers for using Convertly Tool online utilities.',
    h1: 'Disclaimer',
  },
];
