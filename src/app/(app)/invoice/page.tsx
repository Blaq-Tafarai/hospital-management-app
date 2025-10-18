'use client';

import React, { useState } from 'react';
import { Table } from '../../../components/ui/table';
import { Button } from '../../../components/ui/button';
import { Chip } from '../../../components/ui/chip';
import { FilterIcon, CircleIcon, CircleDot, EditIcon, DeleteIcon, Trash } from 'lucide-react';
import { Select } from '@/components/ui/select';
import DatePicker from '@/components/ui/datepicker';
import Input from '@/components/ui/inputField';
import { Dialog } from '@/components/ui/dialog';
import InvoiceSummaryCards from '../../../components/summary/InvoiceSummaryCards';
import DetailedInvoiceModal from '../../../components/DetailedInvoiceModal';

interface Reservation {
  guestName: string;
  bookingId: string;
  room: string;
  pricePerNight: string;
  duration: string;
  amount: string;
  status: 'Paid' | 'Unpaid';
  bookingDate: string;
}

const initialReservations: Reservation[] = [
  {
    guestName: 'Angus Carter',
    bookingId: 'LG-000108',
    room: 'Deluxe 101',
    pricePerNight: '$150',
    duration: '2 nights',
    amount: '$450',
    status: 'Paid',
    bookingDate: '2023-10-01',
  },
  {
    guestName: 'Catherine Cage',
    bookingId: 'LG-000109',
    room: 'Standard 202',
    pricePerNight: '$100',
    duration: '2 nights',
    amount: '$200',
    status: 'Unpaid',
    bookingDate: '2023-10-02',
  },
  {
    guestName: 'Edgar Irving',
    bookingId: 'LG-000110',
    room: 'Suite 303',
    pricePerNight: '$250',
    duration: '1 night',
    amount: '$1250',
    status: 'Paid',
    bookingDate: '2023-10-03',
  },
  {
    guestName: 'Gertrude Side',
    bookingId: 'LG-000111',
    room: 'Standard 204',
    pricePerNight: '$150',
    duration: '1 night',
    amount: '$150',
    status: 'Paid',
    bookingDate: '2023-10-04',
  },
  {
    guestName: 'Gertrude Side',
    bookingId: 'LG-000112',
    room: 'Deluxe 105',
    pricePerNight: '$150',
    duration: '3 nights',
    amount: '$750',
    status: 'Paid',
    bookingDate: '2023-10-05',
  },
  {
    guestName: 'Sarah Johnson',
    bookingId: 'LG-000113',
    room: 'Standard 305',
    pricePerNight: '$100',
    duration: '2 nights',
    amount: '$200',
    status: 'Paid',
    bookingDate: '2023-10-06',
  },
];

