'use client';

import { Expense, CATEGORIES } from '@/lib/types';
import { getCategoryTotals, formatCurrency, CATEGORY_COLORS } from '@/lib/utils';

interface Props {
  expenses: Expense[];
}

export default function CategoryChart({ expenses }: Props) {
  const totals = getCategoryTotals(expenses);
  const max = Math.max(...Object.values(totals), 1);
  const grandTotal = Object.values(totals).reduce((s, v) => s + v, 0);

  const sorted = CATEGORIES.map((cat) => ({ cat, total: totals[cat] }))
    .filter((x) => x.total > 0)
    .sort((a, b) => b.total - a.total);

  if (sorted.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-semibold text-slate-900 mb-4">Spending by Category</h3>
        <p className="text-slate-400 text-sm text-center py-8">No expenses yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h3 className="font-semibold text-slate-900 mb-5">Spending by Category</h3>
      <div className="space-y-3">
        {sorted.map(({ cat, total }) => {
          const pct = Math.round((total / grandTotal) * 100);
          const barPct = Math.round((total / max) * 100);
          const colors = CATEGORY_COLORS[cat];
          return (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
                  <span className="text-sm font-medium text-slate-700">{cat}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">{pct}%</span>
                  <span className="text-sm font-semibold text-slate-900 w-20 text-right">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${barPct}%`, backgroundColor: colors.hex }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
