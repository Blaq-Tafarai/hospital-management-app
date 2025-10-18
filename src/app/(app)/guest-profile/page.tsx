'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import InputField from '@/components/ui/inputField';
import { Table } from '@/components/ui/table';
import { PhoneIcon, MailIcon, AwardIcon, CheckIcon, ArrowLeftIcon, EyeIcon } from 'lucide-react';
import { Chip } from '@/components/ui/chip';
import DatePicker from '@/components/ui/datepicker';
import Link from 'next/link';

const GuestProfilePage = () => {
  const bookings = [
    {
      id: 'LG-B00109',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=80&q=80',
      bookingDate: 'June 09, 2028 9:08 AM',
      roomType: 'Deluxe',
      roomNumber: '101',
      checkIn: 'June 19, 2024 1:45 PM',
      checkOut: 'June 22, 2024 11:45 AM',
      guests: '2 Guests',
      price: 150,
      guestsDetail: '2 Adults',
      requests: 'Late Check-Out',
      duration: '3 nights',
      notes: 'Guest requested extra pillows and towels. Ensure room service is available upon arrival.',
      loyalty: 'Platinum Member',
      amenities: ['Complimentary breakfast', 'Free Wi-Fi', 'Access to gym and pool'],
      extras: 'Airport pickup arranged',
      roomImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
      size: '35 m²',
      beds: '2 Beds',
      bathroom: '1 Bathroom',
      priceSummary: {
        roomAndOffer: 450,
        extras: 0,
        vat: 36,
        cityTax: 49.50,
        total: 535.50
      },
      note: 'Invoice sent to corporate account; payment confirmed by BIG Corporation',
      bookingDateDetail: 'June 17, 2024, 9:46 AM'
    },
    {
      id: 'LG-B00085',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=80&q=80',
      bookingDate: 'March 20, 2028 9:08 AM',
      roomType: 'Suite',
      roomNumber: '305',
      checkIn: 'March 25, 2028 11:45 AM',
      checkOut: 'March 30, 2028 11:45 AM',
      guests: '1 Guest',
      price: 250,
      guestsDetail: '1 Adult',
      requests: 'Early Check-In',
      duration: '5 nights',
      notes: 'VIP guest, prepare champagne on arrival.',
      loyalty: 'Gold Member',
      amenities: ['Complimentary breakfast', 'Free Wi-Fi', 'Spa access'],
      extras: 'Limousine service',
      roomImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
      size: '50 m²',
      beds: '1 King Bed',
      bathroom: '2 Bathrooms',
      priceSummary: {
        roomAndOffer: 1250,
        extras: 200,
        vat: 116,
        cityTax: 145,
        total: 1711
      },
      note: 'Paid via credit card',
      bookingDateDetail: 'March 20, 2028 9:08 AM'
    },
  ];

  const [selectedBooking, setSelectedBooking] = useState(bookings[0]);

  type BookingKey = 'image' | 'id' | 'bookingDate' | 'roomType' | 'roomNumber' | 'checkIn' | 'checkOut' | 'guests';

  const columns: { key: BookingKey; label: string; render?: (value: any) => React.ReactNode }[] = [
    {
      key: 'image',
      label: 'Image',
      render: (value: string) => <img src={value} alt="Room" className="w-20 h-12 rounded object-cover" />,
    },
    { key: 'id', label: 'Booking ID' },
    { key: 'bookingDate', label: 'Booking Date' },
    { key: 'roomType', label: 'Room Type' },
    { key: 'roomNumber', label: 'Room Number' },
    { key: 'checkIn', label: 'Check In' },
    { key: 'checkOut', label: 'Check Out' },
    { key: 'guests', label: 'Guests' },
  ];

  return (
    <main className="space-y-6 p-6">
      <div className="">

        {/* Breadcrumbs can go here if needed */}
        <div className="flex items-center space-x-2">
          <ArrowLeftIcon className='w-4 h-4 hover:text-foreground/70 cursor-pointer' onClick={() => window.history.back()} />
          <Link href="/guests" className="text-sm text-primary hover:text-primary/80">Guests</Link>
          <span className="mx-2">/</span>
          <span className="text-sm">Guest Profile</span>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        {/* Profile Section */}
        <section className="card p-4 col-span-12 md:col-span-6 lg:col-span-3">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Profile</h2>
            <Button variant="ghost" size="icon" aria-label="More options">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h.01M12 12h.01M18 12h.01" />
              </svg>
            </Button>
          </div>

          {/* Profile Picture and Name */}
          <div className="flex items-center space-x-4 mb-6 border-b border-border pb-4">
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              alt="Angus Copper"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div>
              <h3 className="text-xl font-semibold">Angus Copper</h3>
              <p className="text-xs">G011-987654321</p>
            </div>
          </div>

          {/* Contact Information and Personal Details */}
          <div className="space-y-2 mb-6 border-b border-border pb-4">
            <p className="flex items-center space-x-2">
              <PhoneIcon className='w-5 h-5 text-primary bg-primary/10 p-1'/>
              <span>+1 (555) 789-1234</span>
            </p>
            <p className="flex items-center space-x-2">
              <MailIcon className='w-5 h-5 text-primary bg-primary/10 p-1'/>
              <span>angus.copper@example.com</span>
            </p>
          </div>

          {/* Personal Information and Loyalty Program */}
          <div className="mb-6 border-b border-border pb-4">
            <h4 className="font-semibold mb-2">Personal Information</h4>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className='text-xs mb-1'>Date of Birth</p>
                <p className="font-medium">June 15, 1985</p>
              </div>
              <div>
                <p className='text-xs mb-1'>Gender</p>
                <p className="font-medium">Male</p>
              </div>
              <div>
                <p className='text-xs mb-1'>Nationality</p>
                <p className="font-medium">Ghanaian</p>
              </div>
              <div>
                <p className='text-xs mb-1'>Passport No. / ID</p>
                <p className="font-medium">A12345678</p>
              </div>
            </div>
          </div>

          {/* Loyalty Program */}
          <div>
            <h4 className="font-semibold mb-2">Loyalty Program</h4>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-6">
                <div>
                  <p className='text-xs mb-2'>Membership Status</p>
                  <Chip variant="tonal" color="primary" className='text-xs'>Platinum Member</Chip>
                </div>
                <div className="flex justify-between gap-10">
                  <div className='text-nowrap'>
                    <p className='text-xs mb-1'>Points Balance</p>
                    <p className="font-medium">15,000 points</p>
                  </div>
                  <div className='text-nowrap'>
                    <p className='text-xs mb-1'>Tier Level</p>
                    <div className="flex items-center space-x-2">
                      <AwardIcon className='w-4 h-4 inline-block mr-2'/>
                      <p className="font-medium">Elite</p>
                    </div>
                  </div>
                </div>
            </div>
            </div>
          </div>
        </section>

        {/* Booking and Room Info Section */}
        <div className="col-span-12 md:col-span-6 lg:col-span-9">
          {/* Booking Info and Room Info Sections */}
          <div className="grid grid-cols-12 gap-6 card">
            <section className="col-span-12 md:col-span-7 p-4">
              {/* Booking Info */}
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold">Booking Info</h2>
                <Button variant="ghost" size="icon" aria-label="More options">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h.01M12 12h.01M18 12h.01" />
                  </svg>
                </Button>
              </div>

              <div className="mb-4 flex items-center space-x-2">
                <Chip startIcon={<CheckIcon className='w-3 h-3' />} variant="tonal" color="success">
                  Booking Confirmed
                </Chip>
              </div>
              <h3 className="text-base font-bold mb-1">Booking ID: {selectedBooking.id}</h3>
              <p className="text-xs mb-4">{selectedBooking.bookingDateDetail}</p>
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-xs mb-1">Room Type</p>
                  <p className='text-xs'>{selectedBooking.roomType}</p>
                </div>
                <div>
                  <p className="text-xs mb-1">Room Number</p>
                  <p className='text-xs'>{selectedBooking.roomNumber}</p>
                </div>
                <div>
                  <p className="text-xs mb-1">Price</p>
                  <p className='text-xs'>${selectedBooking.price} <span className="text-gray-400">/night</span></p>
                </div>
                <div>
                  <p className="text-xs mb-1">Guests</p>
                  <p className='text-xs'>{selectedBooking.guestsDetail}</p>
                </div>
                <div>
                  <p className="text-xs mb-1">Requests</p>
                  <p className='text-xs'>{selectedBooking.requests}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-xs">Check In</p>
                  <p className='text-xs'>{selectedBooking.checkIn}</p>
                </div>
                <div>
                  <p className="text-xs">Check Out</p>
                  <p className='text-xs'>{selectedBooking.checkOut}</p>
                </div>
                <div>
                  <p className="text-xs">Duration</p>
                  <p className='text-xs'>{selectedBooking.duration}</p>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-xs mb-1">Notes</p>
                <p className="text-xs">{selectedBooking.notes}</p>
              </div>

              <div className="grid grid-cols-3 gap-6 border-t border-border pt-6 mb-6">
                <div>
                  <p className="text-xs mb-1">Loyalty Program</p>
                  <p className="text-xs">{selectedBooking.loyalty}</p>
                </div>
                <div>
                  <p className="text-xs mb-1">Special Amenities</p>
                  <ul className="space-y-1 text-xs text-nowrap">
                    {selectedBooking.amenities.map((amenity, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <CheckIcon className='w-4 h-4 text-primary'/>
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs mb-1">Extras</p>
                  <p className="text-xs">{selectedBooking.extras}</p>
                </div>
              </div>
              <div className="flex space-x-4 justify-end">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="tonal" color="error" size="sm">Cancel Booking</Button>
              </div>
            </section>

            <section className="col-span-12 md:col-span-5 bg-foreground/10 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <h2>Room Info</h2>
                <Button variant="ghost">
                  View Detail
                </Button>
              </div>
              <img
                src={selectedBooking.roomImage}
                alt="Room"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18M10 3v18M14 3v18"></path>
                  </svg>
                  <span>{selectedBooking.size}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18v10H3z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7v10"></path>
                  </svg>
                  <span>{selectedBooking.beds}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"></circle>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 21a6.5 6.5 0 0113 0"></path>
                  </svg>
                  <span>{selectedBooking.bathroom}</span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Price Summary <Chip color="primary">Paid</Chip></h3>
                <div className="grid grid-cols-2 gap-2 mb-10 text-xs">
                  <div>Room and offer</div>
                  <div className="text-right">${selectedBooking.priceSummary.roomAndOffer.toFixed(2)}</div>
                  <div>Extras</div>
                  <div className="text-right">${selectedBooking.priceSummary.extras.toFixed(2)}</div>
                  <div>8% VAT</div>
                  <div className="text-right">${selectedBooking.priceSummary.vat.toFixed(2)}</div>
                  <div>City Tax</div>
                  <div className="text-right">${selectedBooking.priceSummary.cityTax.toFixed(2)}</div>
                  <div className="font-semibold">Total Price</div>
                  <div className="text-right font-semibold">${selectedBooking.priceSummary.total.toFixed(2)}</div>
                </div>
                <div>
                  <p className="text-xs">Note:</p>
                  <p className="text-xs">
                  {selectedBooking.note}
                </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Booking History Section */}
      <section className="card p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Booking History</h2>
          <div className="flex items-center space-x-2">
            <DatePicker id='date' mode='single' placeholder='Select date range' />
          </div>
        </div>
        <Table data={bookings} columns={columns} searchable actions={(item, index) => <Button variant="ghost" size="icon" aria-label="View details" onClick={() => setSelectedBooking(item)}><EyeIcon className="w-4 h-4" /></Button>} />
      </section>
    </main>
  );
};

export default GuestProfilePage;
