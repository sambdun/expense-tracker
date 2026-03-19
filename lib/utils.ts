import { Expense, Category, ExpenseFilters } from './types';

export const CATEGORY_COLORS: Record<
  Category,
  { bg: string; text: string; dot: string; hex: string }
> = {
  Food: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500', hex: '#10b981' },
  Transportation: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', hex: '#3b82f6' },
  Entertainment: { bg: 'bg-violet-100', text: 'text-violet-700', dot: 'bg-violet-500', hex: '#8b5cf6' },
  Shopping: { bg: 'bg-pink-100', text: 'text-pink-700', dot: 'bg-pink-500', hex: '#ec4899' },
  Bills: { bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500', hex: '#f97316' },
  Other: { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400', hex: '#94a3b8' },
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  const [y, m, d] = dateString.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getTodayString(): string {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

export function getMonthStartString(): string {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-01`;
}

export function filterExpenses(expenses: Expense[], filters: ExpenseFilters): Expense[] {
  return expenses.filter((e) => {
    if (filters.startDate && e.date < filters.startDate) return false;
    if (filters.endDate && e.date > filters.endDate) return false;
    if (filters.category !== 'All' && e.category !== filters.category) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !e.description.toLowerCase().includes(q) &&
        !e.category.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}

export function getCategoryTotals(expenses: Expense[]): Record<Category, number> {
  const totals: Record<Category, number> = {
    Food: 0,
    Transportation: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Other: 0,
  };
  expenses.forEach((e) => (totals[e.category] += e.amount));
  return totals;
}

export function getMonthlyTotals(
  expenses: Expense[]
): { label: string; month: string; total: number }[] {
  const map: Record<string, number> = {};
  expenses.forEach((e) => {
    const key = e.date.substring(0, 7);
    map[key] = (map[key] || 0) + e.amount;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, total]) => ({
      month,
      label: new Date(month + '-15').toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      total,
    }));
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ['Date', 'Description', 'Category', 'Amount'];
  const rows = expenses.map((e) => [
    e.date,
    `"${e.description.replace(/"/g, '""')}"`,
    e.category,
    e.amount.toFixed(2),
  ]);
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `expenses-${getTodayString()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function generateSampleData(): Omit<Expense, 'id' | 'createdAt'>[] {
  const today = new Date();
  const samples = [
    { daysAgo: 0, amount: 12.5, category: 'Food' as Category, description: 'Lunch at deli' },
    { daysAgo: 1, amount: 45.0, category: 'Transportation' as Category, description: 'Gas fill-up' },
    { daysAgo: 1, amount: 8.99, category: 'Entertainment' as Category, description: 'Netflix subscription' },
    { daysAgo: 2, amount: 89.5, category: 'Shopping' as Category, description: 'Amazon order' },
    { daysAgo: 3, amount: 24.75, category: 'Food' as Category, description: 'Grocery store' },
    { daysAgo: 4, amount: 150.0, category: 'Bills' as Category, description: 'Electric bill' },
    { daysAgo: 5, amount: 18.0, category: 'Food' as Category, description: 'Coffee shop' },
    { daysAgo: 6, amount: 35.0, category: 'Transportation' as Category, description: 'Uber rides' },
    { daysAgo: 7, amount: 60.0, category: 'Entertainment' as Category, description: 'Concert tickets' },
    { daysAgo: 10, amount: 200.0, category: 'Bills' as Category, description: 'Internet + phone' },
    { daysAgo: 12, amount: 55.3, category: 'Shopping' as Category, description: 'Target run' },
    { daysAgo: 14, amount: 32.0, category: 'Food' as Category, description: 'Dinner out' },
    { daysAgo: 20, amount: 400.0, category: 'Bills' as Category, description: 'Rent contribution' },
    { daysAgo: 22, amount: 15.0, category: 'Other' as Category, description: 'ATM fee + misc' },
    { daysAgo: 25, amount: 78.0, category: 'Shopping' as Category, description: 'Clothing' },
    { daysAgo: 32, amount: 12.0, category: 'Food' as Category, description: 'Fast food' },
    { daysAgo: 35, amount: 50.0, category: 'Transportation' as Category, description: 'Monthly transit pass' },
    { daysAgo: 40, amount: 120.0, category: 'Bills' as Category, description: 'Gym membership x2' },
    { daysAgo: 45, amount: 250.0, category: 'Shopping' as Category, description: 'New headphones' },
    { daysAgo: 50, amount: 28.5, category: 'Food' as Category, description: 'Meal prep groceries' },
  ];

  return samples.map(({ daysAgo, amount, category, description }) => {
    const d = new Date(today);
    d.setDate(d.getDate() - daysAgo);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { date, amount, category, description };
  });
}
