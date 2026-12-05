import { SEO } from '../components/SEO';
import { siteConfig } from '../config/site';

export function TermsPage() {
  return (
    <>
      <SEO
        title="Terms and Conditions – Convertly Tool"
        description="Read the Terms and Conditions governing use of Convertly Tool’s free online PDF, image, and utility tools."
        canonicalPath="/terms"
      />

      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-sm sm:text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using {siteConfig.name}, you agree to be bound by these Terms and
            Conditions. If you do not agree with any part of these terms, please discontinue using
            the website.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            2. Permitted Use
          </h2>
          <p>
            All utilities on {siteConfig.name} are provided free of charge for lawful personal,
            educational, and commercial workflows. You agree not to use automated scraping, denial-of-service
            requests, or attempt to disrupt site availability.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            3. Ownership of Your Content
          </h2>
          <p>
            You retain 100% ownership and copyright over all files, images, PDFs, and text you
            process using our tools. Because processing occurs locally in your browser, we do not
            claim any license or rights over your content.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            4. Service Availability &amp; Changes
          </h2>
          <p>
            We strive to keep all tools accurate and accessible, but we may update, modify, or
            discontinue any tool or feature at any time without prior notice.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            5. Limitation of Liability
          </h2>
          <p>
            {siteConfig.name} is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            basis. Always retain backup copies of important original files before converting or
            compressing them. To the maximum extent permitted by law, {siteConfig.name} shall not be
            liable for any indirect or consequential damages arising from use of the site.
          </p>
        </section>
      </article>
    </>
  );
}
