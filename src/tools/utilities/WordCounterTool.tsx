import { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

export function WordCounterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const charCount = text.length;
    const charNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;
    const lines = text ? text.split(/\r?\n/).length : 0;
    const readingSec = Math.ceil((wordCount / 200) * 60);
    const speakingSec = Math.ceil((wordCount / 130) * 60);

    const freq = new Map<string, number>();
    for (const w of words) {
      const clean = w.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
      if (clean.length >= 2) {
        freq.set(clean, (freq.get(clean) || 0) + 1);
      }
    }
    const topWords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    const formatDuration = (secs: number) => {
      if (secs === 0) return '0 sec';
      if (secs < 60) return `${secs} sec`;
      const mins = Math.floor(secs / 60);
      const rem = secs % 60;
      return rem > 0 ? `${mins} min ${rem} sec` : `${mins} min`;
    };

    return {
      wordCount,
      charCount,
      charNoSpaces,
      sentences,
      paragraphs,
      lines,
      readingTime: formatDuration(readingSec),
      speakingTime: formatDuration(speakingSec),
      topWords,
    };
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
          { label: 'Words', value: stats.wordCount },
          { label: 'Characters', value: stats.charCount },
          { label: 'No Spaces', value: stats.charNoSpaces },
          { label: 'Sentences', value: stats.sentences },
          { label: 'Paragraphs', value: stats.paragraphs },
          { label: 'Lines', value: stats.lines },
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
        <label htmlFor="word-counter-input" className="sr-only">
          Text to count words
        </label>
        <textarea
          id="word-counter-input"
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your essay, article, or notes here…"
          className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
          <span>Reading time: <strong className="text-slate-900 dark:text-white">{stats.readingTime}</strong></span>
          <span>Speaking time: <strong className="text-slate-900 dark:text-white">{stats.speakingTime}</strong></span>
        </div>

        <div className="flex gap-2">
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
      </div>

      {stats.topWords.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Top Frequent Words
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {stats.topWords.map(([word, freq]) => (
              <span
                key={word}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {word} <strong className="ml-1 text-brand-600 dark:text-brand-400">×{freq}</strong>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
