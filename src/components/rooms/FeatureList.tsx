import { CheckCircle2Icon } from 'lucide-react';
import React from 'react';

interface FeatureListProps {
  features: string[];
}

const FeatureList: React.FC<FeatureListProps> = ({ features }) => {
  return (
    <ul className="list-disc list-inside grid grid-cols-2 gap-2">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center tracking-tight text-sm">
          <div className='bg-primary/10 rounded-lg p-1 items-center mr-2 flex-shrink-0'>
            <CheckCircle2Icon className="w-4 h-4 text-primary" />
          </div>
          {feature}
        </li>
      ))}
    </ul>
  );
};

export default FeatureList;
