import React, { useState } from 'react';
import { Menu, Moon, Search, ShieldCheck, Sun, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useTheme } from '../context/ThemeContext';
import { ALL_TOOLS, CATEGORIES } from '../data/tools';

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filteredTools = query.trim()
    ? ALL_TOOLS.filter((tool) => {
        const q = query.toLowerCase();
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.keywords.some((k) => k.toLowerCase().includes(q))
        );
      }).slice(0, 8)
    : [];

  const handleSelectTool = (slug: string) => {
    setQuery('');
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(`/${slug}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" width={32} height={32} />
            <span className="whitespace-nowrap text-base sm:text-xl">
              Convertly <span className="text-brand-600 dark:text-brand-400">Tool</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            <Link
              to="/#pdf-tools"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              PDF Tools
            </Link>
            <Link
              to="/#image-tools"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Image Tools
            </Link>
            <Link
              to="/#other-utilities"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Utilities
            </Link>
            <NavLink
              to="/tools"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`
              }
            >
              All Tools
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`
              }
            >
              About
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search tools"
              aria-expanded={searchOpen}
              className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Find a tool…</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="mx-auto max-w-2xl">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 24 tools (e.g., compress pdf, jpg to png, qr code, age)..."
                  aria-label="Search utility tools"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              {query.trim() && (
                <div className="mt-2 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  {filteredTools.length > 0 ? (
                    filteredTools.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => handleSelectTool(tool.slug)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">{tool.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {tool.description}
                          </div>
                        </div>
                        <span className="ml-3 shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {tool.categoryLabel}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-center text-sm text-slate-500">
                      No matching tools found for "{query}".
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex flex-col space-y-1">
              <Link
                to="/#pdf-tools"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                PDF Tools
              </Link>
              <Link
                to="/#image-tools"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Image Tools
              </Link>
              <Link
                to="/#other-utilities"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Other Utilities
              </Link>
              <Link
                to="/tools"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                All 24 Tools
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2.5 font-bold text-slate-900 dark:text-white">
                <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" width={32} height={32} />
                <span className="text-lg">
                  Convertly <span className="text-brand-600 dark:text-brand-400">Tool</span>
                </span>
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {siteConfig.tagline} Built for students, creators, developers, and teams in India and
                worldwide.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Files stay on your device via browser-side processing</span>
              </div>
            </div>

            {CATEGORIES.map((category) => (
              <div key={category.id}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  {category.name}
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {category.tools.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={`/${tool.slug}`}
                        className="text-slate-600 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-600 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
            <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <nav aria-label="Legal and company links" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/about" className="hover:text-brand-600 dark:hover:text-brand-400">
                About Us
              </Link>
              <Link to="/contact" className="hover:text-brand-600 dark:hover:text-brand-400">
                Contact Us
              </Link>
              <Link to="/privacy-policy" className="hover:text-brand-600 dark:hover:text-brand-400">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-brand-600 dark:hover:text-brand-400">
                Terms &amp; Conditions
              </Link>
              <Link to="/disclaimer" className="hover:text-brand-600 dark:hover:text-brand-400">
                Disclaimer
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
