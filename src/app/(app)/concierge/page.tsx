'use client';

import React, { useState, useMemo } from 'react';
import Input from '@/components/ui/inputField';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { Table } from '@/components/ui/table';
import { Edit, PlusIcon, Trash2, Trash, Eye } from 'lucide-react';
import { Select } from '@/components/ui/select';
import { Dialog } from '@/components/ui/dialog';
import ConciergeSummaryCards from '@/components/summary/ConciergeSummaryCards';
import  FileInput  from '@/components/ui/fileInput';

interface Concierge {
  id: number;
  name: string;
  position: string;
  schedule: string;
  contact: string;
  email: string;
  status: 'Active' | 'Inactive';
  photo: string;
  bio: string;
  hireDate: string;
  rating: number;
}

const conciergeData: Concierge[] = [
  {
    id: 1,
    name: 'Bebe W. Cullen',
    position: 'Head Concierge',
    schedule: 'Monday - Friday',
    contact: '+1 (555) 234-5678',
    email: 'bebe.cullen@example.com',
    status: 'Inactive',
    photo: 'https://randomuser.me/api/portraits/women/1.jpg',
    bio: 'Experienced head concierge with over 10 years in hospitality.',
    hireDate: '2014-03-15',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Alvar King',
    position: 'Concierge',
    schedule: 'Monday - Friday',
    contact: '+1 (555) 234-6789',
    email: 'alvar.king@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/men/2.jpg',
    bio: 'Dedicated concierge specializing in guest services and local recommendations.',
    hireDate: '2018-07-22',
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Sarah May',
    position: 'Concierge',
    schedule: 'Saturday - Sunday',
    contact: '+1 (555) 456-6789',
    email: 'sarah.may@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/women/3.jpg',
    bio: 'Weekend concierge with expertise in event coordination.',
    hireDate: '2019-11-05',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Gavin Timbertoft',
    position: 'Concierge',
    schedule: 'Saturday - Sunday',
    contact: '+1 (555) 567-8901',
    email: 'gavin.timbertoft@example.com',
    status: 'Inactive',
    photo: 'https://randomuser.me/api/portraits/men/4.jpg',
    bio: 'Former concierge with strong background in customer service.',
    hireDate: '2016-09-12',
    rating: 4.2,
  },
  {
    id: 5,
    name: 'Francesca King',
    position: 'Concierge',
    schedule: 'Monday - Friday',
    contact: '+1 (555) 678-9012',
    email: 'francesca.king@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/women/5.jpg',
    bio: 'Multilingual concierge fluent in 4 languages.',
    hireDate: '2020-01-18',
    rating: 4.9,
  },
  {
    id: 6,
    name: 'Juan Loder',
    position: 'Concierge',
    schedule: 'Monday - Friday',
    contact: '+1 (555) 789-9013',
    email: 'juan.loder@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/men/6.jpg',
    bio: 'Concierge with extensive knowledge of local attractions.',
    hireDate: '2017-05-30',
    rating: 4.6,
  },
  {
    id: 7,
    name: 'Odora Berg',
    position: 'Concierge',
    schedule: 'Saturday - Sunday',
    contact: '+1 (555) 890-1234',
    email: 'odora.berg@example.com',
    status: 'Inactive',
    photo: 'https://randomuser.me/api/portraits/women/7.jpg',
    bio: 'Weekend concierge with focus on VIP guest services.',
    hireDate: '2015-12-08',
    rating: 4.4,
  },
  {
    id: 8,
    name: 'Liam Smith',
    position: 'Concierge',
    schedule: 'Monday - Friday',
    contact: '+1 (555) 901-2345',
    email: 'liam.smith@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/men/8.jpg',
    bio: 'Concierge specializing in transportation and logistics.',
    hireDate: '2021-03-14',
    rating: 4.7,
  },
  {
    id: 9,
    name: 'Emma Johnson',
    position: 'Concierge',
    schedule: 'Saturday - Sunday',
    contact: '+1 (555) 012-3456',
    email: 'emma.johnson@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/women/9.jpg',
    bio: 'Weekend concierge with expertise in dining reservations.',
    hireDate: '2019-08-25',
    rating: 4.8,
  },
  {
    id: 10,
    name: 'Noah Williams',
    position: 'Concierge',
    schedule: 'Monday - Friday',
    contact: '+1 (555) 123-4567',
    email: 'noah.williams@example.com',
    status: 'Inactive',
    photo: 'https://randomuser.me/api/portraits/men/10.jpg',
    bio: 'Former concierge with strong organizational skills.',
    hireDate: '2016-06-17',
    rating: 4.3,
  },
  {
    id: 11,
    name: 'Olivia Brown',
    position: 'Concierge',
    schedule: 'Saturday - Sunday',
    contact: '+1 (555) 234-5678',
    email: 'olivia.brown@example.com',
    status: 'Active',
    photo: 'https://randomuser.me/api/portraits/women/11.jpg',
    bio: 'Concierge with passion for creating memorable guest experiences.',
    hireDate: '2022-02-10',
    rating: 4.9,
  },
];

