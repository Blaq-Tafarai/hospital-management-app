import React from 'react';
import FeatureList from './FeatureList';
import FacilityList from './FacilityList';
import AmenityList from './AmenityList';
import { useState } from 'react';
import { Chip } from '@/components/ui/chip';
import { Button } from '@/components/ui/button';

interface RoomDetailProps {
  imageSrc: string;
  title: string;
  price: string;
  size: string;
  bedType: string;
  guests: number;
  occupied: string;
  availability?: string;
  description?: string;
  features: string[];
  facilities: string[];
  amenities: string[];
  sideImages?: string[];
  onEdit?: () => void;
  onDelete?: () => void;
}

const RoomDetail: React.FC<RoomDetailProps> = ({
  imageSrc,
  title,
  price,
  size,
  bedType,
  guests,
  occupied,
  availability = "Available",
  description = "Upgrade to our Deluxe Rooms for added space and luxury. With a king-size bed, separate seating area, larger work desk, and a 55-inch flat-screen TV, these rooms are perfect for those who want to unwind in style. The en-suite bathroom boasts a bathtub and shower, ensuring maximum comfort during your stay.",
  features,
  facilities,
  amenities,
  sideImages = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=80&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=80&q=80",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=80&q=80"
  ],
  onEdit,
  onDelete,
}) => {
  const [mainImage, setMainImage] = useState(imageSrc);

  const IconSize = () => (
    <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18M10 3v18M14 3v18"></path>
    </svg>
  );

  const IconBed = () => (
    <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18v10H3z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7v10"></path>
    </svg>
  );

  const IconGuests = () => (
    <svg className="w-5 h-5 inline-block mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"></circle>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 21a6.5 6.5 0 0113 0"></path>
    </svg>
  );

  return (
    <div className="p-6 card">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-2xl font-bold">Room Details</h2>
        </div>
        <div className="flex items-center space-x-2">
          <button onClick={onDelete} className="bg-red-600 text-white text-xs px-3 py-1 rounded cursor-pointer hover:bg-red-700/90">Delete</button>
          <button onClick={onEdit} className="bg-primary text-white text-xs px-3 py-1 rounded cursor-pointer hover:bg-primary/90">Edit</button>
        </div>
      </div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <div className="flex items-center space-x-6">
            <h1 className="text-3xl font-bold">{title}</h1>
            <Chip variant="tonal" color="success" size="sm">{availability}</Chip>
          </div>

          <div className='mt-2'>
            <p className="text-sm mb-4">Price: <span className="font-bold text-2xl">{price}</span>/night</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-2">
          <img src={mainImage} alt={title} className="w-[480px] h-[385px] rounded-lg object-cover" />
        </div>
        <div className="flex flex-col space-y-4">
          {sideImages.length > 0 && (
            <div className="flex flex-col space-y-4">
              {sideImages.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`${title} side ${idx + 1}`}
                  className="w-full h-24 rounded-lg object-cover cursor-pointer"
                  onClick={() => setMainImage(src)}
                />
              ))}
            </div>
          )}
          <Button variant="primary" size="lg" onClick={() => setMainImage(imageSrc)}>VIEW ALL</Button>
        </div>
      </div>
      <div className="flex space-x-8 mt-6">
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
      <p className="mt-6 text-sm max-w-3xl">{description}</p>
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
