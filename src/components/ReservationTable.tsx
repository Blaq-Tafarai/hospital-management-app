'use client';

import React from 'react';
import { Table } from './ui/table';
import { Button } from './ui/button';
import { Chip } from './ui/chip';

interface Reservation {
  guestName: string;
  bookingId: string;
  room: string;
  pricePerNight: string;
  duration: string;
  amount: string;
  status: 'Paid' | 'Unpaid';
}

const reservations: Reservation[] = [
  {
    guestName: 'Angus Carter',
    bookingId: 'LG-000108',
    room: 'Deluxe 101',
    pricePerNight: '$150',
    duration: '2 nights',
    amount: '$450',
    status: 'Paid',
  },
  {
    guestName: 'Catherine Cage',
    bookingId: 'LG-000109',
    room: 'Standard 202',
    pricePerNight: '$100',
    duration: '2 nights',
    amount: '$200',
    status: 'Unpaid',
  },
  {
    guestName: 'Edgar Irving',
    bookingId: 'LG-000110',
    room: 'Suite 303',
    pricePerNight: '$250',
    duration: '1 night',
    amount: '$1250',
    status: 'Paid',
  },
  {
    guestName: 'Gertrude Side',
    bookingId: 'LG-000111',
    room: 'Standard 204',
    pricePerNight: '$150',
    duration: '1 night',
    amount: '$150',
    status: 'Paid',
  },
  {
    guestName: 'Gertrude Side',
    bookingId: 'LG-000112',
    room: 'Deluxe 105',
    pricePerNight: '$150',
    duration: '3 nights',
    amount: '$750',
    status: 'Paid',
  },
  {
    guestName: 'Sarah Johnson',
    bookingId: 'LG-000113',
    room: 'Standard 305',
    pricePerNight: '$100',
    duration: '2 nights',
    amount: '$200',
    status: 'Paid',
  },
];

const InvoicePage: React.FC = () => {
  const columns: { key: keyof Reservation; label: string; sortable?: boolean; render?: (value: any) => React.ReactNode }[] = [
    { key: 'guestName', label: 'Guest Name', sortable: true },
    { key: 'bookingId', label: 'Booking ID', sortable: true },
    { key: 'room', label: 'Room', sortable: true },
    { key: 'pricePerNight', label: 'Price per night', sortable: true },
    { key: 'duration', label: 'Duration', sortable: true },
    { key: 'amount', label: 'Amount', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) =>
        value === 'Paid' ? (
          <Chip variant="tonal" color="success" size="sm" rounded="rounded-full">
            Paid
          </Chip>
        ) : (
          <Chip variant="tonal" color="warning" size="sm" rounded="rounded-full">
            Unpaid
          </Chip>
        ),
    },
  ];

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Invoices</h1>
      <Table
        data={reservations}
        columns={columns}
        pagination
        itemsPerPage={5}
        searchable
        searchPlaceholder="Search invoices..."
        actions={(item) => (
          <Button variant="outline" color="primary" size="sm" rounded="none">
            Download
          </Button>
        )}
      />
    </main>
  );
};

export default InvoicePage;
