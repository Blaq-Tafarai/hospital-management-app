import React, { useState, useMemo } from 'react';
import RoomCard from './RoomCard';
import { Select } from '@/components/ui/select';
import InputField from '@/components/ui/inputField';
import { Button } from '@/components/ui/button';
import { PlusIcon, HomeIcon, Search, Filter } from 'lucide-react';

export interface RoomData {
  id: string;
  imageSrc: string;
  title: string;
  size: string;
  bedType: string;
  guests: number;
  description: string;
  availability: string;
  price: string;
  status: 'Available' | 'Occupied';
}

interface RoomListProps {
  rooms: RoomData[];
  onSelectRoom: (id: string) => void;
  selectedRoomId: string | null;
  onAddRoom?: () => void;
}

const RoomList: React.FC<RoomListProps> = ({ rooms, onSelectRoom, selectedRoomId, onAddRoom }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('Popular');

  // Filter rooms by search term (case insensitive, match title, bedType, or guests)
  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const search = searchTerm.toLowerCase();
      return (
        room.title.toLowerCase().includes(search) ||
        room.bedType.toLowerCase().includes(search) ||
        room.guests.toString().includes(search)
      );
    });
  }, [rooms, searchTerm]);

  // Sort rooms based on sortOption
  const sortedRooms = useMemo(() => {
    const roomsCopy = [...filteredRooms];
    switch (sortOption) {
      case 'Price':
        return roomsCopy.sort((a, b) => {
          // Remove $ and parse price as number
          const priceA = parseFloat(a.price.replace(/[^0-9.]/g, ''));
          const priceB = parseFloat(b.price.replace(/[^0-9.]/g, ''));
          return priceA - priceB;
        });
      case 'Size':
        return roomsCopy.sort((a, b) => {
          // Remove m² and parse size as number
          const sizeA = parseFloat(a.size.replace(/[^0-9.]/g, ''));
          const sizeB = parseFloat(b.size.replace(/[^0-9.]/g, ''));
          return sizeA - sizeB;
        });
      case 'Popular':
      default:
        return roomsCopy; // No sorting for popular (default order)
    }
  }, [filteredRooms, sortOption]);

  return (
    <div className="p-4 border rounded-lg border-border">
      <div className="flex justify-between items-center mb-4 gap-4">
        <InputField
        startIcon={<Search className="w-4 h-4" />}
          type="text"
          placeholder="Search rooms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Select
          startIcon={<Filter className="w-4 h-4" />}
          value={sortOption}
          clearable
          onChange={(value) => setSortOption(value as string)}
          options={[
            { value: 'Popular', label: 'Popular' },
            { value: 'Price', label: 'Price' },
            { value: 'Size', label: 'Size' },
          ]}
        />
        <Button variant="primary" onClick={onAddRoom}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Room
        </Button>
      </div>
      <div>
        {sortedRooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <HomeIcon className="w-12 h-12 mb-4" />
            <p>No rooms found</p>
          </div>
        ) : (
          sortedRooms.map((room) => (
            <div key={room.id} onClick={() => onSelectRoom(room.id)} className="cursor-pointer">
              <RoomCard
                {...room}
                isActive={room.id === selectedRoomId}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RoomList;
