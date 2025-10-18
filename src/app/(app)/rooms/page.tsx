'use client';

import React, { useState } from 'react';
import RoomList, { RoomData } from '../../../components/rooms/RoomList';
import RoomDetail from '../../../components/rooms/RoomDetail';
import { Dialog } from '@/components/ui/dialog';
import { Stepper } from '@/components/ui/stepper';
import InputField from '@/components/ui/inputField';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const initialRoomsData: RoomData[] = [
  {
    id: 'standard',
    imageSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
    title: 'Standard',
    size: '25',
    bedType: 'Queen',
    guests: 2,
    description:
      'Comfortable, affordable stay for solo travelers or couples. Queen bed, en-suite bathroom, work desk, essential amenities.',
    availability: '22/30',
    price: '$100',
    status: 'Occupied',
  },
  {
    id: 'deluxe',
    imageSrc: 'https://images.unsplash.com/photo-1560185127-3a4b5c6d7e8f?auto=format&fit=crop&w=400&q=80',
    title: 'Deluxe',
    size: '35',
    bedType: 'King',
    guests: 2,
    description:
      'More space and luxury. King bed, separate seating, larger desk, 55-inch TV, en-suite bathroom with bathtub and shower.',
    availability: '18/25',
    price: '$150',
    status: 'Available',
  },
  {
    id: 'suite',
    imageSrc: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
    title: 'Suite',
    size: '50',
    bedType: 'King',
    guests: 3,
    description:
      'Spacious and private with separate living and sleeping areas. King bed, furnished living room, kitchenette - ideal for extended stays.',
    availability: '8/10',
    price: '$250',
    status: 'Available',
  },
  {
    id: 'family',
    imageSrc: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80',
    title: 'Family',
    size: '45',
    bedType: '2 Queen Beds',
    guests: 4,
    description:
      'Designed for comfort and practicality. Two queen beds, bunk beds accommodate up to 6 guests. En-suite bathroom, seating area, 50-inch TV.',
    availability: '12/15',
    price: '$200',
    status: 'Occupied',
  },
  {
    id: 'single',
    imageSrc: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80',
    title: 'Single',
    size: '20',
    bedType: 'Single Bed',
    guests: 1,
    description:
      'Features a single bed, en-suite bathroom, work desk, and essential amenities for a practical and functional stay.',
    availability: '17/20',
    price: '$70',
    status: 'Available',
  },
  {
    id: 'presidential',
    imageSrc: 'https://images.unsplash.com/photo-1477346611705-65d2fc194d40?auto=format&fit=crop&w=400&q=80',
    title: 'Presidential Suite',
    size: '60',
    bedType: 'King',
    guests: 4,
    description:
      'Luxurious and spacious. King bed, separate living and sleeping areas, 55-inch TV, en-suite bathroom with bathtub and shower, work desk.',
    availability: '3/5',
    price: '$400',
    status: 'Available',
  },
  {
    id: 'twin',
    imageSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80',
    title: 'Twin',
    size: '30',
    bedType: '2 Twin Beds',
    guests: 2,
    description:
      'Designed for comfort and practicality. Two twin beds, bunk beds accommodate up to 4 guests. En-suite bathroom, seating area, 50-inch TV.',
    availability: '10/12',
    price: '$150',
    status: 'Occupied',
  },
  {
    id: 'studio',
    imageSrc: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=400&q=80',
    title: 'Studio',
    size: '20',
    bedType: 'Single Bed',
    guests: 1,
    description:
      'Features a single bed, en-suite bathroom, work desk, and essential amenities for a practical and functional stay.',
    availability: '15/20',
    price: '$50',
    status: 'Available',
  },
  
];

const selectedRoomDetail = {
  imageSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
  title: 'Deluxe Room',
  size: '35',
  bedType: 'King',
  guests: 2,
  price: '$150',
  occupied: '18/25',
  features: [
    'Private balcony (where applicable)',
    'Spacious layout with a modern design',
    'Work desk with ergonomic chair',
    'Large windows offering city or garden views',
  ],
  facilities: [
    'High-speed Wi-Fi',
    'In-room safe',
    'Mini-fridge',
    'Flat-screen TV',
    'Air conditioning',
    'Coffee/tea maker',
  ],
  amenities: [
    'Complimentary bottled water',
    'Luxury toiletries',
    'Coffee and tea making facilities',
    'Hairdryer',
    'Premium bedding and linens',
    'Bathrobe and slippers',
    'Ensuite bathroom with shower and bathtub',
    '24-hour room service',
  ],
};

