import React from 'react';
import { CheckCircle2Icon } from 'lucide-react';

interface AmenityListProps {
  amenities: string[];
}

const AmenityList: React.FC<AmenityListProps> = ({ amenities }) => {
  return (
    <ul className="list-disc list-inside grid grid-cols-2 gap-6">
      {amenities.map((amenity, index) => (
        <li key={index} className="flex items-center tracking-tight text-sm">
          <div className='bg-primary/10 rounded-lg p-1 items-center mr-2 flex-shrink-0'>
            <CheckCircle2Icon className="w-4 h-4 text-primary" />
          </div>
          {amenity}
        </li>
      ))}
    </ul>
  );
};

export default AmenityList;
