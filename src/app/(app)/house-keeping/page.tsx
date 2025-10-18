"use client";

import React, { useState, useMemo } from 'react';
import { Table } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Chip } from '@/components/ui/chip';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import Input from '@/components/ui/inputField';
import { Textarea } from '@/components/ui/textarea';
import { FilterIcon, PlusIcon, CheckCircleIcon } from 'lucide-react';
import HousekeepingSummaryCards from '@/components/summary/HousekeepingSummaryCards';

type Room = {
  id: string;
  roomNumber: string;
  roomType: string;
  housekeepingStatus: string;
  priority: string;
  floor: string;
  reservationStatus: string;
  notes: string;
};

const roomTypeOptions = [
  { value: '', label: 'All Room' },
  { value: 'Deluxe', label: 'Deluxe' },
  { value: 'Standard', label: 'Standard' },
  { value: 'Suite', label: 'Suite' },
];

const housekeepingStatusOptions = [
  { value: '', label: 'All Status' },
  { value: 'Cleaning in Progress', label: 'Cleaning in Progress' },
  { value: 'Ready', label: 'Ready' },
  { value: 'Needs Cleaning', label: 'Needs Cleaning' },
  { value: 'Needs Inspection', label: 'Needs Inspection' },
];

const priorityOptions = [
  { value: '', label: 'All Priority' },
  { value: 'High', label: 'High' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
];

const priorityColorMap: Record<string, "error" | "warning" | "success"> = {
  High: 'error',
  Medium: 'warning',
  Low: 'success',
};

const housekeepingStatusColorMap: Record<string, "info" | "success" | "error" | "warning"> = {
  'Cleaning in Progress': 'info',
  Ready: 'success',
  'Needs Cleaning': 'error',
  'Needs Inspection': 'warning',
};

const reservationStatusColorMap: Record<string, "success" | "warning" | "error"> = {
  'Checked-In': 'success',
  Reserved: 'warning',
  'Checked-Out': 'error',
};

const sampleData: Room[] = [
  {
    id: '1',
    roomNumber: 'Room 101',
    roomType: 'Deluxe',
    housekeepingStatus: 'Cleaning in Progress',
    priority: 'High',
    floor: '1st',
    reservationStatus: 'Checked-In',
    notes: 'Guest requested extra towels and pillows.',
  },
  {
    id: '2',
    roomNumber: 'Room 102',
    roomType: 'Standard',
    housekeepingStatus: 'Ready',
    priority: 'Low',
    floor: '1st',
    reservationStatus: 'Reserved',
    notes: 'Ensure room is stocked with amenities.',
  },
  {
    id: '3',
    roomNumber: 'Room 103',
    roomType: 'Suite',
    housekeepingStatus: 'Needs Cleaning',
    priority: 'High',
    floor: '2nd',
    reservationStatus: 'Checked-Out',
    notes: 'Deep clean due to extended stay.',
  },
  {
    id: '4',
    roomNumber: 'Room 201',
    roomType: 'Standard',
    housekeepingStatus: 'Cleaning in Progress',
    priority: 'Medium',
    floor: '2nd',
    reservationStatus: 'Checked-In',
    notes: 'Guest requested fresh linens.',
  },
  {
    id: '5',
    roomNumber: 'Room 202',
    roomType: 'Standard',
    housekeepingStatus: 'Needs Cleaning',
    priority: 'Medium',
    floor: '2nd',
    reservationStatus: 'Checked-Out',
    notes: 'Ensure bathroom amenities are replenished.',
  },
  {
    id: '6',
    roomNumber: 'Room 203',
    roomType: 'Deluxe',
    housekeepingStatus: 'Ready',
    priority: 'Low',
    floor: '2nd',
    reservationStatus: 'Reserved',
    notes: 'Check minibar supplies and restock if necessary.',
  },
  {
    id: '7',
    roomNumber: 'Room 301',
    roomType: 'Suite',
    housekeepingStatus: 'Needs Inspection',
    priority: 'Medium',
    floor: '3rd',
    reservationStatus: 'Checked-Out',
    notes: 'Verify that all electronics are functioning properly.',
  },
  {
    id: '8',
    roomNumber: 'Room 302',
    roomType: 'Deluxe',
    housekeepingStatus: 'Cleaning in Progress',
    priority: 'High',
    floor: '3rd',
    reservationStatus: 'Checked-In',
    notes: 'Guest reported a spill on the carpet.',
  },
  {
    id: '9',
    roomNumber: 'Room 303',
    roomType: 'Suite',
    housekeepingStatus: 'Ready',
    priority: 'Low',
    floor: '3rd',
    reservationStatus: 'Reserved',
    notes: 'Ensure all towels are replaced.',
  },
  {
    id: '10',
    roomNumber: 'Room 304',
    roomType: 'Standard',
    housekeepingStatus: 'Needs Cleaning',
    priority: 'Medium',
    floor: '3rd',
    reservationStatus: 'Checked-Out',
    notes: 'Check for any maintenance issues.',
  },
  {
    id: '11',
    roomNumber: 'Room 305',
    roomType: 'Deluxe',
    housekeepingStatus: 'Cleaning in Progress',
    priority: 'Medium',
    floor: '3rd',
    reservationStatus: 'Checked-In',
    notes: 'Verify that the mini-fridge is filled with refreshments.',
  },
  {
    id: '12',
    roomNumber: 'Room 401',
    roomType: 'Deluxe',
    housekeepingStatus: 'Ready',
    priority: 'Low',
    floor: '4th',
    reservationStatus: 'Reserved',
    notes: 'Make sure the coffee & tea station is fully equipped.',
  },
];

export default function HouseKeepingPage() {
  const [rooms, setRooms] = useState<Room[]>(sampleData);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [roomFilter, setRoomFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [formData, setFormData] = useState<Partial<Room>>({});

  const filteredData = useMemo(() => {
    setCurrentPage(1);
    return rooms.filter((room) => {
      return (
        (roomFilter === '' || room.roomType === roomFilter) &&
        (statusFilter === '' || room.housekeepingStatus === statusFilter) &&
        (priorityFilter === '' || room.priority === priorityFilter)
      );
    });
  }, [rooms, roomFilter, statusFilter, priorityFilter]);

  const handleSave = () => {
    if (editingRoom) {
      setRooms(prev => prev.map(r => r.id === editingRoom.id ? {...r, ...formData} : r));
    } else {
      const newRoom: Room = {
        id: Date.now().toString(),
        roomNumber: formData.roomNumber || '',
        roomType: formData.roomType || '',
        housekeepingStatus: formData.housekeepingStatus || 'Needs Cleaning',
        priority: formData.priority || 'Medium',
        floor: formData.floor || '',
        reservationStatus: formData.reservationStatus || 'Reserved',
        notes: formData.notes || '',
      };
      setRooms(prev => [...prev, newRoom]);
    }
    setIsDialogOpen(false);
    setEditingRoom(null);
    setFormData({});
  };


  const columns: Array<{
    key: keyof Room;
    label: string;
    className?: string;
    sortable?: boolean;
    render?: (value: any, row: Room) => React.ReactNode;
  }> = [
    {
      key: 'id' as keyof Room,
      label: '',
      className: 'w-10',
      render: (_: any, row: Room) => (
        <Checkbox
          checked={selectedRows.has(row.id)}
          onChange={(checked) => {
            setSelectedRows((prev) => {
              const newSet = new Set(prev);
              if (checked) {
                newSet.add(row.id);
              } else {
                newSet.delete(row.id);
              }
              return newSet;
            });
          }}
        />
      ),
    },
    {
      key: 'roomNumber',
      label: 'Room Number',
      sortable: true,
    },
    {
      key: 'roomType',
      label: 'Room Type',
      sortable: true,
    },
    {
      key: 'housekeepingStatus',
      label: 'Housekeeping Status',
      render: (value: string) => (
        <Chip color={housekeepingStatusColorMap[value] || 'default'} variant="tonal" size="sm">
          {value}
        </Chip>
      ),
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (value: string) => (
        <Chip startIcon={<CheckCircleIcon className="mr-1 w-2 h-2" />} color={priorityColorMap[value] || 'default'} variant="tonal" size="sm">
          {value}
        </Chip>
      ),
    },
    {
      key: 'floor',
      label: 'Floor',
      sortable: true,
    },
    {
      key: 'reservationStatus',
      label: 'Reservation Status',
      render: (value: string) => (
        <Chip color={reservationStatusColorMap[value] || 'default'} variant="tonal" size="sm">
          {value}
        </Chip>
      ),
    },
    {
      key: 'notes',
      label: 'Notes',
      className: 'max-w-xs',
      render: (value: string) => <span className="truncate block">{value}</span>,
    },
    {
      key: 'actions' as keyof Room,
      label: 'Actions',
      className: 'w-32',
      render: (_: any, row: Room) => (
       <>
        <Button variant="tonal" color="info" size="sm" onClick={() => { setEditingRoom(row); setFormData(row); setIsDialogOpen(true); }}>Update</Button>
       </>
      ),
    },
  ];


  return (
    <div className="p-6">
      <HousekeepingSummaryCards rooms={rooms} />
      
      {/* Header with filters and add button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
      <h1 className="text-2xl font-bold">Housekeeping</h1>
      <div className="flex items-center space-x-4">
        <Select
          startIcon={<FilterIcon className="mr-2 w-4 h-4" />}
          clearable
          options={roomTypeOptions}
          value={roomFilter}
          onChange={(val) => setRoomFilter(val as string)}
          placeholder="Room Type"
          className="w-40"
        />
        <Select
          startIcon={<FilterIcon className="mr-2 w-4 h-4" />}
          clearable
          options={housekeepingStatusOptions}
          value={statusFilter}
          onChange={(val) => setStatusFilter(val as string)}
          placeholder="Housekeeping Status"
          className="w-48"
        />
        <Select
          startIcon={<FilterIcon className="mr-2 w-4 h-4" />}
          clearable
          options={priorityOptions}
          value={priorityFilter}
          onChange={(val) => setPriorityFilter(val as string)}
          placeholder="Priority"
          className="w-32"
        />
        <Button
          startIcon={<PlusIcon className="w-4 h-4" />}
          onClick={() => { setEditingRoom(null); setFormData({}); setIsDialogOpen(true); }}
        > Add Request
        </Button>
      </div>
    </div>

    {/* Table */}
      <Table
        data={filteredData}
        columns={columns}
        selectable={false}
        pagination={true}
        itemsPerPage={10}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        sortKey={sortKey as keyof Room}
        sortDirection={sortDirection}
        onSort={(key) => {
          if (sortKey === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
          } else {
            setSortKey(key);
            setSortDirection('asc');
          }
        }}
        searchable={true}
        searchPlaceholder="Search Room Number, Notes etc."
      />

      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={editingRoom ? "Update Room" : "Add Room Request"}
        size="2xl"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </>
        }
      >
        <div className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Room Number"
            value={formData.roomNumber || ''}
            onChange={(e) => setFormData(prev => ({...prev, roomNumber: e.target.value}))}
          />
          <Select
            label="Room Type"
            options={roomTypeOptions.slice(1)}
            value={formData.roomType || ''}
            onChange={(val) => setFormData(prev => ({...prev, roomType: val as string}))}
          />
          <Select
            label="Housekeeping Status"
            options={housekeepingStatusOptions.slice(1)}
            value={formData.housekeepingStatus || ''}
            onChange={(val) => setFormData(prev => ({...prev, housekeepingStatus: val as string}))}
          />
          <Select
            label="Priority"
            options={priorityOptions.slice(1)}
            value={formData.priority || ''}
            onChange={(val) => setFormData(prev => ({...prev, priority: val as string}))}
          />
          <Input
            label="Floor"
            value={formData.floor || ''}
            onChange={(e) => setFormData(prev => ({...prev, floor: e.target.value}))}
          />
          <Select
            label="Reservation Status"
            options={[
              { value: 'Checked-In', label: 'Checked-In' },
              { value: 'Reserved', label: 'Reserved' },
              { value: 'Checked-Out', label: 'Checked-Out' },
            ]}
            value={formData.reservationStatus || ''}
            onChange={(val) => setFormData(prev => ({...prev, reservationStatus: val as string}))}
          />
        </div>
        <div className="mt-4">
          <Textarea
            label="Notes"
            value={formData.notes || ''}
            onChange={(e) => setFormData(prev => ({...prev, notes: e.target.value}))}
          />
        </div>
      </Dialog>
    </div>
  );
}
