'use client';

import { Expense } from '@/lib/types';
import { getMonthlyTotals, formatCurrency } from '@/lib/utils';

interface Props {
  expenses: Expense[];
}

export default function MonthlyChart({ expenses }: Props) {
  const data = getMonthlyTotals(expenses);
  const max = Math.max(...data.map((d) => d.total), 1);

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-semibold text-slate-900 mb-4">Monthly Trend</h3>
        <p className="text-slate-400 text-sm text-center py-8">No expenses yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h3 className="font-semibold text-slate-900 mb-5">Monthly Trend</h3>
      <div className="flex items-end gap-2 h-36">
        {data.map(({ label, total, month }) => {
          const heightPct = Math.round((total / max) * 100);
          const isCurrentMonth = month === new Date().toISOString().substring(0, 7);
          return (
            <div key={month} className="flex-1 flex flex-col items-center gap-1 group">
              <div className="relative w-full flex items-end justify-center" style={{ height: '112px' }}>
                {/* Tooltip */}
                <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  {formatCurrency(total)}
                </div>
                <div
                  className={`w-full rounded-t-md transition-all duration-500 ${
                    isCurrentMonth ? 'bg-indigo-500' : 'bg-indigo-200 group-hover:bg-indigo-300'
                  }`}
                  style={{ height: `${Math.max(heightPct, 4)}%` }}
                />
              </div>
              <span className={`text-xs ${isCurrentMonth ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
