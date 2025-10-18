'use client';

import React, { useState } from 'react';
import { Table } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import InputField from '@/components/ui/inputField';
import DatePicker from '@/components/ui/datepicker';
import { Dialog } from '@/components/ui/dialog';
import { Stepper } from '@/components/ui/stepper';
import { Textarea } from '@/components/ui/textarea';
import { FilterIcon, PencilIcon, EyeIcon, User, Mail, Phone, Calendar, MapPin, CreditCard, Users, Bed, Clock, FileText, MessageSquare, Flag } from 'lucide-react';


interface Reservation {
  id: string;
  guest: string;
  guestId: string;
  room: string;
  request: string;
  duration: string;
  checkInOut: string;
  status: 'Confirmed' | 'Pending';
  numberOfGuests: number;
  checkInDate: Date | null;
  checkOutDate: Date | null;
  note: string;
}

const initialReservations: Reservation[] = [
  {
    id: '1',
    guest: 'Angus Cooper',
    guestId: 'LG-800108',
    room: 'Deluxe 101',
    request: 'Late Check-Out',
    duration: '3 nights',
    checkInOut: 'June 19, 2028 - June 22, 2028',
    status: 'Confirmed',
    numberOfGuests: 2,
    checkInDate: new Date('2028-06-19'),
    checkOutDate: new Date('2028-06-22'),
    note: '',
  },
  {
    id: '2',
    guest: 'Catherine Lopp',
    guestId: 'LG-800109',
    room: 'Standard 202',
    request: 'None',
    duration: '2 nights',
    checkInOut: 'June 20, 2028 - June 21, 2028',
    status: 'Confirmed',
    numberOfGuests: 1,
    checkInDate: new Date('2028-06-20'),
    checkOutDate: new Date('2028-06-21'),
    note: '',
  },
  {
    id: '3',
    guest: 'Edgar Irving',
    guestId: 'LG-800110',
    room: 'Suite 303',
    request: 'Extra Pillows',
    duration: '5 nights',
    checkInOut: 'June 19, 2028 - June 24, 2028',
    status: 'Pending',
    numberOfGuests: 3,
    checkInDate: new Date('2028-06-19'),
    checkOutDate: new Date('2028-06-24'),
    note: '',
  },
  {
    id: '4',
    guest: 'Gertrude Bale',
    guestId: 'LG-800111',
    room: 'Standard 204',
    request: 'Early Check-In',
    duration: '1 night',
    checkInOut: 'June 19, 2028 - June 20, 2028',
    status: 'Confirmed',
    numberOfGuests: 1,
    checkInDate: new Date('2028-06-19'),
    checkOutDate: new Date('2028-06-20'),
    note: '',
  },
  {
    id: '5',
    guest: 'Ice B. Holland',
    guestId: 'LG-800112',
    room: 'Deluxe 105',
    request: 'Airport Pickup',
    duration: '4 nights',
    checkInOut: 'June 19, 2028 - June 23, 2028',
    status: 'Pending',
    numberOfGuests: 2,
    checkInDate: new Date('2028-06-19'),
    checkOutDate: new Date('2028-06-23'),
    note: '',
  },
  {
    id: '6',
    guest: 'Sarah Johnson',
    guestId: 'LG-800113',
    room: 'Standard 305',
    request: 'High Floor',
    duration: '2 nights',
    checkInOut: 'June 20, 2028 - June 22, 2028',
    status: 'Confirmed',
    numberOfGuests: 1,
    checkInDate: new Date('2028-06-20'),
    checkOutDate: new Date('2028-06-22'),
    note: '',
  },
  {
    id: '7',
    guest: 'Kevin Lee',
    guestId: 'LG-800114',
    room: 'Suite 306',
    request: 'None',
    duration: '3 nights',
    checkInOut: 'June 19, 2028 - June 22, 2028',
    status: 'Confirmed',
    numberOfGuests: 2,
    checkInDate: new Date('2028-06-19'),
    checkOutDate: new Date('2028-06-22'),
    note: '',
  },
];

const statusColors = {
  Confirmed: 'success' as const,
  Pending: 'warning' as const,
};

import SummaryCards from '@/components/summary/SummaryCards';
import { Chip } from '@/components/ui/chip';
import Link from 'next/link';

