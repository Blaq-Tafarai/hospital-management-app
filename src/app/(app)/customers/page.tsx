'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Table } from '@/components/ui/table'
import { Select } from '@/components/ui/select'
import { Chip } from '@/components/ui/chip'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2, Eye, Plus, Trash } from 'lucide-react'
import Input from '@/components/ui/inputField'
import { Dialog } from '@/components/ui/dialog'
import CustomerSummaryCards from './components/CustomerSummaryCards'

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

type Customer = {
  id: number
  name: string
  email: string
  phone: string
  status: string
}

// Mock customer data
const initialCustomers: Customer[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice.johnson@example.com', phone: '+1-555-0123', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@example.com', phone: '+1-555-0124', status: 'Active' },
  { id: 3, name: 'Charlie Brown', email: 'charlie.brown@example.com', phone: '+1-555-0125', status: 'Inactive' },
  { id: 4, name: 'Diana Prince', email: 'diana.prince@example.com', phone: '+1-555-0126', status: 'Active' },
  { id: 5, name: 'Eve Wilson', email: 'eve.wilson@example.com', phone: '+1-555-0127', status: 'Active' },
  { id: 6, name: 'Frank Miller', email: 'frank.miller@example.com', phone: '+1-555-0128', status: 'Inactive' },
  { id: 7, name: 'Grace Lee', email: 'grace.lee@example.com', phone: '+1-555-0129', status: 'Active' },
  { id: 8, name: 'Henry Davis', email: 'henry.davis@example.com', phone: '+1-555-0130', status: 'Active' },
]

export default function CustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers)
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [sortKey, setSortKey] = useState<keyof Customer | undefined>()
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [currentPage, setCurrentPage] = useState(1)

  // Dialog states
  const [isAddEditOpen, setIsAddEditOpen] = useState(false)
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)

  // Form states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active')

  const filteredCustomers = useMemo(() => {
    if (selectedStatus === 'All') return customers
    return customers.filter(customer => customer.status === selectedStatus)
  }, [selectedStatus, customers])

  const handleSort = (key: keyof Customer) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const resetForm = () => {
    setName('')
    setEmail('')
    setPhone('')
    setStatus('Active')
  }

  const populateForm = (customer: Customer) => {
    setName(customer.name)
    setEmail(customer.email)
    setPhone(customer.phone)
    setStatus(customer.status as 'Active' | 'Inactive')
  }

  const handleSave = () => {
    if (mode === 'add') {
      const newCustomer: Customer = {
        id: Date.now(),
        name,
        email,
        phone,
        status,
      }
      setCustomers([...customers, newCustomer])
    } else {
      setCustomers(customers.map(c => c.id === selectedCustomer?.id ? {
        ...c,
        name,
        email,
        phone,
        status,
      } : c))
    }
    setIsAddEditOpen(false)
    resetForm()
  }

  const handleDelete = () => {
    setCustomers(customers.filter(c => c.id !== customerToDelete?.id))
    setIsDeleteOpen(false)
    setCustomerToDelete(null)
  }

  const columns: Column<Customer>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Phone' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <Chip
          variant="tonal"
          color={value === 'Active' ? 'success' : 'error'}
        >
          {value}
        </Chip>
      )
    },
  ]

  const actions = (customer: Customer) => (
    <div className="flex space-x-2">
      <Button
        variant="ghost"
        color={"primary"}
        onClick={() => router.push(`/guest-profile?id=${customer.id}`)}
      >
        <Eye className="w-4 h-4" />
      </Button>
      <Button variant="ghost" color={"warning"} onClick={() => { setSelectedCustomer(customer); setMode('edit'); populateForm(customer); setIsAddEditOpen(true); }}>
        <Pencil className="w-4 h-4" />
      </Button>
      <Button variant="ghost" color={"error"} onClick={() => { setCustomerToDelete(customer); setIsDeleteOpen(true); }}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  )

  return (
    <div className="container mx-auto py-8">
      <CustomerSummaryCards customers={customers} />

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Customers Management</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-64">
            <Select
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
              value={selectedStatus}
              onChange={(value) => setSelectedStatus(value as string)}
              placeholder="Select status..."
            />
          </div>
          <div>
            <Button
            startIcon={<Plus className="w-4 h-4" />}
              className="ml-4"
              onClick={() => { setMode('add'); resetForm(); setIsAddEditOpen(true); }}
            >
              Add Customer
            </Button>
          </div>
        </div>
      </div>

      <Table
        data={filteredCustomers}
        columns={columns}
        title="Customers"
        searchable
        searchPlaceholder="Search customers..."
        pagination
        itemsPerPage={5}
        actions={actions}
        variant="hover"
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={handleSort}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <Dialog
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        title={mode === 'add' ? 'Add Customer' : 'Edit Customer'}
        size="2xl"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsAddEditOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </>
        }
      >
        <form>
          <div className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input required label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input required label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input required label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Select
              required
              label="Status"
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
              value={status}
              onChange={(val) => setStatus(val as 'Active' | 'Inactive')}
            />
          </div>
        </form>
      </Dialog>

      <Dialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Confirm Delete"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <div className="flex items-center gap-2">
          <Trash className="w-5 h-5 text-destructive" />
          <p>Are you sure you want to delete this customer?</p>
        </div>
      </Dialog>
    </div>
  )
}
