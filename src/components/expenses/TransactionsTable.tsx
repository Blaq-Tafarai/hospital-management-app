import React, { useState } from 'react';
import { Table } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Eye, Download } from 'lucide-react';
import { Chip } from '@/components/ui/chip';
import { Select } from '@/components/ui/select';
import DatePicker from '@/components/ui/datepicker';

interface Transaction {
  id: string;
  name: string;
  category: string;
  quantity: number;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

interface TransactionsTableProps {
  transactions: Transaction[];
  categories: string[];
  statuses: string[];
}

export const TransactionsTable: React.FC<TransactionsTableProps> = ({ transactions, categories, statuses }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Category');
  const [selectedStatus, setSelectedStatus] = useState<string>('All Status');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [sortKey, setSortKey] = useState<keyof Transaction | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredTransactions = transactions.filter((t) => {
    const matchesCategory = selectedCategory === 'All Category' || t.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All Status' || t.status === selectedStatus;
    const matchesDate = !selectedDate || t.date === selectedDate;
    return matchesCategory && matchesStatus && matchesDate;
  });

  const sortedTransactions = React.useMemo(() => {
    if (!sortKey) return filteredTransactions;
    const sorted = [...filteredTransactions].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      return 0;
    });
    return sorted;
  }, [filteredTransactions, sortKey, sortDirection]);

  const columns: { key: keyof Transaction; label: string; sortable: boolean; align?: 'left' | 'center' | 'right'; format?: (value: any) => string; render?: (value: any) => React.ReactNode }[] = [
    { key: 'name', label: 'Expense', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'quantity', label: 'Quantity', sortable: true, align: 'right' },
    { key: 'amount', label: 'Amount', sortable: true, align: 'right', format: (val: number) => `$${val}` },
    { key: 'date', label: 'Date', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => {
        let color: 'success' | 'warning' | 'error' | 'default' = 'default';
        switch (value) {
          case 'Completed':
            color = 'success';
            break;
          case 'Pending':
            color = 'warning';
            break;
          case 'Cancelled':
            color = 'error';
            break;
        }
        return <Chip variant='tonal' color={color}>{value}</Chip>;
      },
    },
  ];

  const handleSort = (key: keyof Transaction) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
        <h2 className="text-lg font-semibold">Transactions</h2>
        <div className="flex space-x-2">
          <Select
            options={['All Category', ...categories].map(c => ({ value: c, label: c }))}
            value={selectedCategory}
            onChange={(value) => setSelectedCategory(value as string)}
          />
          <Select
            options={['All Status', ...statuses].map(s => ({ value: s, label: s }))}
            value={selectedStatus}
            onChange={(value) => setSelectedStatus(value as string)}
          />
          <div className="flex-grow w-full">
            <DatePicker id='date' placeholder="Select Date" onChange={(selectedDates, dateStr) => setSelectedDate(dateStr)} />
          </div>
        </div>
      </div>

      <Table
        searchable
        data={sortedTransactions}
        columns={columns}
        pagination
        itemsPerPage={5}
        sortKey={sortKey ?? undefined}
        sortDirection={sortDirection}
        onSort={handleSort}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        actions={(item: Transaction) => (
          <>
            <Button variant="ghost" size="icon" title="View">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" startIcon={<Download className="w-4 h-4" />} title="Download">
              Download
            </Button>
          </>
        )}
      />
    </div>
  );
};
