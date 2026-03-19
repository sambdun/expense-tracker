'use client';

import { useState } from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import { Expense } from '@/lib/types';
import SummaryCards from '@/components/SummaryCards';
import CategoryChart from '@/components/CategoryChart';
import MonthlyChart from '@/components/MonthlyChart';
import RecentExpenses from '@/components/RecentExpenses';
import ExpenseForm from '@/components/ExpenseForm';

export default function DashboardPage() {
  const { expenses, isLoaded, addExpense, loadSampleData, clearAll } = useExpenses();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">Your financial overview at a glance</p>
        </div>
        <div className="flex items-center gap-2">
          {expenses.length === 0 && isLoaded && (
            <button
              onClick={loadSampleData}
              className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Load sample data
            </button>
          )}
          {expenses.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all expenses? This cannot be undone.')) clearAll();
              }}
              className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              Clear all
            </button>
          )}
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Expense
          </button>
        </div>
      </div>

      {/* Loading skeleton */}
      {!isLoaded ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-5 h-28 animate-pulse">
              <div className="h-3 bg-slate-100 rounded w-2/3 mb-3" />
              <div className="h-7 bg-slate-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <SummaryCards expenses={expenses} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryChart expenses={expenses} />
            <MonthlyChart expenses={expenses} />
          </div>

          <RecentExpenses expenses={expenses} />
        </>
      )}

      {showForm && (
        <ExpenseForm
          onSubmit={(data) => addExpense(data)}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
