import { useState } from 'react';

function fmt(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return Number(n.toFixed(4)).toLocaleString();
}

export function PercentageCalculatorTool() {
  // 1. What is X% of Y?
  const [p1, setP1] = useState('18');
  const [v1, setV1] = useState('1500');

  // 2. X is what % of Y?
  const [x2, setX2] = useState('420');
  const [y2, setY2] = useState('500');

  // 3. Percentage change from X to Y
  const [from3, setFrom3] = useState('1000');
  const [to3, setTo3] = useState('1250');

  // 4. Add / Subtract X% (Discount / GST)
  const [base4, setBase4] = useState('2000');
  const [pct4, setPct4] = useState('18');
  const [op4, setOp4] = useState<'add' | 'sub'>('add');

  const r1 = (parseFloat(p1) / 100) * parseFloat(v1);
  const r2 = parseFloat(y2) !== 0 ? (parseFloat(x2) / parseFloat(y2)) * 100 : NaN;
  const diff3 = parseFloat(to3) - parseFloat(from3);
  const r3 = parseFloat(from3) !== 0 ? (diff3 / Math.abs(parseFloat(from3))) * 100 : NaN;
  const delta4 = (parseFloat(base4) * parseFloat(pct4)) / 100;
  const r4 = op4 === 'add' ? parseFloat(base4) + delta4 : parseFloat(base4) - delta4;

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* Mode 1 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">What is X% of Y?</h2>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span>What is</span>
          <input
            type="number"
            aria-label="Percentage X"
            value={p1}
            onChange={(e) => setP1(e.target.value)}
            className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <span>% of</span>
          <input
            type="number"
            aria-label="Value Y"
            value={v1}
            onChange={(e) => setV1(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <span>?</span>
        </div>
        <div className="mt-4 rounded-xl bg-white px-4 py-3 dark:bg-slate-800">
          <div className="text-xs text-slate-500">Result</div>
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">{fmt(r1)}</div>
        </div>
      </div>

      {/* Mode 2 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">X is what % of Y?</h2>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <input
            type="number"
            aria-label="Part value X"
            value={x2}
            onChange={(e) => setX2(e.target.value)}
            className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <span>is what % of</span>
          <input
            type="number"
            aria-label="Total value Y"
            value={y2}
            onChange={(e) => setY2(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <span>?</span>
        </div>
        <div className="mt-4 rounded-xl bg-white px-4 py-3 dark:bg-slate-800">
          <div className="text-xs text-slate-500">Percentage</div>
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">
            {Number.isFinite(r2) ? `${fmt(r2)}%` : '—'}
          </div>
        </div>
      </div>

      {/* Mode 3 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Percentage Change (Increase / Decrease)
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span>From</span>
          <input
            type="number"
            aria-label="Initial value"
            value={from3}
            onChange={(e) => setFrom3(e.target.value)}
            className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <span>to</span>
          <input
            type="number"
            aria-label="New value"
            value={to3}
            onChange={(e) => setTo3(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <div className="mt-4 rounded-xl bg-white px-4 py-3 dark:bg-slate-800">
          <div className="text-xs text-slate-500">
            {Number.isFinite(r3)
              ? r3 >= 0
                ? 'Percentage Increase'
                : 'Percentage Decrease'
              : 'Change'}
          </div>
          <div
            className={`text-2xl font-bold ${
              !Number.isFinite(r3)
                ? 'text-slate-400'
                : r3 >= 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {Number.isFinite(r3) ? `${r3 > 0 ? '+' : ''}${fmt(r3)}%` : '—'}
          </div>
        </div>
      </div>

      {/* Mode 4 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Add or Subtract % (GST / Tax / Discount)
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <input
            type="number"
            aria-label="Base amount"
            value={base4}
            onChange={(e) => setBase4(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <select
            aria-label="Add or subtract"
            value={op4}
            onChange={(e) => setOp4(e.target.value as 'add' | 'sub')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="add">+ Add</option>
            <option value="sub">− Subtract</option>
          </select>
          <input
            type="number"
            aria-label="Tax or discount percent"
            value={pct4}
            onChange={(e) => setPct4(e.target.value)}
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          />
          <span>%</span>
        </div>
        <div className="mt-4 flex items-baseline justify-between rounded-xl bg-white px-4 py-3 dark:bg-slate-800">
          <div>
            <div className="text-xs text-slate-500">Final Total</div>
            <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">{fmt(r4)}</div>
          </div>
          <div className="text-right text-xs text-slate-500">
            {op4 === 'add' ? 'Tax / Markup' : 'Discount'}: {fmt(delta4)}
          </div>
        </div>
      </div>
    </div>
  );
}
