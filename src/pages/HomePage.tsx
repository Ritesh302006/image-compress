import { useMemo, useState } from 'react';
import {
  ChevronDown,
  Globe2,
  Lock,
  Search,
  Sparkles,
  UploadCloud,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSense/AdSlot';
import { SEO } from '../components/SEO';
import { ToolCard } from '../components/ToolCard';
import { siteConfig } from '../config/site';
import { ALL_TOOLS, CATEGORIES, POPULAR_TOOLS } from '../data/tools';

const HOME_FAQS = [
  {
    question: 'Are all tools on Convertly Tool completely free?',
    answer:
      'Yes. Every PDF, image, text, QR code, and calculator utility on Convertly Tool is 100% free to use with no account registration, daily limits, or watermarks.',
  },
  {
    question: 'Are my PDFs and photos uploaded to a server?',
    answer:
      'No. All file conversions, compressions, crops, merges, and password generations run directly inside your own web browser using JavaScript, HTML Canvas, Web Crypto, PDF.js, jsPDF, and pdf-lib. Your files remain on your device.',
  },
  {
    question: 'Does Convertly Tool work on mobile phones in India and worldwide?',
    answer:
      'Yes. The entire interface is mobile-first and lightweight, designed to load quickly over 4G/5G mobile connections as well as desktop browsers worldwide.',
  },
  {
    question: 'Which browsers are supported?',
    answer:
      'Convertly Tool works on modern versions of Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, and mobile browsers on Android and iOS.',
  },
];

export function HomePage() {
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return ALL_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [search]);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      description: siteConfig.tagline,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  const categoryAnchorMap: Record<string, string> = {
    pdf: 'pdf-tools',
    image: 'image-tools',
    utilities: 'other-utilities',
  };

  return (
    <>
      <SEO
        title="Convertly Tool – Free Online Tools to Convert, Compress and Simplify"
        description="Free online PDF, image, text, QR code, and calculator tools by Convertly Tool. Fast, private, browser-based utilities for India and worldwide—no signup required."
        canonicalPath="/"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-50/80 via-white to-slate-50 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-brand-700 shadow-sm dark:border-brand-800 dark:bg-slate-900 dark:text-brand-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.tagline}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Free Online Tools for Everyday Tasks
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Convert, compress and manage your files with simple, fast and free online tools.
          </p>

          {/* Search Tools Input */}
          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tools (e.g., JPG to PDF, Image Compressor, QR Code, Word Counter)..."
                aria-label="Search Convertly Tool utilities"
                className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm sm:text-base text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            {search.trim() && (
              <div className="mt-4 text-left">
                {searchResults.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {searchResults.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                    No tools matched "{search}". Try searching for PDF, JPG, PNG, QR, or Word.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#pdf-tools" className="rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-slate-200 hover:text-brand-600 dark:bg-slate-900 dark:ring-slate-800">
              8 PDF Tools
            </a>
            <a href="#image-tools" className="rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-slate-200 hover:text-brand-600 dark:bg-slate-900 dark:ring-slate-800">
              8 Image Tools
            </a>
            <a href="#other-utilities" className="rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-slate-200 hover:text-brand-600 dark:bg-slate-900 dark:ring-slate-800">
              8 Everyday Utilities
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {/* Popular Tools */}
        <section aria-labelledby="popular-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 id="popular-heading" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Popular Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Most-used utilities for daily document, photo, and quick text workflows.
              </p>
            </div>
            <Link to="/tools" className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
              View all 24 →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {POPULAR_TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Tool Categories */}
        {CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={categoryAnchorMap[category.id]}
            aria-labelledby={`cat-${category.id}`}
            className="scroll-mt-20"
          >
            <div className="mb-6">
              <h2 id={`cat-${category.id}`} className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {category.name}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {category.description}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {category.tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        ))}

        {/* Optional AdSense slot far from any upload/download interaction */}
        <AdSlot format="horizontal" />

        {/* Why Choose Convertly Tool */}
        <section aria-labelledby="why-heading" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="max-w-2xl">
            <h2 id="why-heading" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Why Choose Convertly Tool?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Built for speed, simplicity, and genuine privacy—without paywalls, signups, or bloated software.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                title: 'Files Stay on Your Device',
                desc: 'Conversions and compressions run locally inside your browser—ideal for personal IDs, resumes, and invoices.',
              },
              {
                icon: Zap,
                title: 'Fast & Lightweight',
                desc: 'Zero server upload queues. Pages load rapidly on mobile networks and handle batch files smoothly.',
              },
              {
                icon: Sparkles,
                title: '100% Free, No Watermarks',
                desc: 'Every PDF and image tool outputs clean files ready for portals, clients, and printing.',
              },
              {
                icon: Globe2,
                title: 'India & Global Ready',
                desc: 'Includes A4 & US Letter PDF sizing, UPI QR codes, GST-friendly percentage math, and Unicode text tools.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Use */}
        <section aria-labelledby="how-heading" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 id="how-heading" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            How to Use Convertly Tool
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Pick a Utility',
                desc: 'Search or select the exact PDF, image, QR, text, or calculator tool you need.',
              },
              {
                step: '2',
                title: 'Add Files or Input',
                desc: 'Drop your JPG, PNG, WebP, or PDF files—or type text/numbers directly into the workspace.',
              },
              {
                step: '3',
                title: 'Process & Download',
                desc: 'Adjust quality or layout options, click convert, and save your result or ZIP archive immediately.',
              },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-base font-bold text-white">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section aria-labelledby="faq-heading" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-1 text-left text-base font-semibold text-slate-900 dark:text-white"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related / Quick Explore */}
        <section aria-labelledby="explore-heading" className="rounded-3xl border border-brand-200 bg-gradient-to-r from-brand-50 to-sky-50 p-6 sm:p-8 dark:border-brand-900/50 dark:from-brand-950/40 dark:to-sky-950/30">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 id="explore-heading" className="text-xl font-bold text-slate-900 dark:text-white">
                Explore Related Tools &amp; Quick Shortcuts
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Jump straight into popular conversions or browse the complete directory.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            >
              <UploadCloud className="h-4 w-4" aria-hidden="true" />
              <span>Browse All 24 Tools</span>
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: 'JPG to PDF', to: '/jpg-to-pdf' },
              { label: 'Compress PDF', to: '/compress-pdf' },
              { label: 'Merge PDF', to: '/merge-pdf' },
              { label: 'PDF to JPG', to: '/pdf-to-jpg' },
              { label: 'Image Compressor', to: '/image-compressor' },
              { label: 'Resize Image', to: '/resize-image' },
              { label: 'PNG to JPG', to: '/png-to-jpg' },
              { label: 'WebP to JPG', to: '/webp-to-jpg' },
              { label: 'QR Code Generator', to: '/qr-code-generator' },
              { label: 'Word Counter', to: '/word-counter' },
              { label: 'Password Generator', to: '/password-generator' },
              { label: 'Percentage Calculator', to: '/percentage-calculator' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
