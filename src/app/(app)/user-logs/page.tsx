'use client'

import { useState, useMemo } from 'react'
import { Table } from '@/components/ui/table'
import { Select } from '@/components/ui/select'
import DatePicker from '@/components/ui/datepicker'
import { Chip } from '@/components/ui/chip'
import { Button } from '@/components/ui/button'
import { Eye } from 'lucide-react'
import UserLogsSummaryCards from '@/components/summary/UserLogsSummaryCards'

interface Column<T> {
  key: keyof T;
  label: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  className?: string;
  cellClass?: (item: T) => string;
  format?: (value: any) => string;
  render?: (value: any, row: T) => React.ReactNode;
}

type Log = {
  id: number
  timestamp: string
  user: string
  action: string
  details: string
  role: string
}

// Mock log data
const logs: Log[] = [
  { id: 1, timestamp: '2023-10-01 10:30:00', role: 'Receptionist', user: 'John Doe', action: 'Login', details: 'User logged in successfully' },
  { id: 2, timestamp: '2023-10-01 11:15:00', role: 'Housekeeper', user: 'Jane Smith', action: 'Create Reservation', details: 'Created reservation for room 101' },
  { id: 3, timestamp: '2023-10-01 12:00:00', role: 'Receptionist', user: 'Mike Johnson', action: 'Update Guest Profile', details: 'Updated contact information' },
  { id: 4, timestamp: '2023-10-01 13:45:00', role: 'Housekeeper', user: 'Sarah Wilson', action: 'Checkout', details: 'Processed checkout for guest ID 123' },
  { id: 5, timestamp: '2023-10-01 14:20:00', role: 'Receptionist', user: 'Tom Brown', action: 'Login', details: 'User logged in successfully' },
  { id: 6, timestamp: '2023-10-01 15:10:00', role: 'Housekeeper', user: 'Lisa Davis', action: 'Cancel Reservation', details: 'Cancelled reservation ID 456' },
  { id: 7, timestamp: '2023-10-01 16:30:00',  role: 'Receptionist', user: 'Chris Miller', action: 'Update Inventory', details: 'Added 5 towels to inventory' },
  { id: 8, timestamp: '2023-10-01 17:00:00', role: 'Admin', user: 'Anna Garcia', action: 'Logout', details: 'User logged out' },
  { id: 9, timestamp: '2023-10-02 09:15:00', role: 'Admin', user: 'John Doe', action: 'View Reports', details: 'Accessed monthly reports' },
  { id: 10, timestamp: '2023-10-02 10:45:00', role: 'Housekeeper', user: 'Jane Smith', action: 'Create Invoice', details: 'Generated invoice for reservation 789' },
]

export default function UserLogsPage() {
  const [selectedAction, setSelectedAction] = useState('All')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [sortKey, setSortKey] = useState<keyof Log | undefined>()
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredLogs = useMemo(() => {
    let filtered = logs

    if (selectedAction !== 'All') {
      filtered = filtered.filter(log => log.action === selectedAction)
    }

    if (startDate) {
      filtered = filtered.filter(log => log.timestamp >= startDate)
    }

    if (endDate) {
      filtered = filtered.filter(log => log.timestamp <= endDate)
    }

    return filtered
  }, [selectedAction, startDate, endDate])

  const handleSort = (key: keyof Log) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const columns: Column<Log>[] = [
    { key: 'timestamp', label: 'Timestamp', sortable: true },
    { key: 'user', label: 'User', sortable: true },
    {
      key: 'action',
      label: 'Action',
      render: (value: string) => <Chip variant="tonal" color="primary">{value}</Chip>
    },
    { key: 'role', label: 'Role', sortable: true },
    { key: 'details', label: 'Details' },
  ]


  return (
    <div className="p-6">
      <UserLogsSummaryCards logs={logs} />

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h1 className="text-xl font-bold">User Logs</h1>

        <div className="flex space-x-4">
            <div className="w-48">
                <Select
                options={[
                    { value: 'All', label: 'All Actions' },
                    { value: 'Login', label: 'Login' },
                    { value: 'Logout', label: 'Logout' },
                    { value: 'Create Reservation', label: 'Create Reservation' },
                    { value: 'Cancel Reservation', label: 'Cancel Reservation' },
                    { value: 'Update Guest Profile', label: 'Update Guest Profile' },
                    { value: 'Checkout', label: 'Checkout' },
                    { value: 'Update Inventory', label: 'Update Inventory' },
                    { value: 'View Reports', label: 'View Reports' },
                    { value: 'Create Invoice', label: 'Create Invoice' },
                ]}
                value={selectedAction}
                onChange={(value) => setSelectedAction(value as string)}
                placeholder="Select action..."
                />
            </div>
            <div className="w-40">
                <DatePicker
                id="start-date"
                placeholder="Start Date"
                onChange={(dates) => setStartDate(dates[0] ? dates[0].toISOString().split('T')[0] : '')}
                />
            </div>
            <div className="w-40">
                <DatePicker
                id="end-date"
                placeholder="End Date"
                onChange={(dates) => setEndDate(dates[0] ? dates[0].toISOString().split('T')[0] : '')}
                />
            </div>
            </div>
      </div>

      <Table
        data={filteredLogs}
        columns={columns}
        searchable
        searchPlaceholder="Search logs..."
        pagination
        itemsPerPage={10}
        variant="hover"
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={handleSort}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}
