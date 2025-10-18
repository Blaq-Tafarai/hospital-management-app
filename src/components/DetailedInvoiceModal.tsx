'use client';

import React, { useState } from 'react';
import { Dialog } from './ui/dialog';
import { Button } from './ui/button';
import { Chip } from './ui/chip';
import { Tabs } from './ui/tabs';
import { Table } from './ui/table';
import {
  CircleDot,
  Download,
  Printer,
  Mail,
  CreditCard,
  Calendar,
  User,
  Phone,
  MapPin,
  FileText,
  DollarSign
} from 'lucide-react';

interface Reservation {
  guestName: string;
  bookingId: string;
  room: string;
  pricePerNight: string;
  duration: string;
  amount: string;
  status: 'Paid' | 'Unpaid';
  bookingDate: string;
  checkInDate?: string;
  checkOutDate?: string;
  guestEmail?: string;
  guestPhone?: string;
  guestAddress?: string;
  paymentMethod?: string;
  transactionId?: string;
}

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  category: 'Room' | 'Service' | 'Food' | 'Other';
}

interface DetailedInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  reservation: Reservation | null;
}

const DetailedInvoiceModal: React.FC<DetailedInvoiceModalProps> = ({ isOpen, onClose, reservation }) => {
  const [additionalCharges, setAdditionalCharges] = useState<LineItem[]>([
    {
      id: '2',
      description: 'Room Service',
      quantity: 2,
      rate: 25.00,
      amount: 50.00,
      category: 'Service'
    },
    {
      id: '3',
      description: 'Mini Bar',
      quantity: 1,
      rate: 35.00,
      amount: 35.00,
      category: 'Food'
    }
  ]);

  if (!reservation) return null;

  const pricePerNight = parseFloat(reservation.pricePerNight.replace('$', ''));
  const nights = parseInt(reservation.duration.split(' ')[0]);
  const roomCharges = pricePerNight * nights;
  
  const additionalTotal = additionalCharges.reduce((sum, item) => sum + item.amount, 0);
  const subtotal = roomCharges + additionalTotal;
  const taxRate = 0.1;
  const tax = subtotal * taxRate;
  const serviceFee = 15.00;
  const total = subtotal + tax + serviceFee;

  const hotelInfo = {
    name: 'Luxury Hotel & Resort',
    address: '123 Main St, City, State 12345',
    phone: '(123) 456-7890',
    email: 'info@luxuryhotel.com',
    website: 'www.luxuryhotel.com',
    taxId: 'TAX-123456789'
  };

  const paymentHistory = [
    {
      date: '2025-10-01',
      description: 'Deposit Payment',
      method: 'Credit Card',
      amount: total * 0.3,
      status: 'Completed'
    },
    {
      date: '2025-10-03',
      description: 'Final Payment',
      method: 'Credit Card',
      amount: total * 0.7,
      status: reservation.status === 'Paid' ? 'Completed' : 'Pending'
    }
  ];

  const tabs = [
    {
      id: 'invoice',
      label: 'Invoice',
      content: (
        <div className="space-y-6">
          {/* Header Section */}
          <div className="grid grid-cols-2 gap-6 border-b pb-6">
            <div>
              <h1 className="text-2xl font-bold text-primary mb-2">{hotelInfo.name}</h1>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {hotelInfo.address}
                </p>
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  {hotelInfo.phone}
                </p>
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  {hotelInfo.email}
                </p>
                <p className="text-xs">Tax ID: {hotelInfo.taxId}</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-3xl font-bold mb-2">INVOICE</h2>
              <div className="space-y-1 text-sm">
                <p><span className="font-semibold">Invoice #:</span> {reservation.bookingId}</p>
                <p><span className="font-semibold">Date:</span> {new Date(reservation.bookingDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p><span className="font-semibold">Due Date:</span> {reservation.checkOutDate ? new Date(reservation.checkOutDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Upon Check-out'}</p>
              </div>
              <div className="mt-3">
                <Chip
                  startIcon={<CircleDot className='w-3 h-3' />}
                  variant="tonal"
                  color={reservation.status === 'Paid' ? 'success' : 'error'}
                  size="sm"
                  rounded="rounded-md"
                >
                  {reservation.status}
                </Chip>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Bill To
              </h3>
              <div className="space-y-1 text-sm">
                <p className="font-medium">{reservation.guestName}</p>
                {reservation.guestEmail && <p className="text-muted-foreground">{reservation.guestEmail}</p>}
                {reservation.guestPhone && <p className="text-muted-foreground">{reservation.guestPhone}</p>}
                {reservation.guestAddress && <p className="text-muted-foreground">{reservation.guestAddress}</p>}
              </div>
            </div>
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Stay Details
              </h3>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Check-in:</span> {reservation.checkInDate ? new Date(reservation.checkInDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}</p>
                <p><span className="font-medium">Check-out:</span> {reservation.checkOutDate ? new Date(reservation.checkOutDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}</p>
                <p><span className="font-medium">Duration:</span> {reservation.duration}</p>
                <p><span className="font-medium">Room:</span> {reservation.room}</p>
              </div>
            </div>
          </div>

          {/* Itemized Charges */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Itemized Charges</h3>
            <div className="border border-border rounded-lg overflow-hidden">
              <Table
                data={[
                  {
                    id: 'room',
                    description: reservation.room,
                    category: 'Room',
                    quantity: nights,
                    rate: reservation.pricePerNight,
                    amount: roomCharges,
                  },
                  ...additionalCharges.map((charge) => ({
                    id: charge.id,
                    description: charge.description,
                    category: charge.category,
                    quantity: charge.quantity,
                    rate: charge.rate,
                    amount: charge.amount,
                  })),
                ]}
                columns={[
                  {
                    key: 'description',
                    label: 'Description',
                    className: 'p-3',
                  },
                  {
                    key: 'category',
                    label: 'Category',
                    className: 'p-3',
                    render: (value: string) => (
                      <Chip variant="tonal" color="primary" size="sm">{value}</Chip>
                    ),
                  },
                  {
                    key: 'quantity',
                    label: 'Qty',
                    className: 'p-3 text-right',
                    align: 'right',
                  },
                  {
                    key: 'rate',
                    label: 'Rate',
                    className: 'p-3 text-right',
                    align: 'right',
                    format: (value: number | string) => typeof value === 'number' ? `$${value.toFixed(2)}` : value,
                  },
                  {
                    key: 'amount',
                    label: 'Amount',
                    className: 'p-3 text-right font-semibold',
                    align: 'right',
                    format: (value: number) => `$${value.toFixed(2)}`,
                  },
                ]}
                className="w-full"
              />
            </div>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-80 space-y-3 bg-muted/30 rounded-lg p-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax ({(taxRate * 100).toFixed(0)}%):</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Service Fee:</span>
                <span className="font-semibold">${serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-3">
                <span>Total:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer Notes */}
          <div className="border-t pt-4 text-sm text-muted-foreground">
            <p className="mb-2"><span className="font-semibold">Payment Terms:</span> Payment is due upon check-out unless other arrangements have been made.</p>
            <p><span className="font-semibold">Cancellation Policy:</span> Cancellations must be made 48 hours prior to check-in for a full refund.</p>
          </div>
        </div>
      )
    },
    {
      id: 'payment',
      label: 'Payment Details',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Payment Summary */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Payment Summary
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Amount:</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount Paid:</span>
                  <span className="font-semibold text-green-600">
                    ${reservation.status === 'Paid' ? total.toFixed(2) : (total * 0.3).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-3">
                  <span className="font-semibold">Balance Due:</span>
                  <span className="font-bold text-lg text-primary">
                    ${reservation.status === 'Paid' ? '0.00' : (total * 0.7).toFixed(2)}
                  </span>
                </div>
              </div>
              {reservation.status === 'Unpaid' && (
                <Button className="w-full mt-6">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Pay Balance
                </Button>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Payment Method
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Method:</span>
                  <span className="font-semibold">{reservation.paymentMethod || 'Credit Card'}</span>
                </div>
                {reservation.transactionId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transaction ID:</span>
                    <span className="font-semibold font-mono text-sm">{reservation.transactionId}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Date:</span>
                  <span className="font-semibold">
                    {new Date(reservation.bookingDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Refund Policy */}
          <div className="bg-muted/30 rounded-lg p-6">
            <h3 className="font-semibold mb-3 flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Refund & Cancellation Policy
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Full refund available for cancellations made 48+ hours before check-in</li>
              <li>• 50% refund for cancellations made 24-48 hours before check-in</li>
              <li>• No refund for cancellations made less than 24 hours before check-in</li>
              <li>• Refunds are processed within 5-7 business days</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'history',
      label: 'Transaction History',
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Transaction History</h3>
          <div className="space-y-3">
            {paymentHistory.map((transaction, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <DollarSign className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-semibold">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-muted-foreground">Method: {transaction.method}</span>
                      <Chip
                        variant="tonal"
                        color={transaction.status === 'Completed' ? 'success' : 'primary'}
                        size="sm"
                      >
                        {transaction.status}
                      </Chip>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold">${transaction.amount.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert('Downloading invoice as PDF...');
  };

  const handleEmail = () => {
    alert(`Sending invoice to ${reservation.guestEmail || 'guest email'}...`);
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="" size="4xl" >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center border-b pb-4">
          <h2 className="text-2xl font-bold">Invoice Details</h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm" onClick={handleEmail}>
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>
        </div>

        <Tabs tabs={tabs} variant='filled' />
      </div>
    </Dialog>
  );
};

export default DetailedInvoiceModal;