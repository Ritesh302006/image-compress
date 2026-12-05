import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ToolMeta } from '../types/tool';
import { ToolIcon } from './Icon';

export function ToolCard({ tool }: { tool: ToolMeta }) {
  return (
    <Link
      to={`/${tool.slug}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-brand-600/60"
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${tool.accentColor}`}
          >
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {tool.categoryLabel}
          </span>
        </div>

        <h3 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 flex items-center text-xs font-semibold text-brand-600 dark:text-brand-400">
        <span>Open tool</span>
        <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