export default function ReservationPage() {
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);

  // Dialog and form states
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const [guest, setGuest] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [nationality, setNationality] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [guestId, setGuestId] = useState('');
  const [room, setRoom] = useState('');
  const [request, setRequest] = useState('');
  const [duration, setDuration] = useState('');
  const [checkInOut, setCheckInOut] = useState('');
  const [status, setStatus] = useState<'Confirmed' | 'Pending'>('Pending');
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [checkInDate, setCheckInDate] = useState<Date | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<Date | null>(null);
  const [note, setNote] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const roomOptions = [
    { value: 'Deluxe 101', label: 'Deluxe 101' },
    { value: 'Standard 202', label: 'Standard 202' },
    { value: 'Suite 303', label: 'Suite 303' },
    { value: 'Standard 204', label: 'Standard 204' },
    { value: 'Deluxe 105', label: 'Deluxe 105' },
    { value: 'Standard 305', label: 'Standard 305' },
    { value: 'Suite 306', label: 'Suite 306' },
  ];

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortKey, setSortKey] = useState<keyof Reservation | undefined>();
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);

  const filteredData = reservations.filter((reservation) => {
    const matchesStatus = statusFilter === 'All' || reservation.status === statusFilter;
    const matchesSearch =
      reservation.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.room.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.request.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.status.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });


  const columns: Array<{ key: keyof Reservation; label: string; sortable?: boolean; render?: (value: any, row: Reservation) => React.ReactNode }> = [
    {
      key: 'guest',
      label: 'Guest',
      render: (value: string, row: Reservation) => (
        <div>
          <div className="font-semibold">{value}</div>
          <div className="text-xs text-muted-foreground">{row.guestId}</div>
        </div>
      ),
    },
    { key: 'room', label: 'Room', sortable: true },
    { key: 'request', label: 'Request', sortable: true },
    { key: 'duration', label: 'Duration' },
    { key: 'checkInOut', label: 'Check In & Check Out' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <Chip variant="tonal" color={statusColors[value as keyof typeof statusColors]}>{value}</Chip>
      ),
    },
  ];

  const resetForm = () => {
    setGuest('');
    setGuestId('');
    setRoom('');
    setRequest('');
    setDuration('');
    setCheckInOut('');
    setStatus('Pending');
    setNumberOfGuests(1);
    setCheckInDate(null);
    setCheckOutDate(null);
    setNote('');
  };

  const populateForm = (reservation: Reservation) => {
    setGuest(reservation.guest);
    setGuestId(reservation.guestId);
    setRoom(reservation.room);
    setRequest(reservation.request);
    setDuration(reservation.duration);
    setCheckInOut(reservation.checkInOut);
    setStatus(reservation.status);
    setNumberOfGuests(reservation.numberOfGuests);
    setCheckInDate(reservation.checkInDate);
    setCheckOutDate(reservation.checkOutDate);
    setNote(reservation.note);
  };

  const handleSave = () => {
    if (mode === 'add') {
      const newReservation: Reservation = {
        id: Date.now().toString(),
        guest,
        guestId,
        room,
        request,
        duration,
        checkInOut,
        status,
        numberOfGuests,
        checkInDate,
        checkOutDate,
        note,
      };
      setReservations([...reservations, newReservation]);
    } else {
      const index = reservations.findIndex(r => r.id === selectedReservation?.id);
      if (index !== -1) {
        reservations[index] = {
          id: selectedReservation!.id,
          guest,
          guestId,
          room,
          request,
          duration,
          checkInOut,
          status,
          numberOfGuests,
          checkInDate,
          checkOutDate,
          note,
        };
        setReservations([...reservations]);
      }
    }
    setIsAddEditOpen(false);
    resetForm();
  };

  const handleCancel = () => {
    const index = reservations.findIndex(r => r.id === selectedReservation?.id);
    if (index !== -1) {
      reservations.splice(index, 1);
      setReservations([...reservations]);
    }
    setIsCancelOpen(false);
    setSelectedReservation(null);
  };

  const handleConfirm = () => {
    const index = reservations.findIndex(r => r.id === selectedReservation?.id);
    if (index !== -1) {
      reservations[index].status = 'Confirmed';
      setReservations([...reservations]);
    }
    setIsConfirmOpen(false);
    setSelectedReservation(null);
  };

  const actions = (item: Reservation) => {
    if (item.status === 'Confirmed') {
      return (
        <>
          <Button variant="ghost" size="icon" title="Edit" onClick={() => { setSelectedReservation(item); setMode('edit'); populateForm(item); setIsAddEditOpen(true); }}>
            <PencilIcon className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" title="View">
            <Link href={`/guest-profile`}>
              <EyeIcon className="w-4 h-4" />
            </Link>
          </Button>
          <Button variant="tonal" color='error' size="sm" onClick={() => { setSelectedReservation(item); setIsCancelOpen(true); }}>
            Cancel
          </Button>
        </>
      );
    } else {
      return (
        <Button variant="primary" size="sm" onClick={() => { setSelectedReservation(item); setIsConfirmOpen(true); }}>
          Confirm
        </Button>
      );
    }
  };

  const handleSort = (key: keyof Reservation) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

   const getStatusColor = (status: string) => {
    const statusLower = status.toLowerCase()
    if (statusLower.includes('confirmed') || statusLower.includes('checked-in')) return 'success'
    if (statusLower.includes('pending')) return 'primary'
    if (statusLower.includes('cancelled')) return 'error'
    return 'default'
  }

  return (
    <div className="p-6 space-y-4">
      <SummaryCards reservations={reservations} />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-xl font-semibold">Reservation List</h1>
        <div className="flex items-center space-x-2">
          <Select
            placeholder="Filter by Status"
            startIcon={<FilterIcon className="text-muted-foreground mr-2 w-5 h-5"/>}
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as string)}
            variant='filled'
            options={[
              { value: 'All', label: 'All' },
              { value: 'Confirmed', label: 'Confirmed' },
              { value: 'Pending', label: 'Pending' },
            ]}
            clearable
          />
          <div className="flex-grow w-full">
            <DatePicker variant="filled" id="check-in-date" mode="single" placeholder="Select date..." />
          </div>
          <Button variant="primary" onClick={() => { setMode('add'); resetForm(); setIsAddEditOpen(true); }}>
            Add Booking
          </Button>
        </div>
      </div>
      <Table
        data={filteredData}
        columns={columns}
        actions={actions}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={(itemsPerPage) => setItemsPerPage(itemsPerPage)}
        itemsPerPageOptions={[5, 10, 25]}
        pagination
        searchable
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={handleSort}
      />

      <Dialog
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        title={mode === 'add' ? 'Add Booking' : 'Edit Booking'}
        size={'4xl'}
        actions={
          <>
            {/* <Button variant="outline" onClick={() => setIsAddEditOpen(false)}>Cancel</Button> */}
            {currentStep > 0 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>Previous</Button>
            )}
            {currentStep < 3 ? (
              <Button onClick={() => setCurrentStep(currentStep + 1)}>Next</Button>
            ) : (
              <Button onClick={handleSave}>Save</Button>
            )}
          </>
        }
      >
        <Stepper currentStep={currentStep} steps={['Guest Info', 'Room & Dates', 'Additional Details', 'Summary'] as any} />
        <div className="space-y-4 mt-4">
          {currentStep === 0 && (
            <>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <InputField required placeholder='Guest Name' label="Name" value={guest} onChange={(e) => setGuest(e.target.value)} />
                <InputField placeholder='Guest Age' label="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
                <InputField required placeholder='Guest Phone Number' label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <InputField required placeholder='Guest Email' label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <InputField required placeholder='Guest Nationality' label="Nationality" value={nationality} onChange={(e) => setNationality(e.target.value)} />
                <Select
                  clearable
                  placeholder="Gender"
                  label="Gender"
                  value={gender}
                  onChange={(value) => setGender(value as 'Male' | 'Female')}
                  options={[
                    { value: 'Male', label: 'Male' },
                    { value: 'Female', label: 'Female' },
                  ]}
                  required
                />
                <InputField required placeholder='Guest Passport/ID' label="Passport/ID" value={guestId} onChange={(e) => setGuestId(e.target.value)} />
              </div>
            </>
          )}
          {currentStep === 1 && (
            <>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <Select
                  clearable
                  searchable
                  placeholder="Select Room"
                  label="Room"
                  value={room}
                  onChange={(value) => setRoom(value as string)}
                  options={roomOptions}
                  required
                />
                <InputField
                  placeholder='Number of Guests'
                  label="Number of Guests"
                  type="number"
                  value={numberOfGuests.toString()}
                  onChange={(e) => setNumberOfGuests(parseInt(e.target.value))}
                  required
                />
                <DatePicker
                  id="check-in"
                  label="Check-In Date"
                  mode="single"
                  onChange={(dates) => setCheckInDate(dates.length > 0 ? dates[0] : null)}
                  defaultDate={checkInDate ?? undefined}
                  placeholder="Select check-in date"
                />
                <DatePicker
                  id="check-out"
                  label="Check-Out Date"
                  mode="single"
                  onChange={(dates) => setCheckOutDate(dates.length > 0 ? dates[0] : null)}
                  defaultDate={checkOutDate ?? undefined}
                  placeholder="Select check-out date"
                />
                <InputField required placeholder='Duration' label="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
                <InputField placeholder='Request' label="Request" value={request} onChange={(e) => setRequest(e.target.value)} />
              </div>
            </>
          )}
          {currentStep === 2 && (
            <>
              <Textarea
                required
                label="Note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add any additional notes..."
              />
              <Select
                clearable
                required
                placeholder="Select Status"
                label="Status"
                value={status}
                onChange={(value) => setStatus(value as 'Confirmed' | 'Pending')}
                options={[
                  { value: 'Pending', label: 'Pending' },
                  { value: 'Confirmed', label: 'Confirmed' },
                ]}
              />
            </>
          )}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">Booking Summary</h3>
                <Chip
                  variant="tonal"
                  color={getStatusColor(status)}
                  size="lg"
                >
                  {status}
                </Chip>
              </div>

              {/* Guest Information */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h4 className="text-lg font-semibold mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-primary" />
                  Guest Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Full Name</p>
                      <p className="font-medium">{guest}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-medium">{age} years</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone Number</p>
                      <p className="font-medium">{phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email Address</p>
                      <p className="font-medium">{email}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Flag className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Nationality</p>
                      <p className="font-medium">{nationality}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium">{gender}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 md:col-span-2">
                    <CreditCard className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Passport/ID Number</p>
                      <p className="font-medium font-mono">{guestId}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h4 className="text-lg font-semibold mb-4 flex items-center">
                  <Bed className="w-5 h-5 mr-2 text-primary" />
                  Booking Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Bed className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Room Number</p>
                      <p className="font-medium text-lg">{room}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Number of Guests</p>
                      <p className="font-medium">{numberOfGuests} {Number(numberOfGuests) === 1 ? 'Guest' : 'Guests'}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Check-In Date</p>
                      <p className="font-medium">
                        {checkInDate 
                          ? new Date(checkInDate).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })
                          : 'Not selected'
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Check-Out Date</p>
                      <p className="font-medium">
                        {checkOutDate 
                          ? new Date(checkOutDate).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })
                          : 'Not selected'
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 md:col-span-2">
                    <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Duration of Stay</p>
                      <p className="font-medium">{duration}</p>
                    </div>
                  </div>
                </div>
              </div>

      
            </div>
             )}
              </div>        {/* Additional Information */}
              {(request || note) && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <h4 className="text-lg font-semibold mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Additional Information
                  </h4>
                  <div className="space-y-4">
                    {request && (
                      <div className="flex items-start space-x-3">
                        <MessageSquare className="w-5 h-5 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">Special Requests</p>
                          <p className="font-medium mt-1 bg-muted/30 rounded-md p-3">{request}</p>
                        </div>
                      </div>
                    )}
                    {note && (
                      <div className="flex items-start space-x-3">
                        <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">Internal Notes</p>
                          <p className="font-medium mt-1 bg-muted/30 rounded-md p-3">{note}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
      </Dialog>

      <Dialog
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        title="Cancel Booking"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsCancelOpen(false)}>No</Button>
            <Button variant="destructive" onClick={handleCancel}>Yes, Cancel</Button>
          </>
        }
      >
        <p>Are you sure you want to cancel the booking for {selectedReservation?.guest}?</p>
      </Dialog>

      <Dialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        title="Confirm Booking"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsConfirmOpen(false)}>No</Button>
            <Button onClick={handleConfirm}>Yes, Confirm</Button>
          </>
        }
      >
        <p>Are you sure you want to confirm the booking for {selectedReservation?.guest}?</p>
      </Dialog>
    </div>
  );
}
