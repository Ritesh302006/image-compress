import { useMemo, useState } from 'react';
import { Check, Copy, Download, Trash2 } from 'lucide-react';
import { downloadBlob } from '../../utils/fileHelpers';

type ReverseMode = 'characters' | 'words' | 'each-word' | 'lines';

function splitGraphemes(str: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (locale?: string, opts?: { granularity: 'grapheme' }) => {
      segment: (input: string) => Iterable<{ segment: string }>;
    };
  };
  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const segmenter = new IntlWithSegmenter.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

export function TextReverserTool() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<ReverseMode>('characters');
  const [copied, setCopied] = useState(false);

  const reversed = useMemo(() => {
    if (!text) return '';
    switch (mode) {
      case 'characters':
        return splitGraphemes(text).reverse().join('');
      case 'words':
        return text
          .split(/\r?\n/)
          .map((line) => line.trim().split(/\s+/).reverse().join(' '))
          .join('\n');
      case 'each-word':
        return text.replace(/[^\s]+/g, (word) => splitGraphemes(word).reverse().join(''));
      case 'lines':
        return text.split(/\r?\n/).reverse().join('\n');
    }
  }, [text, mode]);

  const handleCopy = async () => {
    if (!reversed) return;
    await navigator.clipboard.writeText(reversed);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['characters', 'Reverse All Characters'],
            ['words', 'Reverse Word Order'],
            ['each-word', 'Reverse Letters Per Word'],
            ['lines', 'Reverse Line Order'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              mode === id
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="rev-input" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Original Text
          </label>
          <textarea
            id="rev-input"
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or multi-line list here…"
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="rev-output" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Reversed Output
          </label>
          <textarea
            id="rev-output"
            rows={7}
            readOnly
            value={reversed}
            placeholder="Reversed result appears here…"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-800 outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          disabled={!reversed}
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-40"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied!' : 'Copy Reversed'}</span>
        </button>
        <button
          type="button"
          disabled={!reversed}
          onClick={() =>
            downloadBlob(new Blob([reversed], { type: 'text/plain;charset=utf-8' }), 'reversed-text.txt')
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download .txt</span>
        </button>
        <button
          type="button"
          disabled={!text}
          onClick={() => setText('')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-40 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear</span>
        </button>
      </div>
    </div>
  );
}
