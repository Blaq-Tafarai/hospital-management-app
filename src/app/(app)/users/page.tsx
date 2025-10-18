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
import UserSummaryCards from '../../../components/users/UserSummaryCards'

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

type User = {
  id: number
  name: string
  role: string
  status: string
  email: string
}

// Mock user data
const initialUsers: User[] = [
  { id: 1, name: 'John Doe', role: 'Receptionist', status: 'Active', email: 'john.doe@hotel.com' },
  { id: 2, name: 'Jane Smith', role: 'Housekeeper', status: 'Active', email: 'jane.smith@hotel.com' },
  { id: 3, name: 'Mike Johnson', role: 'Receptionist', status: 'Inactive', email: 'mike.johnson@hotel.com' },
  { id: 4, name: 'Sarah Wilson', role: 'Housekeeper', status: 'Active', email: 'sarah.wilson@hotel.com' },
  { id: 5, name: 'Tom Brown', role: 'Receptionist', status: 'Active', email: 'tom.brown@hotel.com' },
  { id: 6, name: 'Lisa Davis', role: 'Housekeeper', status: 'Active', email: 'lisa.davis@hotel.com' },
  { id: 7, name: 'Chris Miller', role: 'Receptionist', status: 'Inactive', email: 'chris.miller@hotel.com' },
  { id: 8, name: 'Anna Garcia', role: 'Housekeeper', status: 'Active', email: 'anna.garcia@hotel.com' },
]

export default function UsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [selectedRole, setSelectedRole] = useState('All')
  const [sortKey, setSortKey] = useState<keyof User | undefined>()
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [currentPage, setCurrentPage] = useState(1)

  // Dialog states
  const [isAddEditOpen, setIsAddEditOpen] = useState(false)
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)

  // Form states
  const [name, setName] = useState('')
  const [role, setRole] = useState('Receptionist')
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active')
  const [email, setEmail] = useState('')

  const filteredUsers = useMemo(() => {
    if (selectedRole === 'All') return users
    return users.filter(user => user.role === selectedRole)
  }, [selectedRole])

  const handleSort = (key: keyof User) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const resetForm = () => {
    setName('')
    setRole('Receptionist')
    setStatus('Active')
    setEmail('')
  }

  const populateForm = (user: User) => {
    setName(user.name)
    setRole(user.role)
    setStatus(user.status as 'Active' | 'Inactive')
    setEmail(user.email)
  }

  const handleSave = () => {
    if (mode === 'add') {
      const newUser: User = {
        id: Date.now(),
        name,
        role,
        status,
        email,
      }
      setUsers([...users, newUser])
    } else {
      setUsers(users.map(u => u.id === selectedUser?.id ? {
        ...u,
        name,
        role,
        status,
        email,
      } : u))
    }
    setIsAddEditOpen(false)
    resetForm()
  }

  const handleDelete = () => {
    setUsers(users.filter(u => u.id !== userToDelete?.id))
    setIsDeleteOpen(false)
    setUserToDelete(null)
  }

  const columns: Column<User>[] = [
    { key: 'name', label: 'Name', sortable: true },
    {
      key: 'role',
      label: 'Role',
      render: (value: string) => <Chip variant="tonal" color="primary">{value}</Chip>
    },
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
    { key: 'email', label: 'Email', sortable: true },
  ]

  const actions = (user: User) => (
    <div className="flex space-x-2">
      <Button
        variant="ghost"
        color={"primary"}
        onClick={() => router.push(`/users/${user.id}`)}
      >
        <Eye className="w-4 h-4" />
      </Button>
      <Button variant="ghost" color={"warning"} onClick={() => { setSelectedUser(user); setMode('edit'); populateForm(user); setIsAddEditOpen(true); }}>
        <Pencil className="w-4 h-4" />
      </Button>
      <Button variant="ghost" color={"error"} onClick={() => { setUserToDelete(user); setIsDeleteOpen(true); }}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  )

  return (
    <div className="p-6">
      <UserSummaryCards users={users} />
      
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Users Management</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-64">
            <Select
              options={[
                { value: 'All', label: 'All Roles' },
                { value: 'Receptionist', label: 'Receptionist' },
                { value: 'Housekeeper', label: 'Housekeeper' },
              ]}
              value={selectedRole}
              onChange={(value) => setSelectedRole(value as string)}
              placeholder="Select role..."
            />
          </div>
          <div>
            <Button
            startIcon={<Plus className="w-4 h-4" />}
              className="ml-4"
              onClick={() => { setMode('add'); resetForm(); setIsAddEditOpen(true); }}
            >
              Add User
            </Button>
          </div>
        </div>
      </div>

      <Table
        data={filteredUsers}
        columns={columns}
        title="Users"
        searchable
        searchPlaceholder="Search users..."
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
        title={mode === 'add' ? 'Add User' : 'Edit User'}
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
            <Select
              required
              label="Role"
              options={[
                { value: 'Receptionist', label: 'Receptionist' },
                { value: 'Housekeeper', label: 'Housekeeper' },
              ]}
              value={role}
              onChange={(val) => setRole(val as string)}
            />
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
            <Input required label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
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
          <p>Are you sure you want to delete this user?</p>
        </div>
      </Dialog>
    </div>
  )
}
