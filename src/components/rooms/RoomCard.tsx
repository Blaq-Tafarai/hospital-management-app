import React from 'react';
import { Chip } from '@/components/ui/chip';

interface RoomCardProps {
  imageSrc: string;
  title: string;
  size: string;
  bedType: string;
  guests: number;
  description: string;
  availability: string;
  price: string;
  status: 'Available' | 'Occupied';
  isActive?: boolean;
}

const SizeIcon = () => (
  <svg className="w-4 h-4 inline-block mr-1 mb-1 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
  </svg>
);

const BedIcon = () => (
  <svg className="w-4 h-4 inline-block mr-1 mb-1 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12h20M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"></path>
    <path d="M7 12V7a5 5 0 0 1 10 0v5"></path>
  </svg>
);

const GuestsIcon = () => (
  <svg className="w-4 h-4 inline-block mr-1 mb-1 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="7" r="4"></circle>
    <path d="M5.5 21a7.5 7.5 0 0 1 13 0"></path>
  </svg>
);

const statusColors = {
  Available: 'success',
  Occupied: 'warning',
  Maintenance: 'error',
};

const RoomCard: React.FC<RoomCardProps> = ({
  imageSrc,
  title,
  size,
  bedType,
  guests,
  description,
  availability,
  price,
  status,
  isActive = false,
}) => {
  return (
    <div className={`flex card p-4 mb-4 ${isActive ? 'ring-2 ring-primary' : ''}`}>
      <img src={imageSrc} alt={title} className="w-38 h-44 rounded-lg object-cover" />
      <div className="ml-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <div className="flex items-center space-x-2">
            <Chip variant="tonal" color={statusColors[status] as "success" | "warning" | "error"}>{status}</Chip>
          </div>
        </div>
        <div className="text-sm space-x-6">
          <span><SizeIcon />{size}</span>
          <span><BedIcon />{bedType} Bed</span>
          <span><GuestsIcon />{guests} guests</span>
        </div>
        <p className="text-sm mt-2 flex-grow">{description}</p>
        <div className="flex justify-between items-center mt-4 text-sm">
          <div>Availability: {availability} Rooms</div>
          <div className="font-bold text-lg">{price}<span className="text-xs font-normal">/night</span></div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
