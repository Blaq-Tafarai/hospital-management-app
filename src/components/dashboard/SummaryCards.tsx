import React from "react";
import { ArrowUp, ArrowDown, Calendar, LogIn, LogOut, DollarSign } from "lucide-react";
import { Chip } from "../ui/chip";

interface SummaryCardProps {
  title: string;
  value: string | number;
  change: number;
  changeType: "increase" | "decrease";
  subtitle: string;
  icon?: React.ReactNode;
  bgColor?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, change, changeType, subtitle, icon, bgColor }) => {
  return (
    <div className={`${bgColor ? bgColor : 'card'} flex p-4 rounded-lg flex-col space-y-2 w-full max-w-xs`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">{title}</h3>
          </div>
          <div className="text-2xl font-bold">{value}</div>
        </div>

        {/* icons */}
        <div className="bg-muted p-2 rounded-lg">
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-4 mt-8">
        <Chip color={changeType === "increase" ? "success" : "warning"}>
          {changeType === "increase" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
          {change}%
        </Chip>
        <span className="text-sm">{subtitle}</span>
      </div>
    </div>
  );
};

const SummaryCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <SummaryCard
        title="New Bookings"
        value={840}
        change={8.7}
        changeType="increase"
        subtitle="from last week"
        icon={<Calendar className="w-4 h-4" />}
        bgColor="bg-primary"
      />
      <SummaryCard
        title="Check-in"
        value={231}
        change={3.56}
        changeType="increase"
        subtitle="from last week"
        icon={<LogIn className="w-4 h-4" />}
      />
      <SummaryCard
        title="Check-Out"
        value={124}
        change={10.6}
        changeType="decrease"
        subtitle="from last week"
        icon={<LogOut className="w-4 h-4" />}
      />
      <SummaryCard
        title="Total Revenue"
        value="$123,980"
        change={5.70}
        changeType="increase"
        subtitle="from last week"
        icon={<DollarSign className="w-4 h-4" />}
      />
    </div>
  );
};

export default SummaryCards;
