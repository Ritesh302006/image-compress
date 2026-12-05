import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, ShieldCheck } from 'lucide-react';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/';
const AMBIGUOUS = /[0O1lI]/g;

function secureRandomIndex(max: number): number {
  const limit = Math.floor(0xffffffff / max) * max;
  const buf = new Uint32Array(1);
  while (true) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
}

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [count, setCount] = useState(1);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const charsetInfo = useMemo(() => {
    const sets: string[] = [];
    if (useUpper) sets.push(excludeAmbiguous ? UPPER.replace(AMBIGUOUS, '') : UPPER);
    if (useLower) sets.push(excludeAmbiguous ? LOWER.replace(AMBIGUOUS, '') : LOWER);
    if (useNumbers) sets.push(excludeAmbiguous ? NUMBERS.replace(AMBIGUOUS, '') : NUMBERS);
    if (useSymbols) sets.push(SYMBOLS);
    const pool = sets.join('');
    return { sets, pool };
  }, [useUpper, useLower, useNumbers, useSymbols, excludeAmbiguous]);

  const generate = useCallback(() => {
    const { sets, pool } = charsetInfo;
    if (!pool) {
      setPasswords([]);
      return;
    }

    const list: string[] = [];
    for (let n = 0; n < count; n++) {
      const chars: string[] = [];
      // Guarantee at least one character from each enabled set when length permits
      for (let i = 0; i < sets.length && chars.length < length; i++) {
        const set = sets[i];
        chars.push(set[secureRandomIndex(set.length)]);
      }
      while (chars.length < length) {
        chars.push(pool[secureRandomIndex(pool.length)]);
      }
      // Fisher-Yates shuffle using Web Crypto
      for (let i = chars.length - 1; i > 0; i--) {
        const j = secureRandomIndex(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      list.push(chars.join(''));
    }
    setPasswords(list);
    setCopiedIdx(null);
  }, [charsetInfo, count, length]);

  useEffect(() => {
    generate();
  }, [generate]);

  const entropyBits = charsetInfo.pool.length > 0 ? Math.round(length * Math.log2(charsetInfo.pool.length)) : 0;
  const strength =
    entropyBits >= 80
      ? { label: 'Very Strong', color: 'text-emerald-600 dark:text-emerald-400', bar: 'bg-emerald-500 w-full' }
      : entropyBits >= 60
      ? { label: 'Strong', color: 'text-sky-600 dark:text-sky-400', bar: 'bg-sky-500 w-3/4' }
      : entropyBits >= 40
      ? { label: 'Moderate', color: 'text-amber-600 dark:text-amber-400', bar: 'bg-amber-500 w-1/2' }
      : { label: 'Weak', color: 'text-rose-600 dark:text-rose-400', bar: 'bg-rose-500 w-1/4' };

  const copyPassword = async (pwd: string, idx: number) => {
    await navigator.clipboard.writeText(pwd);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {passwords.length === 0 ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            Select at least one character type below to generate a password.
          </div>
        ) : (
          passwords.map((pwd, idx) => (
            <div
              key={`${pwd}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 dark:border-slate-700 dark:bg-slate-900"
            >
              <code className="break-all font-mono text-base sm:text-lg font-semibold tracking-wide text-slate-900 dark:text-white">
                {pwd}
              </code>
              <button
                type="button"
                onClick={() => copyPassword(pwd, idx)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700"
              >
                {copiedIdx === idx ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          ))
        )}
      </div>

      {passwords.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Strength: <span className={strength.color}>{strength.label}</span>
            </span>
            <span className="text-slate-500">~{entropyBits} bits of entropy</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div className={`h-full transition-all duration-300 ${strength.bar}`} />
          </div>
        </div>
      )}

      <div className="grid gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/50">
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="pwd-len" className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Password Length
            </label>
            <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{length}</span>
          </div>
          <input
            id="pwd-len"
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="mt-3 w-full accent-brand-600"
          />
        </div>

        <div>
          <label htmlFor="pwd-count" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            How Many Passwords
          </label>
          <select
            id="pwd-count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            {[1, 3, 5, 10].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'password' : 'passwords'}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-3">
          {[
            { label: 'Uppercase (A–Z)', checked: useUpper, set: setUseUpper },
            { label: 'Lowercase (a–z)', checked: useLower, set: setUseLower },
            { label: 'Numbers (0–9)', checked: useNumbers, set: setUseNumbers },
            { label: 'Symbols (!@#$)', checked: useSymbols, set: setUseSymbols },
            { label: 'Avoid 0, O, 1, l, I', checked: excludeAmbiguous, set: setExcludeAmbiguous },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <input
                type="checkbox"
                checked={opt.checked}
                onChange={(e) => opt.set(e.target.checked)}
                className="h-4 w-4 rounded accent-brand-600"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={generate}
        className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
      >
        <RefreshCw className="h-4 w-4" />
        <span>Generate New Password{count > 1 ? 's' : ''}</span>
      </button>
    </div>
  );
}
