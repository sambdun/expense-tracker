'use client';

import { useState } from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import { Expense } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import ExpenseFiltersBar from '@/components/ExpenseFilters';
import ExpenseList from '@/components/ExpenseList';
import ExpenseForm from '@/components/ExpenseForm';

export default function ExpensesPage() {
  const {
    filteredExpenses,
    filters,
    setFilters,
    isLoaded,
    addExpense,
    editExpense,
    removeExpense,
    loadSampleData,
    expenses,
  } = useExpenses();

  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Expense | null>(null);

  function handleEdit(expense: Expense) {
    setEditTarget(expense);
    setShowForm(true);
  }

  function handleFormClose() {
    setShowForm(false);
    setEditTarget(null);
  }

  function handleSubmit(data: Omit<Expense, 'id' | 'createdAt'>) {
    if (editTarget) {
      editExpense(editTarget.id, data);
    } else {
      addExpense(data);
    }
  }

  const total = filteredExpenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Expenses</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {isLoaded
              ? `${filteredExpenses.length} expense${filteredExpenses.length !== 1 ? 's' : ''} · ${formatCurrency(total)}`
              : 'Loading…'}
          </p>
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

      {/* Filters */}
      <ExpenseFiltersBar
        filters={filters}
        onChange={setFilters}
        expenses={filteredExpenses}
        total={filteredExpenses.length}
      />

      {/* List */}
      {!isLoaded ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-4 border-b border-slate-100 animate-pulse">
              <div className="h-3 bg-slate-100 rounded w-24" />
              <div className="h-3 bg-slate-100 rounded flex-1" />
              <div className="h-5 bg-slate-100 rounded w-20" />
              <div className="h-3 bg-slate-100 rounded w-16" />
            </div>
          ))}
        </div>
      ) : (
        <ExpenseList
          expenses={filteredExpenses}
          onEdit={handleEdit}
          onDelete={removeExpense}
        />
      )}

      {showForm && (
        <ExpenseForm
          onSubmit={handleSubmit}
          onClose={handleFormClose}
          initial={editTarget}
        />
      )}
    </div>
  );
}
