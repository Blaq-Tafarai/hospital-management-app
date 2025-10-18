'use client';

import React, { useState, useEffect } from 'react';
import { SummaryCards } from '../../../components/expenses/SummaryCards';
import { EarningsChart } from '../../../components/expenses/EarningsChart';
import { IncomeExpenseTabs } from '../../../components/expenses/IncomeExpenseTabs';
import { IncomeChart } from '../../../components/expenses/IncomeChart';
import { ExpensePieChart } from '../../../components/expenses/ExpensePieChart';
import { TransactionsTable } from '../../../components/expenses/TransactionsTable';
import { useThemeCustomizer, colorPalettes } from '../../../components/theme/ThemeProvider';
import { useTheme } from 'next-themes';
import { Select } from '@/components/ui/select';

const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const sampleSummaryData = {
  totalBalance: {
    amount: '$15,650',
    change: '3.56%',
    description: 'from last week',
  },
  totalIncome: {
    amount: '$45,650',
    change: '1.25%',
    description: 'from last week',
  },
  totalExpenses: {
    amount: '$30,000',
    change: '4.79%',
    description: 'from last week',
  },
};

const sampleEarningsData = [
  { month: 'Jan', income: 15000, expense: 10000 },
  { month: 'Feb', income: 18000, expense: 12000 },
  { month: 'Mar', income: 20000, expense: 15000 },
  { month: 'Apr', income: 22000, expense: 17000 },
  { month: 'May', income: 25000, expense: 18000 },
  { month: 'Jun', income: 27000, expense: 20000 },
  { month: 'Jul', income: 21500, expense: 15600 },
  { month: 'Aug', income: 23000, expense: 19000 },
  { month: 'Sep', income: 24000, expense: 21000 },
  { month: 'Oct', income: 26000, expense: 22000 },
  { month: 'Nov', income: 28000, expense: 23000 },
  { month: 'Dec', income: 30000, expense: 25000 },
];

const sampleExpenseCategories = [
  { category: 'Salaries and Wages', value: 15000, color: '#A7F3D0' },
  { category: 'Utilities', value: 5000, color: '#D9F99D' },
  { category: 'Maintenance and Repairs', value: 4000, color: '#FDE68A' },
  { category: 'Supplies', value: 3000, color: '#FCD34D' },
  { category: 'Marketing and Advertising', value: 2000, color: '#FBBF24' },
  { category: 'Miscellaneous', value: 1000, color: '#F59E0B' },
];

const sampleTransactions: {
  id: string;
  name: string;
  category: string;
  quantity: number;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
}[] = [
  {
    id: '1',
    name: 'Housekeeping Supplies',
    category: 'Supplies',
    quantity: 10,
    amount: 500,
    date: 'June 1, 2028',
    status: 'Pending',
  },
  {
    id: '2',
    name: 'Electricity Bill',
    category: 'Utilities',
    quantity: 1,
    amount: 1000,
    date: 'June 2, 2028',
    status: 'Cancelled',
  },
  {
    id: '3',
    name: 'Marketing Campaign',
    category: 'Marketing and Advertising',
    quantity: 1,
    amount: 2000,
    date: 'June 3, 2028',
    status: 'Completed',
  },
  {
    id: '4',
    name: 'Room Maintenance',
    category: 'Maintenance and Repairs',
    quantity: 3,
    amount: 1200,
    date: 'June 4, 2028',
    status: 'Completed',
  },
  {
    id: '5',
    name: 'Staff Salaries',
    category: 'Salaries and Wages',
    quantity: 20,
    amount: 15000,
    date: 'June 5, 2028',
    status: 'Completed',
  },
  {
    id: '6',
    name: 'Water Bill',
    category: 'Utilities',
    quantity: 1,
    amount: 500,
    date: 'June 6, 2028',
    status: 'Completed',
  },
  {
    id: '7',
    name: 'Event Supplies',
    category: 'Supplies',
    quantity: 5,
    amount: 750,
    date: 'June 7, 2028',
    status: 'Pending',
  },
  {
    id: '8',
    name: 'Plumbing Repair',
    category: 'Maintenance and Repairs',
    quantity: 1,
    amount: 800,
    date: 'June 8, 2028',
    status: 'Completed',
  },
  {
    id: '9',
    name: 'Internet Service',
    category: 'Utilities',
    quantity: 1,
    amount: 300,
    date: 'June 9, 2028',
    status: 'Cancelled',
  },
  {
    id: '10',
    name: 'Print Advertisements',
    category: 'Marketing and Advertising',
    quantity: 1,
    amount: 500,
    date: 'June 10, 2028',
    status: 'Pending',
  },
];

export default function ExpensesPage() {
  const [selectedYear, setSelectedYear] = useState('2028');
  const [activeTab, setActiveTab] = useState<'income' | 'expense'>('expense');
  const [mounted, setMounted] = useState(false);

  const { primaryColor } = useThemeCustomizer();
  const { resolvedTheme } = useTheme();
  const primaryHex = colorPalettes[primaryColor]?.[500] || '#22c55e';
  const secondaryShade = resolvedTheme === 'dark' ? 800 : 100;
  const secondaryHex = colorPalettes[primaryColor]?.[secondaryShade] || '#fde047';

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = Array.from(new Set(sampleTransactions.map(t => t.category)));
  const statuses = Array.from(new Set(sampleTransactions.map(t => t.status)));

  return (
    <div className="p-6 space-y-6">
      <div className='grid grid-cols-12 gap-6 mb-20'>
        <div className='col-span-12 md:col-span-8 '>
          <div>
            <SummaryCards
              totalBalance={sampleSummaryData.totalBalance}
              totalIncome={sampleSummaryData.totalIncome}
              totalExpenses={sampleSummaryData.totalExpenses}
            />
          </div>
          <div className='card'>
            <div className="flex-1 space-y-6">
              <div className=" items-center">
                <h2 className="text-lg font-semibold">Earnings</h2>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: hexToRgba(primaryHex, 0.7) }}></div>
                    <span className="text-sm">Income</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: mounted ? hexToRgba(secondaryHex, 0.7) : hexToRgba(colorPalettes[primaryColor]?.[100] || '#fde047', 0.7) }}></div>
                    <span className="text-sm">Expense</span>
                  </div>
                  </div>
                  <div>
                    <Select
                      clearable
                      value={selectedYear}
                      onChange={(value) => setSelectedYear(value as string)}
                      placeholder="Select Year"
                      options={['2026', '2027', '2028', '2029', '2030'].map(year => ({ value: year, label: year }))}
                    />
                  </div>
                </div>
              </div>
              <div className="w-full">
                <EarningsChart data={sampleEarningsData} />
              </div>
            </div>
          </div>
        </div>

        <div className='col-span-12 md:col-span-4 card'>
          <div className="">
            <IncomeExpenseTabs activeTab={activeTab} onTabChange={setActiveTab} />
            {activeTab === 'income' ? (
              <IncomeChart data={sampleEarningsData.map(({ month, income }) => ({ month, income }))} />
            ) : (
              <ExpensePieChart data={sampleExpenseCategories} totalExpense={30000} />
            )}
          </div>
        </div>

      </div>
      
      <div>
        <TransactionsTable
          transactions={sampleTransactions}
          categories={categories}
          statuses={statuses}
        />
      </div>
    </div>
  );
}