export default function ConciergePage() {
  const columns: Array<{
    key: keyof Concierge;
    label: string;
    sortable?: boolean;
    render?: (value: any) => React.ReactNode; }> = [
    { key: 'photo', label: 'Image',
      render: (value: string) => (
        <img src={value} alt="Concierge Photo" className="w-10 h-10 rounded-lg object-cover" />
      )
     },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'position', label: 'Position', sortable: true },
    { key: 'schedule', label: 'Schedule' },
    { key: 'contact', label: 'Contact' },
    { key: 'email', label: 'Email' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <Chip variant='tonal' color={value === 'Active' ? 'success' : 'error'}>{value}</Chip>
      ),
    },
  ];

  // Dialog and form states
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [selectedConcierge, setSelectedConcierge] = useState<Concierge | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedConciergeForDetail, setSelectedConciergeForDetail] = useState<Concierge | null>(null);

  const [name, setName] = useState('');
  const [position, setPosition] = useState('Concierge');
  const [schedule, setSchedule] = useState('Monday - Friday');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');
  const [photo, setPhoto] = useState<string>('');
  const [bio, setBio] = useState('');
  const [hireDate, setHireDate] = useState('');
  const [rating, setRating] = useState<number>(5);

  const [statusFilter, setStatusFilter] = useState<string>('');
  const [positionFilter, setPositionFilter] = useState<string>('');
  const [scheduleFilter, setScheduleFilter] = useState<string>('');
  const [sortKey, setSortKey] = useState<keyof Concierge | undefined>(undefined);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredData = useMemo(() => {
    let data = conciergeData;
    if (statusFilter !== '') {
      data = data.filter(item => item.status === statusFilter);
    }
    if (positionFilter !== '') {
      data = data.filter(item => item.position === positionFilter);
    }
    if (scheduleFilter !== '') {
      data = data.filter(item => item.schedule === scheduleFilter);
    }
    return data;
  }, [statusFilter, positionFilter, scheduleFilter]);

  const sortedData = useMemo(() => {
    if (!sortKey || !sortDirection) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortKey, sortDirection]);

  const handleSort = (key: keyof Concierge) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  React.useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, positionFilter, scheduleFilter, sortKey, sortDirection]);

  const resetForm = () => {
    setName('');
    setPosition('Concierge');
    setSchedule('Monday - Friday');
    setContact('');
    setEmail('');
    setStatus('Active');
    setPhoto('');
    setBio('');
    setHireDate('');
    setRating(5);
  };

  const populateForm = (concierge: Concierge) => {
    setName(concierge.name);
    setPosition(concierge.position);
    setSchedule(concierge.schedule);
    setContact(concierge.contact);
    setEmail(concierge.email);
    setStatus(concierge.status);
    setPhoto(concierge.photo);
    setBio(concierge.bio);
    setHireDate(concierge.hireDate);
    setRating(concierge.rating);
  };

  const handleSave = () => {
    if (mode === 'add') {
      const newConcierge: Concierge = {
        id: Date.now(),
        name,
        position,
        schedule,
        contact,
        email,
        status,
        photo,
        bio,
        hireDate,
        rating,
      };
      conciergeData.push(newConcierge);
    } else {
      const index = conciergeData.findIndex(c => c.id === selectedConcierge?.id);
      if (index !== -1) {
        conciergeData[index] = {
          id: selectedConcierge!.id,
          name,
          position,
          schedule,
          contact,
          email,
          status,
          photo,
          bio,
          hireDate,
          rating,
        };
      }
    }
    setIsAddEditOpen(false);
    resetForm();
  };

  const handleDelete = () => {
    const index = conciergeData.findIndex(c => c.id === selectedConcierge?.id);
    if (index !== -1) {
      conciergeData.splice(index, 1);
    }
    setIsDeleteOpen(false);
    setSelectedConcierge(null);
  };

  const actions = (concierge : Concierge) => (
    <div className="flex space-x-2">
      <Button variant="ghost" onClick={() => { setSelectedConciergeForDetail(concierge); setIsDetailOpen(true); }}>
        <Eye className="w-4 h-4" />
      </Button>
      <Button variant="ghost" color={"warning"} onClick={() => { setSelectedConcierge(concierge); setMode('edit'); populateForm(concierge); setIsAddEditOpen(true); }}>
        <Edit className="w-4 h-4" />
      </Button>
      <Button variant="ghost" color={"error"} onClick={() => { setSelectedConcierge(concierge); setIsDeleteOpen(true); }}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  )

  return (
    <div className="p-6">
      <ConciergeSummaryCards conciergeData={conciergeData} />
      
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Concierge Staff</h1>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Select
            clearable
            placeholder="Filter by status"
            options={[
              { value: 'Active', label: 'Active' },
              { value: 'Inactive', label: 'Inactive' },
            ]}
            className="mr-2"
            value={statusFilter}
            onChange={(val) => setStatusFilter(val as string)}
          />
          <Select
            clearable
            placeholder="Filter by Position"
            options={[
              { value: 'Head Concierge', label: 'Head Concierge' },
              { value: 'Concierge', label: 'Concierge' },
            ]}
            value={positionFilter}
            onChange={(val) => setPositionFilter(val as string)}
          />
          <Select
            clearable
            placeholder="Filter by Schedule"
            options={[
              { value: 'Monday - Friday', label: 'Monday - Friday' },
              { value: 'Saturday - Sunday', label: 'Saturday - Sunday' },
            ]}
            value={scheduleFilter}
            onChange={(val) => setScheduleFilter(val as string)}
          />
          <Button variant="primary" startIcon={<PlusIcon className='w-4 h-4' />} onClick={() => { setMode('add'); resetForm(); setIsAddEditOpen(true); }}>Add Concierge</Button>
        </div>
      </div>
  
      <Table
        data={sortedData}
        columns={columns}
        searchable={true}
        searchPlaceholder="Search placeholder"
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={handleSort}
        pagination
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        itemsPerPage={5}
        actions={actions}
      />

      <Dialog
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        title={mode === 'add' ? 'Add Concierge' : 'Edit Concierge'}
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
            <FileInput label="Photo" accept="image/*" onChange={(file) => setPhoto(file as File)} />
            <Input required label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Select
              required
              label="Position"
              options={[
                { value: 'Head Concierge', label: 'Head Concierge' },
                { value: 'Concierge', label: 'Concierge' },
              ]}
              value={position}
              onChange={(val) => setPosition(val as string)}
            />
            <Select
              required
              label="Schedule"
              options={[
                { value: 'Monday - Friday', label: 'Monday - Friday' },
                { value: 'Saturday - Sunday', label: 'Saturday - Sunday' },
              ]}
              value={schedule}
              onChange={(val) => setSchedule(val as string)}
            />
            <Input required label="Contact" value={contact} onChange={(e) => setContact(e.target.value)} />
            <Input required label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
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
            <Input label="Hire Date" type="date" value={hireDate} onChange={(e) => setHireDate(e.target.value)} />
            <Input label="Rating" type="number" min="0" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} />
            <Textarea label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} className="md:col-span-2" />
          </div>
        </form>
      </Dialog>

      <Dialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Confirm Delete"
        size="sm"
        actions={
          <>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
              <Button variant="destructive" onClick={handleDelete}>Delete</Button>
            </div>
          </>
        }
      >
        <div className="flex items-center gap-2">
          <Trash className="w-5 h-5 text-destructive" />
          <p>Are you sure you want to delete this concierge?</p>
        </div>
      </Dialog>

      <Dialog
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Concierge Details"
        size="2xl"
        actions={
          <Button variant="outline" onClick={() => setIsDetailOpen(false)}>Close</Button>
        }
      >
        {selectedConciergeForDetail && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src={selectedConciergeForDetail.photo} alt={selectedConciergeForDetail.name} className="w-24 h-24 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-bold">{selectedConciergeForDetail.name}</h3>
                <p className="text-gray-600">{selectedConciergeForDetail.position}</p>
                <Chip variant='tonal' color={selectedConciergeForDetail.status === 'Active' ? 'success' : 'error'}>{selectedConciergeForDetail.status}</Chip>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Schedule</label>
                <p>{selectedConciergeForDetail.schedule}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Contact</label>
                <p>{selectedConciergeForDetail.contact}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p>{selectedConciergeForDetail.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Hire Date</label>
                <p>{selectedConciergeForDetail.hireDate}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Rating</label>
                <p>{selectedConciergeForDetail.rating}/5</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Bio</label>
              <p className="mt-1">{selectedConciergeForDetail.bio}</p>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
