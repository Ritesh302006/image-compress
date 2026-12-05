import { useMemo, useState } from 'react';

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIsoDate(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function AgeCalculatorTool() {
  const [dob, setDob] = useState('2000-01-15');
  const [target, setTarget] = useState(todayIso);

  const result = useMemo(() => {
    const birth = parseIsoDate(dob);
    const ref = parseIsoDate(target);
    if (!birth || !ref) return { error: 'Please select valid dates.' };
    if (birth > ref) return { error: 'Date of birth cannot be after the target date.' };

    let years = ref.getFullYear() - birth.getFullYear();
    let months = ref.getMonth() - birth.getMonth();
    let days = ref.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const msPerDay = 86_400_000;
    const utcBirth = Date.UTC(birth.getFullYear(), birth.getMonth(), birth.getDate());
    const utcRef = Date.UTC(ref.getFullYear(), ref.getMonth(), ref.getDate());
    const totalDays = Math.round((utcRef - utcBirth) / msPerDay);
    const totalWeeks = Math.floor(totalDays / 7);
    const remWeekDays = totalDays % 7;
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    // Next birthday relative to ref date
    let nextBday = new Date(ref.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday <= ref) {
      nextBday = new Date(ref.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const utcNext = Date.UTC(nextBday.getFullYear(), nextBday.getMonth(), nextBday.getDate());
    const daysUntilNext = Math.round((utcNext - utcRef) / msPerDay);

    return {
      error: null,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remWeekDays,
      totalDays,
      totalHours,
      totalMinutes,
      birthWeekday: WEEKDAYS[birth.getDay()],
      daysUntilNext,
      nextBdayWeekday: WEEKDAYS[nextBday.getDay()],
    };
  }, [dob, target]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/50">
        <div>
          <label htmlFor="age-dob" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Date of Birth
          </label>
          <input
            id="age-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <div>
          <label htmlFor="age-target" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Age at the Date of
          </label>
          <input
            id="age-target"
            type="date"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
      </div>

      {result.error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {result.error}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-5 text-center dark:border-brand-900/60 dark:bg-brand-950/30">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Exact Age
            </p>
            <p className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              {result.years} Years, {result.months} Months, {result.days} Days
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Born on a <strong>{result.birthWeekday}</strong> • Next birthday in{' '}
              <strong>{result.daysUntilNext} days</strong> ({result.nextBdayWeekday})
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Total Months', value: result.totalMonths!.toLocaleString() },
              {
                label: 'Total Weeks',
                value: `${result.totalWeeks!.toLocaleString()}w ${result.remWeekDays}d`,
              },
              { label: 'Total Days', value: result.totalDays!.toLocaleString() },
              { label: 'Total Hours', value: result.totalHours!.toLocaleString() },
              { label: 'Total Minutes', value: result.totalMinutes!.toLocaleString() },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-center dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-lg font-bold text-slate-900 dark:text-white">{item.value}</div>
                <div className="text-xs text-slate-500">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
