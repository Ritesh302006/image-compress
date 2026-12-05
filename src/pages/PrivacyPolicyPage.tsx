import { SEO } from '../components/SEO';
import { siteConfig } from '../config/site';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy – Convertly Tool"
        description="Read how Convertly Tool handles local browser file processing, preferences, analytics, and Google AdSense advertising compliance."
        canonicalPath="/privacy-policy"
      />

      <article className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-sm sm:text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            1. Local File &amp; Input Processing
          </h2>
          <p>
            {siteConfig.name} is engineered so that utility tools—including PDF conversions, PDF
            merging/splitting/rotating/compression, image resizing/cropping/compression, QR code
            generation, password generation, text counters, and calculators—run directly inside your
            web browser on your own device.
          </p>
          <p>
            Files you select in these tools are read into your browser&apos;s temporary memory to
            produce your download and are <strong>not</strong> uploaded to, stored on, or shared with
            our servers. Closing or refreshing the browser tab clears temporary file data from memory.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            2. Information We Store Locally
          </h2>
          <p>
            We use your browser&apos;s <code>localStorage</code> solely to remember interface
            preferences such as light or dark color theme (<code>convertly-theme</code>). We do not
            require account registration or collect personal identification to use any tool.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            3. Analytics &amp; Server Logs
          </h2>
          <p>
            Our hosting provider may record standard HTTP request logs (such as IP address, browser
            type, referring page, and timestamp) to maintain security and reliability. If Google
            Analytics 4 is enabled by the site administrator, aggregated usage metrics (such as page
            views and device categories) are collected to improve performance and usability, without
            reading the contents of files you process locally.
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            4. Advertising &amp; Google AdSense
          </h2>
          <p>
            When Google AdSense is enabled on {siteConfig.name}, Google and its partners may use
            cookies or similar technologies to serve ads based on your visits to this website or
            other websites on the Internet. Users can manage or opt out of personalized advertising by
            visiting{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-600 underline dark:text-brand-400"
            >
              Google Ads Settings
            </a>{' '}
            or{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-600 underline dark:text-brand-400"
            >
              AboutAds
            </a>
            .
          </p>

          <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">
            5. Contact &amp; Privacy Requests
          </h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-medium text-brand-600 underline dark:text-brand-400"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>
      </article>
    </>
  );
}
