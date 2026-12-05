import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found (404) | Convertly Tool"
        description="The requested page could not be found on Convertly Tool."
        canonicalPath="/404"
        noindex
      />
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Sorry, we could not find that tool or page. Try browsing our full list of free utilities.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          <Link
            to="/tools"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            Browse All Tools
          </Link>
        </div>
      </div>
    </>
  );
}
