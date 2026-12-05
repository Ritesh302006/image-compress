import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Home, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { TOOL_BY_SLUG } from '../data/tools';
import { ToolMeta } from '../types/tool';
import { AdSlot } from './AdSense/AdSlot';
import { ToolIcon } from './Icon';
import { SEO } from './SEO';
import { ToolCard } from './ToolCard';

interface ToolPageShellProps {
  tool: ToolMeta;
  children: React.ReactNode;
}

export function ToolPageShell({ tool, children }: ToolPageShellProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const relatedTools = tool.relatedSlugs
    .map((slug) => TOOL_BY_SLUG[slug])
    .filter((t): t is ToolMeta => Boolean(t));

  const canonicalUrl = `${siteConfig.url}/${tool.slug}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${tool.name} – ${siteConfig.name}`,
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and modern HTML5 browser',
      description: tool.seoDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${siteConfig.url}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: tool.categoryLabel,
          item: `${siteConfig.url}/tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: tool.name,
          item: canonicalUrl,
        },
      ],
    },
    ...(tool.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: tool.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <SEO
        title={tool.seoTitle}
        description={tool.seoDescription}
        canonicalPath={`/${tool.slug}`}
        structuredData={structuredData}
      />

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link to="/tools" className="hover:text-brand-600 dark:hover:text-brand-400">
            {tool.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-slate-900 dark:text-slate-200">{tool.name}</span>
        </nav>

        <header className="mb-6">
          <div className="flex items-start gap-3.5">
            <div className={`mt-0.5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tool.accentColor}`}>
              <ToolIcon name={tool.iconName} className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {tool.h1}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {tool.description}
              </p>
            </div>
          </div>
        </header>

        {/* Functional tool workspace */}
        <section
          aria-label={`${tool.name} workspace`}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/70"
        >
          {children}

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-xs sm:text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <p>{tool.privacyNote}</p>
          </div>
        </section>

        {/* Ad slot is intentionally placed well below the interactive workspace & buttons */}
        <AdSlot format="horizontal" />

        {/* Original explanatory content, steps, features, supported formats */}
        <article className="mt-10 space-y-10">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              About {tool.name}
            </h2>
            <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {tool.explanatoryIntro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                How to Use {tool.name}
              </h2>
              <ol className="mt-4 space-y-3">
                {tool.howToSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Key Features &amp; Supported Formats
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {tool.supportedFormats.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-2.5">
                {tool.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {tool.faqs.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {tool.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-1.5 text-left text-sm sm:text-base font-semibold text-slate-900 dark:text-white"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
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
          )}

          {relatedTools.length > 0 && (
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Related Tools
                </h2>
                <Link
                  to="/tools"
                  className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  Browse all tools
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedTools.map((rel) => (
                  <ToolCard key={rel.id} tool={rel} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </>
  );
}