const RoomsPage: React.FC = () => {
  const [rooms, setRooms] = useState<RoomData[]>(initialRoomsData);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Form states
  const [title, setTitle] = useState('');
  const [size, setSize] = useState('');
  const [bedType, setBedType] = useState('');
  const [guests, setGuests] = useState(1);
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState<'Available' | 'Occupied'>('Available');
  const [features, setFeatures] = useState('');
  const [facilities, setFacilities] = useState('');
  const [amenities, setAmenities] = useState('');

  const selectedRoom = rooms.find(room => room.id === selectedRoomId) || rooms[0];

  const resetForm = () => {
    setTitle('');
    setSize('');
    setBedType('');
    setGuests(1);
    setDescription('');
    setPrice('');
    setStatus('Available');
    setFeatures('');
    setFacilities('');
    setAmenities('');
    setCurrentStep(0);
  };

  const handleSave = () => {
    const newRoom: RoomData = {
      id: Date.now().toString(),
      imageSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80', // default image
      title,
      size,
      bedType,
      guests,
      description,
      availability: '0/1', // default
      price,
      status,
    };
    setRooms([...rooms, newRoom]);
    setIsAddOpen(false);
    resetForm();
  };

  const handleEdit = (id: string, updatedRoom: Partial<RoomData>) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => (room.id === id ? { ...room, ...updatedRoom } : room))
    );
  };

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deleteRoomId, setDeleteRoomId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    setDeleteRoomId(id);
    setIsConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (deleteRoomId) {
      setRooms((prevRooms) => prevRooms.filter((room) => room.id !== deleteRoomId));
      if (selectedRoomId === deleteRoomId) {
        setSelectedRoomId(null);
      }
      setDeleteRoomId(null);
      setIsConfirmOpen(false);
    }
  };

  const cancelDelete = () => {
    setDeleteRoomId(null);
    setIsConfirmOpen(false);
  };

  return (
    <div className="flex space-x-8 p-6">
      <div className="w-1/2 overflow-y-auto h-[178vh]" style={{ scrollbarWidth: 'none' }}>
        <RoomList
          rooms={rooms}
          onSelectRoom={setSelectedRoomId}
          selectedRoomId={selectedRoomId}
          onAddRoom={() => setIsAddOpen(true)}
        />
      </div>
      <div className="w-1/2">
        <RoomDetail
          imageSrc={selectedRoom.imageSrc}
          title={selectedRoom.title}
          size={selectedRoom.size}
          bedType={selectedRoom.bedType}
          guests={selectedRoom.guests}
          occupied={selectedRoom.availability}
          features={selectedRoomDetail.features}
          facilities={selectedRoomDetail.facilities}
          amenities={selectedRoomDetail.amenities}
          price={selectedRoom.price}
          onEdit={() => {
            if (selectedRoomId) {
              const room = rooms.find((r) => r.id === selectedRoomId);
              if (room) {
                setTitle(room.title);
                setSize(room.size);
                setBedType(room.bedType);
                setGuests(room.guests);
                setDescription(room.description);
                setPrice(room.price);
                setStatus(room.status);
                // For simplicity, features, facilities, amenities are empty on edit
                setFeatures('');
                setFacilities('');
                setAmenities('');
                setCurrentStep(0);
                setIsAddOpen(true);
                // selectedRoomId remains for edit
              }
            }
          }}
          onDelete={() => {
            if (selectedRoomId) {
              handleDelete(selectedRoomId);
            }
          }}
        />
      </div>

      <Dialog
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title={selectedRoomId ? "Edit Room" : "Add Room"}
        size="4xl"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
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
        <Stepper currentStep={currentStep} steps={[
          { title: 'Basic Info' },
          { title: 'Features & Facilities' },
          { title: 'Amenities' },
          { title: 'Summary' }
        ]} />
        <div className="space-y-4 mt-4">
          {currentStep === 0 && (
            <>
              <InputField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <InputField label="Size (m²)" value={size} onChange={(e) => setSize(e.target.value)} />
              <InputField label="Bed Type" value={bedType} onChange={(e) => setBedType(e.target.value)} />
              <InputField label="Guests" type="number" value={guests.toString()} onChange={(e) => setGuests(parseInt(e.target.value) || 1)} />
              <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
              <InputField label="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
              <Select
                label="Status"
                value={status}
                onChange={(value) => setStatus(value as 'Available' | 'Occupied')}
                options={[
                  { value: 'Available', label: 'Available' },
                  { value: 'Occupied', label: 'Occupied' },
                ]}
              />
            </>
          )}
          {currentStep === 1 && (
            <>
              <Textarea label="Features (comma separated)" value={features} onChange={(e) => setFeatures(e.target.value)} />
              <Textarea label="Facilities (comma separated)" value={facilities} onChange={(e) => setFacilities(e.target.value)} />
            </>
          )}
          {currentStep === 2 && (
            <>
              <Textarea label="Amenities (comma separated)" value={amenities} onChange={(e) => setAmenities(e.target.value)} />
            </>
          )}
          {currentStep === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div><strong>Title:</strong> {title}</div>
                <div><strong>Size:</strong> {size} m²</div>
                <div><strong>Bed Type:</strong> {bedType}</div>
                <div><strong>Guests:</strong> {guests}</div>
                <div><strong>Description:</strong> {description}</div>
                <div><strong>Price:</strong> {price}</div>
                <div><strong>Status:</strong> {status}</div>
                <div><strong>Features:</strong> {features}</div>
                <div><strong>Facilities:</strong> {facilities}</div>
                <div><strong>Amenities:</strong> {amenities}</div>
              </div>
            </div>
          )}
        </div>
      </Dialog>

      <Dialog
        isOpen={isConfirmOpen}
        onClose={cancelDelete}
        title="Confirm Delete"
        size="sm"
        actions={
          <>
            <Button variant="outline" onClick={cancelDelete}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </>
        }
      >
        <p>Are you sure you want to delete this room? This action cannot be undone.</p>
      </Dialog>
    </div>
  );
};

export default RoomsPage;