const InvoicePage: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [sortKey, setSortKey] = useState<keyof Reservation | undefined>(undefined);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | undefined>(undefined);
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>(undefined);
  const [selectedDateStr, setSelectedDateStr] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dialog states
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [selectedInvoice, setSelectedInvoice] = useState<Reservation | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [invoiceToDelete, setInvoiceToDelete] = useState<Reservation | null>(null);

  // Form states
  const [guestName, setGuestName] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [room, setRoom] = useState('');
  const [pricePerNight, setPricePerNight] = useState('');
  const [duration, setDuration] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<'Paid' | 'Unpaid'>('Paid');
  const [bookingDate, setBookingDate] = useState('');

  const filteredReservations = reservations.filter(res => {
    if (selectedStatus && res.status !== selectedStatus) return false;
    if (selectedDateStr && res.bookingDate !== selectedDateStr) return false;
    return true;
  });

  const columns = [
    { key: 'guestName', label: 'Guest Name', sortable: true },
    { key: 'bookingId', label: 'Booking ID', sortable: true },
    { key: 'room', label: 'Room', sortable: true },
    { key: 'pricePerNight', label: 'Price per night', sortable: true },
    { key: 'duration', label: 'Duration', sortable: true },
    { key: 'amount', label: 'Amount', sortable: true },
    { key: 'bookingDate', label: 'Booking Date', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) =>
        value === 'Paid' ? (
          <Chip startIcon={<CircleDot className='w-3 h-3' />} variant="tonal" color="success" size="sm" rounded="rounded-md">
            Paid
          </Chip>
        ) : (
          <Chip startIcon={<CircleDot className='w-3 h-3' />} variant="tonal" color="error" size="sm" rounded="rounded-md">
            Unpaid
          </Chip>
        ),
    },
  ];

  const onSort = (key: keyof Reservation) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const resetForm = () => {
    setGuestName('');
    setBookingId('');
    setRoom('');
    setPricePerNight('');
    setDuration('');
    setAmount('');
    setStatus('Paid');
    setBookingDate('');
  };

  const populateForm = (item: Reservation) => {
    setGuestName(item.guestName);
    setBookingId(item.bookingId);
    setRoom(item.room);
    setPricePerNight(item.pricePerNight);
    setDuration(item.duration);
    setAmount(item.amount);
    setStatus(item.status);
    setBookingDate(item.bookingDate);
  };

  const handleSave = () => {
    if (mode === 'add') {
      const newInvoice: Reservation = {
        guestName,
        bookingId,
        room,
        pricePerNight,
        duration,
        amount,
        status,
        bookingDate,
      };
      setReservations([...reservations, newInvoice]);
    } else {
      setReservations(reservations.map(r => r.bookingId === selectedInvoice?.bookingId ? {
        ...r,
        guestName,
        bookingId,
        room,
        pricePerNight,
        duration,
        amount,
        status,
        bookingDate,
      } : r));
    }
    setIsAddEditOpen(false);
    resetForm();
  };

  const handleDelete = () => {
    setReservations(reservations.filter(r => r !== invoiceToDelete));
    setIsDeleteOpen(false);
    setInvoiceToDelete(null);
  };

  return (
    <div className="p-6">
      <div className="mb-12">
        <InvoiceSummaryCards reservations={reservations} />
      </div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold mb-4">Invoices</h1>
        <div className="flex gap-2">
          <Select startIcon={<FilterIcon className='mr-1 w-4 h-4' />} placeholder="Filter by status" options={[{value: 'Paid', label: 'Paid'}, {value: 'Unpaid', label: 'Unpaid'}]} value={selectedStatus} onChange={(value) => setSelectedStatus(value as string || undefined)} clearable />
          <div className="lex-grow w-full">
            <DatePicker placeholder="Select date" id='date' mode="single" onChange={(selectedDates, dateStr) => setSelectedDateStr(dateStr || undefined)} />
          </div>
          <Button onClick={() => { setMode('add'); resetForm(); setIsAddEditOpen(true); }}>Add Invoice</Button>
        </div>
      </div>
      <Table
        data={filteredReservations}
        columns={columns as any}
        pagination
        itemsPerPage={5}
        itemsPerPageOptions={[5, 10, 20]}
        onPageChange={setCurrentPage}
        currentPage={currentPage}
        searchable
        searchPlaceholder="Search invoices..."
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={onSort}
        className=''
        actions={(item: Reservation) => (
          <>
            <Button variant="tonal" color="info" size="sm" onClick={() => { setSelectedInvoice(item); setMode('edit'); populateForm(item); setIsAddEditOpen(true); }}>
              <EditIcon className='w-4 h-4' />
            </Button>
            <Button variant="tonal" color="error" size="sm" onClick={() => { setInvoiceToDelete(item); setIsDeleteOpen(true); }}>
              <Trash className='w-4 h-4' />
            </Button>
            <Button
              color="primary"
              size="sm"
              rounded="full"
              className="mr-2"
              onClick={() => {
                setSelectedReservation(item);
                setIsModalOpen(true);
              }}
            >
              View
            </Button>
            <Button variant="outline" color="primary" size="sm" rounded="full">
              Download
            </Button>
          </>
        )}
      />
      <DetailedInvoiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        reservation={selectedReservation}
      />

      <Dialog
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        title={mode === 'add' ? 'Add Invoice' : 'Edit Invoice'}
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
            <Input required label="Guest Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} />
            <Input required label="Booking ID" value={bookingId} onChange={(e) => setBookingId(e.target.value)} />
            <Input required label="Room" value={room} onChange={(e) => setRoom(e.target.value)} />
            <Input required label="Price per Night" type="number" value={pricePerNight} onChange={(e) => setPricePerNight(e.target.value)} />
            <Input required label="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
            <Input required label="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Select required label="Status" options={[{value: 'Paid', label: 'Paid'}, {value: 'Unpaid', label: 'Unpaid'}]} value={status} onChange={(val) => setStatus(val as 'Paid' | 'Unpaid')} />
            <DatePicker id="bookingDate" label="Booking Date" mode="single" onChange={(dates, dateStr) => setBookingDate(dateStr)} />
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
          <Trash className="w-5 h-5 text-red-600" />
          <p>Are you sure you want to delete this invoice?</p>
        </div>
      </Dialog>
    </div>
  );
};

export default InvoicePage;
