import { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

const PLATFORM_LIMITS = [
  { name: 'Google Meta Title', limit: 60 },
  { name: 'Instagram Bio', limit: 150 },
  { name: 'Google Meta Description', limit: 160 },
  { name: 'Standard SMS', limit: 160 },
  { name: 'X / Twitter Post', limit: 280 },
  { name: 'LinkedIn Post', limit: 3000 },
];

export function CharacterCounterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const total = text.length;
    const withoutSpaces = text.replace(/\s/g, '').length;
    const letters = (text.match(/\p{L}/gu) || []).length;
    const digits = (text.match(/\p{N}/gu) || []).length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const utf8Bytes = new TextEncoder().encode(text).length;

    return { total, withoutSpaces, letters, digits, words, utf8Bytes };
  }, [text]);

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Characters', value: metrics.total },
          { label: 'Without Spaces', value: metrics.withoutSpaces },
          { label: 'Letters', value: metrics.letters },
          { label: 'Digits', value: metrics.digits },
          { label: 'Words', value: metrics.words },
          { label: 'UTF-8 Bytes', value: metrics.utf8Bytes },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center dark:border-slate-800 dark:bg-slate-900/60"
          >
            <div className="text-xl font-bold text-brand-600 dark:text-brand-400">
              {card.value.toLocaleString()}
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">{card.label}</div>
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="char-counter-input" className="sr-only">
          Text for character count
        </label>
        <textarea
          id="char-counter-input"
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste a headline, meta description, tweet, or bio here…"
          className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          disabled={!text}
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Text'}</span>
        </button>
        <button
          type="button"
          disabled={!text}
          onClick={() => setText('')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-40 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear</span>
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORM_LIMITS.map((p) => {
          const pct = Math.min(100, Math.round((metrics.total / p.limit) * 100));
          const over = metrics.total > p.limit;
          return (
            <div
              key={p.name}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">{p.name}</span>
                <span className={over ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500'}>
                  {metrics.total} / {p.limit}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  style={{ width: `${pct}%` }}
                  className={`h-full transition-all ${over ? 'bg-rose-500' : 'bg-brand-600'}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
