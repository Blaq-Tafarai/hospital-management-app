import { CheckCircle, CheckCircle2Icon } from 'lucide-react';
import React from 'react';

interface FacilityListProps {
  facilities: string[];
}

const FacilityList: React.FC<FacilityListProps> = ({ facilities }) => {
  return (
    <ul className="list-disc list-inside grid grid-cols-3 gap-2">
      {facilities.map((facility, index) => (
        <li key={index} className="flex items-center text-nowrap text-sm">
          <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
          {facility}
        </li>
      ))}
    </ul>
  );
};

export default FacilityList;
