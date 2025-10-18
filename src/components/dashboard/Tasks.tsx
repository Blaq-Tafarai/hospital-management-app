import React from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

interface Task {
  date: string;
  description: string;
  highlight?: boolean;
}

const tasks: Task[] = [
  { date: "June 19, 2028", description: "Set Up Conference Room B for 10 AM Meeting", highlight: true },
  { date: "June 19, 2028", description: "Restock Housekeeping Supplies on 3rd Floor", highlight: true },
  { date: "June 20, 2028", description: "Inspect and Clean the Pool Area" },
  { date: "June 20, 2028", description: "Check-In Assistance During Peak Hours (4 PM - 6 PM)" },
];

const Tasks: React.FC = () => {
  return (
    <div className="card w-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Tasks</h3>
        <Button variant="primary">
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <div className="space-y-4">
        {tasks.map(({ date, description, highlight }, index) => (
          <div key={index} className={`p-3 rounded ${highlight ? "bg-primary/10" : "bg-muted"}`}>
            <div className="text-xs font-semibold text-primary">{date}</div>
            <div className="text-sm">{description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
