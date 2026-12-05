import { SEO } from '../components/SEO';
import { siteConfig } from '../config/site';

export function DisclaimerPage() {
  return (
    <>
      <SEO
        title="Disclaimer – Convertly Tool"
        description="Important accuracy, financial calculation, and browser-processing disclaimers for Convertly Tool."
        canonicalPath="/disclaimer"
      />

      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Disclaimer
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-sm sm:text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            General Information &amp; Tool Accuracy
          </h2>
          <p>
            The utilities on {siteConfig.name} (including PDF tools, image converters, QR code
            generator, password generator, word/character counters, percentage calculator, and age
            calculator) are intended for everyday convenience and productivity. While we test our
            tools carefully, results depend on browser capabilities and source file integrity.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            Verify Official &amp; Financial Submissions
          </h2>
          <p>
            Before submitting compressed PDFs, resized photographs, or calculated figures to
            government portals, banks, tax authorities, universities, or employers, please inspect the
            downloaded output and verify all numbers independently. {siteConfig.name} does not
            provide legal, tax, financial, or official compliance advice.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            External Links &amp; Third-Party Services
          </h2>
          <p>
            Pages on this website may link to external resources for informational purposes. We do
            not control or endorse the content or privacy practices of third-party websites.
          </p>
        </section>
      </article>
    </>
  );
}
