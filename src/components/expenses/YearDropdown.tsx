import React from 'react';
import { Dropdown } from '@/components/ui/dropdown';

interface YearDropdownProps {
  year: string;
  onChange: (year: string) => void;
  years: string[];
}

export const YearDropdown: React.FC<YearDropdownProps> = ({ year, onChange, years }) => {
  const options = years.map(y => ({ value: y, label: y }));

  return (
    <div className="w-48">
      <Dropdown
        label="Select Year"
        options={options}
        value={year}
        onChange={onChange}
        size="md"
      />
    </div>
  );
};
