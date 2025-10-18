import React from 'react';
import FeatureList from './FeatureList';
import FacilityList from './FacilityList';
import AmenityList from './AmenityList';

interface RoomDetailProps {
  imageSrc: string;
  title: string;
  size: string;
  bedType: string;
  guests: number;
  occupied: string; // e.g. "18/25"
  availability?: string; // e.g. "Available"
  description?: string;
  features: string[];
  facilities: string[];
  amenities: string[];
  sideImages?: string[]; // additional smaller images on right side
}

const IconSize = () => (
  <svg className="w-5 h-5 inline-block mr-1 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18M10 3v18M14 3v18"></path>
  </svg>
);

const IconBed = () => (
  <svg className="w-5 h-5 inline-block mr-1 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18v10H3z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7v10"></path>
  </svg>
);

const IconGuests = () => (
  <svg className="w-5 h-5 inline-block mr-1 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"></circle>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 21a6.5 6.5 0 0113 0"></path>
  </svg>
);

const RoomDetail: React.FC<RoomDetailProps> = ({
  imageSrc,
  title,
  size,
  bedType,
  guests,
  occupied,
  availability = "Available",
  description = "Upgrade to our Deluxe Rooms for added space and luxury. With a king-size bed, separate seating area, larger work desk, and a 55-inch flat-screen TV, these rooms are perfect for those who want to unwind in style. The en-suite bathroom boasts a bathtub and shower, ensuring maximum comfort during your stay.",
  features,
  facilities,
  amenities,
  sideImages = [],
}) => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="flex items-center space-x-2">
          <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded">{availability}</span>
          <button className="border border-gray-300 rounded px-3 py-1 hover:bg-gray-100">Edit</button>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-4">Occupied: {occupied} Rooms</p>
      <div className="flex space-x-6">
        <div className="flex-shrink-0">
          <img src={imageSrc} alt={title} className="w-[480px] h-[320px] rounded-lg object-cover" />
        </div>
        <div className="flex flex-col space-y-4">
          {sideImages.length > 0 && (
            <div className="flex flex-col space-y-4">
              {sideImages.map((src, idx) => (
                <img key={idx} src={src} alt={`${title} side ${idx + 1}`} className="w-24 h-24 rounded-lg object-cover" />
              ))}
            </div>
          )}
          <button className="bg-green-300 text-gray-800 px-3 py-1 rounded self-start hover:bg-green-400">View All</button>
        </div>
      </div>
      <div className="flex space-x-8 mt-6 text-gray-700">
        <div className="flex items-center space-x-2">
          <IconSize />
          <span>{size} m²</span>
        </div>
        <div className="flex items-center space-x-2">
          <IconBed />
          <span>{bedType} Bed</span>
        </div>
        <div className="flex items-center space-x-2">
          <IconGuests />
          <span>{guests} guests</span>
        </div>
      </div>
      <p className="mt-6 text-gray-600 max-w-3xl">{description}</p>
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Features</h3>
        <FeatureList features={features} />
      </div>
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Facilities</h3>
        <FacilityList facilities={facilities} />
      </div>
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Amenities</h3>
        <AmenityList amenities={amenities} />
      </div>
    </div>
  );
};

export default RoomDetail;
