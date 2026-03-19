import { Expense } from '@/lib/types';
import { formatCurrency, getMonthStartString, getTodayString } from '@/lib/utils';

interface Props {
  expenses: Expense[];
}

export default function SummaryCards({ expenses }: Props) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const monthStart = getMonthStartString();
  const today = getTodayString();
  const monthExpenses = expenses.filter((e) => e.date >= monthStart && e.date <= today);
  const monthTotal = monthExpenses.reduce((s, e) => s + e.amount, 0);

  const avg = expenses.length > 0 ? total / expenses.length : 0;

  // Top category by total
  const catTotals: Record<string, number> = {};
  expenses.forEach((e) => (catTotals[e.category] = (catTotals[e.category] || 0) + e.amount));
  const topCategory =
    Object.entries(catTotals).sort(([, a], [, b]) => b - a)[0]?.[0] ?? '—';

  const cards = [
    {
      label: 'Total Spending',
      value: formatCurrency(total),
      sub: `${expenses.length} transaction${expenses.length !== 1 ? 's' : ''}`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
    {
      label: 'This Month',
      value: formatCurrency(monthTotal),
      sub: `${monthExpenses.length} transaction${monthExpenses.length !== 1 ? 's' : ''}`,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Avg per Transaction',
      value: formatCurrency(avg),
      sub: 'all time',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: 'text-violet-600',
      bg: 'bg-violet-50',
    },
    {
      label: 'Top Category',
      value: topCategory,
      sub: topCategory !== '—' ? formatCurrency(catTotals[topCategory] || 0) : 'no data',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500">{card.label}</span>
            <div className={`w-9 h-9 rounded-lg ${card.bg} ${card.color} flex items-center justify-center`}>
              {card.icon}
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-0.5">{card.value}</div>
          <div className="text-xs text-slate-400">{card.sub}</div>
        </div>
      ))}
    </div>
  );
}
