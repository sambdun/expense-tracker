'use client';

import Link from 'next/link';
import { Expense } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import CategoryBadge from './CategoryBadge';

interface Props {
  expenses: Expense[];
}

export default function RecentExpenses({ expenses }: Props) {
  const recent = [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 8);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <h3 className="font-semibold text-slate-900">Recent Expenses</h3>
        <Link
          href="/expenses"
          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          View all →
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="text-slate-400 text-sm text-center py-10">No expenses yet</p>
      ) : (
        <div className="divide-y divide-slate-50">
          {recent.map((expense) => (
            <div key={expense.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">{expense.description}</p>
                <p className="text-xs text-slate-400 mt-0.5">{formatDate(expense.date)}</p>
              </div>
              <CategoryBadge category={expense.category} size="sm" />
              <span className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                {formatCurrency(expense.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
