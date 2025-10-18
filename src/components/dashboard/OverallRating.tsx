import React from "react";

const OverallRating: React.FC = () => {
  const ratings = [
    { label: "Facilities", value: 4.4 },
    { label: "Cleanliness", value: 4.7 },
    { label: "Services", value: 4.5 },
    { label: "Comfort", value: 4.8 },
    { label: "Location", value: 4.5 },
  ];

  return (
    <div className="card w-full">
      <h3 className="text-lg font-semibold mb-4">Overall Rating</h3>
      <div className="flex items-center space-x-4 mb-4">
        <div className="text-4xl font-bold bg-primary text-white p-2 flex items-center justify-center rounded-lg">4.6</div>
        <div>
          <div className="text-sm font-medium">Impressive</div>
          <div className="text-xs">from 2546 reviews</div>
        </div>
      </div>
      <div className="space-y-3">
        {ratings.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <div className="text-sm">{label}</div>
            <div className="flex items-center space-x-2">
              <div className="text-sm font-semibold">{value.toFixed(1)}</div>
              <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-2 bg-primary rounded-full"
                  style={{ width: `${(value / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverallRating;
