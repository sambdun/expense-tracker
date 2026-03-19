'use client';

import { useState, useEffect } from 'react';
import { Expense, CATEGORIES, Category } from '@/lib/types';
import { getTodayString } from '@/lib/utils';

interface Props {
  onSubmit: (data: Omit<Expense, 'id' | 'createdAt'>) => void;
  onClose: () => void;
  initial?: Expense | null;
}

interface FormState {
  date: string;
  amount: string;
  category: Category;
  description: string;
}

interface Errors {
  date?: string;
  amount?: string;
  description?: string;
}

export default function ExpenseForm({ onSubmit, onClose, initial }: Props) {
  const [form, setForm] = useState<FormState>({
    date: getTodayString(),
    amount: '',
    category: 'Food',
    description: '',
  });
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (initial) {
      setForm({
        date: initial.date,
        amount: String(initial.amount),
        category: initial.category,
        description: initial.description,
      });
    }
  }, [initial]);

  function validate(): boolean {
    const errs: Errors = {};
    if (!form.date) errs.date = 'Date is required';
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) errs.amount = 'Enter a valid positive amount';
    if (amt > 1_000_000) errs.amount = 'Amount seems too large';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (form.description.trim().length > 200) errs.description = 'Max 200 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      date: form.date,
      amount: Math.round(parseFloat(form.amount) * 100) / 100,
      category: form.category,
      description: form.description.trim(),
    });
    onClose();
  }

  function set(key: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof Errors]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">
            {initial ? 'Edit Expense' : 'Add Expense'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
                className={`w-full pl-7 pr-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                  errors.amount
                    ? 'border-red-300 bg-red-50 focus:border-red-400'
                    : 'border-slate-200 focus:border-indigo-400 bg-slate-50 focus:bg-white'
                }`}
              />
            </div>
            {errors.amount && <p className="mt-1 text-xs text-red-500">{errors.amount}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
            <input
              type="date"
              value={form.date}
              max={getTodayString()}
              onChange={(e) => set('date', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                errors.date
                  ? 'border-red-300 bg-red-50 focus:border-red-400'
                  : 'border-slate-200 focus:border-indigo-400 bg-slate-50 focus:bg-white'
              }`}
            />
            {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 text-sm outline-none transition-colors"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
            <textarea
              rows={2}
              placeholder="What was this expense for?"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors resize-none ${
                errors.description
                  ? 'border-red-300 bg-red-50 focus:border-red-400'
                  : 'border-slate-200 focus:border-indigo-400 bg-slate-50 focus:bg-white'
              }`}
            />
            <div className="flex justify-between mt-1">
              {errors.description ? (
                <p className="text-xs text-red-500">{errors.description}</p>
              ) : (
                <span />
              )}
              <span className="text-xs text-slate-400">{form.description.length}/200</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
            >
              {initial ? 'Save Changes' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
