'use client';

import { useState, useEffect, useCallback } from 'react';
import { Expense, ExpenseFilters, Category } from '@/lib/types';
import {
  getExpenses,
  addExpense as storageAdd,
  updateExpense as storageUpdate,
  deleteExpense as storageDelete,
  saveExpenses,
} from '@/lib/storage';
import { filterExpenses, generateSampleData } from '@/lib/utils';

const DEFAULT_FILTERS: ExpenseFilters = {
  startDate: '',
  endDate: '',
  category: 'All',
  search: '',
};

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setExpenses(getExpenses());
    setIsLoaded(true);
  }, []);

  const filteredExpenses = filterExpenses(expenses, filters);

  const addExpense = useCallback(
    (data: Omit<Expense, 'id' | 'createdAt'>) => {
      const newExpense = storageAdd(data);
      setExpenses((prev) => [newExpense, ...prev]);
      return newExpense;
    },
    []
  );

  const editExpense = useCallback(
    (id: string, data: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
      const updated = storageUpdate(id, data);
      if (updated) {
        setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)));
      }
    },
    []
  );

  const removeExpense = useCallback((id: string) => {
    storageDelete(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const loadSampleData = useCallback(() => {
    const samples = generateSampleData().map((data) => ({
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }));
    const all = [...samples, ...getExpenses()];
    saveExpenses(all);
    setExpenses(all);
  }, []);

  const clearAll = useCallback(() => {
    saveExpenses([]);
    setExpenses([]);
  }, []);

  return {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    isLoaded,
    addExpense,
    editExpense,
    removeExpense,
    loadSampleData,
    clearAll,
  };
}
