import { useState } from 'react';
import { Check, Copy, Download, Trash2 } from 'lucide-react';
import { downloadBlob } from '../../utils/fileHelpers';

const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);

function toSentenceCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase());
}

function toTitleCase(input: string): string {
  const words = input.toLowerCase().split(/(\s+)/);
  let wordIndex = 0;
  const totalWords = words.filter((w) => w.trim().length > 0).length;

  return words
    .map((part) => {
      if (!part.trim()) return part;
      const isEdge = wordIndex === 0 || wordIndex === totalWords - 1;
      wordIndex++;
      if (!isEdge && SMALL_WORDS.has(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('');
}

function toWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function CaseConverterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const transform = (fn: (s: string) => string) => {
    setText((prev) => fn(prev));
  };

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const buttons: { label: string; fn: (s: string) => string }[] = [
    { label: 'UPPERCASE', fn: (s) => s.toUpperCase() },
    { label: 'lowercase', fn: (s) => s.toLowerCase() },
    { label: 'Sentence case', fn: toSentenceCase },
    { label: 'Title Case', fn: toTitleCase },
    {
      label: 'Capitalized Words',
      fn: (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
    },
    {
      label: 'camelCase',
      fn: (s) =>
        toWords(s)
          .map((w, i) =>
            i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
          )
          .join(''),
    },
    {
      label: 'PascalCase',
      fn: (s) =>
        toWords(s)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(''),
    },
    {
      label: 'snake_case',
      fn: (s) =>
        toWords(s)
          .map((w) => w.toLowerCase())
          .join('_'),
    },
    {
      label: 'kebab-case',
      fn: (s) =>
        toWords(s)
          .map((w) => w.toLowerCase())
          .join('-'),
    },
    {
      label: 'aLtErNaTiNg',
      fn: (s) =>
        [...s]
          .map((ch, i) => (i % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
          .join(''),
    },
    {
      label: 'iNVERSE cASE',
      fn: (s) =>
        [...s]
          .map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
          .join(''),
    },
    {
      label: 'Clean Extra Spaces',
      fn: (s) => s.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(),
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="case-input" className="sr-only">
          Input text for case conversion
        </label>
        <textarea
          id="case-input"
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here, then click a case style below…"
          className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            type="button"
            disabled={!text}
            onClick={() => transform(btn.fn)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-brand-400 hover:bg-brand-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-brand-950/50"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          disabled={!text}
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-40"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied!' : 'Copy Result'}</span>
        </button>
        <button
          type="button"
          disabled={!text}
          onClick={() =>
            downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), 'converted-text.txt')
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
