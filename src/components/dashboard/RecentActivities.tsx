import React from "react";
import { CheckCircle, User, Wrench } from "lucide-react";

const RecentActivities: React.FC = () => {
  const activities = [
    {
      time: "10:30 AM",
      description: "Conference Room Setup - Teams sent to Conference Room for 10 AM Meeting",
      icon: <User className="w-5 h-5 text-primary" />,
      highlight: true,
    },
    {
      time: "9:45 AM",
      description: "Guest Check-Out - Guest checked out from room 204",
      icon: <CheckCircle className="w-5 h-5 text-primary" />,
      highlight: true,
    },
    {
      time: "9:15 AM",
      description: "Room Cleaning Completed - Room 101 cleaned and ready",
      icon: <Wrench className="w-5 h-5 text-primary" />,
      highlight: false,
    },
    {
      time: "8:30 AM",
      description: "Maintenance Request Logged - Broken toilet in room 303",
      icon: <Wrench className="w-5 h-5 text-primary" />,
      highlight: false,
    },
    {
      time: "8:00 AM",
      description: "Guest Check-In - Angus Copper completed check-in process and issued room key",
      icon: <User className="w-5 h-5 text-primary" />,
      highlight: false,
    },
  ];

  return (
    <div className="card w-full">
      <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
      <div className="space-y-3">
        {activities.map(({ time, description, icon, highlight }, index) => (
          <div key={index} className="flex items-start gap-4 border-b py-2 border-border hover:bg-muted cursor-pointer">
            <div className="flex-shrink-0">{icon}</div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-primary">{time}</div>
              <div className="text-sm mt-1">{description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;
