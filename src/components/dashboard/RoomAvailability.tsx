import React from "react";

const RoomAvailability: React.FC = () => {
  return (
    <div className="card w-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Room Availability</h3>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">...</button>
      </div>

      <div className="mt-6 flex space-x-2 h-12 rounded-lg overflow-hidden bg-transparent">
        <div className="bg-primary w-3/5"></div>
        <div className="bg-yellow-400 w-1/5"></div>
        <div className="bg-green-400 w-1/10"></div>
        <div className="bg-red-600 w-1/10"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="flex items-center gap-4">
          <div className="w-1 h-10 bg-primary"></div>
          <div>
            <div className="text-sm">Occupied</div>
            <div className="text-2xl font-bold">286</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-1 h-10 bg-yellow-400"></div>
          <div>
            <div className="text-sm">Reserved</div>
            <div className="text-2xl font-bold">87</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-1 h-10 bg-green-400"></div>
          <div>
            <div className="text-sm">Available</div>
            <div className="text-2xl font-bold">32</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-1 h-10 bg-red-600"></div>
          <div>
            <div className="text-sm">Not Ready</div>
            <div className="text-2xl font-bold">13</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomAvailability;
