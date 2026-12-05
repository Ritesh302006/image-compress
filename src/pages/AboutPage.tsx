import { Globe2, Lock, Sparkles, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { siteConfig } from '../config/site';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us – Convertly Tool"
        description="Learn about Convertly Tool, our mission to provide fast, privacy-first, free online PDF, image, and productivity utilities for users in India and worldwide."
        canonicalPath="/about"
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            About Convertly Tool
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {siteConfig.tagline} Convertly Tool was created to make everyday digital tasks—converting
            documents, shrinking heavy photos, generating QR codes, and checking text or numbers—fast,
            accessible, and free for everyone.
          </p>
        </header>

        <section className="grid gap-5 sm:grid-cols-2">
          {[
            {
              icon: Lock,
              title: 'Browser-First Privacy',
              body: 'Whenever practical, file processing runs inside your own web browser using open-source JavaScript libraries and Web APIs. Your PDFs, ID scans, and photos do not have to be uploaded to remote conversion queues.',
            },
            {
              icon: Sparkles,
              title: 'Free Without Tricks',
              body: 'We do not add watermarks, lock basic exports behind subscriptions, or force users to create an account before downloading a converted file.',
            },
            {
              icon: Globe2,
              title: 'Built for India & Worldwide',
              body: 'From A4 paper sizes and passport/portal image resizing to UPI payment QR codes and GST-friendly percentage math, Convertly Tool is designed for everyday workflows across India and the global web.',
            },
            {
              icon: Wrench,
              title: 'Open Web Standards',
              body: 'Powered by proven open-source projects including React, PDF.js, pdf-lib, jsPDF, qrcode, HTML5 Canvas, and the Web Crypto API.',
            },
          ].map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  <IconComp className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.body}
                </p>
              </div>
            );
          })}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Our Commitment</h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Many utility websites clutter simple tasks with misleading download buttons, slow server
            uploads, or intrusive popups. Convertly Tool focuses on clean design, honest explanations of
            how files are handled, and reliable results on both mobile phones and desktop computers.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/tools"
              className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Explore All 24 Tools
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              Contact Our Team
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
