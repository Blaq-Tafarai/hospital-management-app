import React from 'react';
import { Tabs } from '@/components/ui/tabs';

interface IncomeExpenseTabsProps {
  activeTab: 'income' | 'expense';
  onTabChange: (tab: 'income' | 'expense') => void;
}

export const IncomeExpenseTabs: React.FC<IncomeExpenseTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'income', label: 'Income', content: null },
    { id: 'expense', label: 'Expense', content: null },
  ];

  return (
    <Tabs
      tabs={tabs}
      defaultActiveId={activeTab}
      onTabChange={(id) => onTabChange(id as 'income' | 'expense')}
      variant="filled"
    />
  );
};
