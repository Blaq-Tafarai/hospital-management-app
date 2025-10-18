"use client";

import SummaryCards from "@/components/dashboard/SummaryCards";
import RoomAvailability from "@/components/dashboard/RoomAvailability";
import RevenueChart from "@/components/dashboard/RevenueChart";
import OverallRating from "@/components/dashboard/OverallRating";
import Tasks from "@/components/dashboard/Tasks";
import BookingList from "@/components/dashboard/BookingList";
import RecentActivities from "@/components/dashboard/RecentActivities";
import ReservationChart from "@/components/dashboard/ReservationChart";
import BookingByPlatformChart from "@/components/dashboard/BookingByPlatformChart";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      <div className="md:col-span-1 lg:col-span-3 space-y-8 ">
        {/* Top Summary Cards */}
        <SummaryCards />

        {/* Middle Section: Room Availability, Revenue Chart, Booking By Platform */}
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
            <div>
              <RoomAvailability />
            </div>
            <div className="lg:col-span-2 md:col-span-1">
              <RevenueChart />
            </div>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
            <div className="md:col-span-1 lg:col-span-2">
              <ReservationChart />
            </div>
            <div>
              <BookingByPlatformChart />
            </div>
          </div>
        </div>

        <div>
          <BookingList />
        </div>
      </div>

      {/* Bottom Section: Reservation Chart, Tasks, Booking List, Recent Activities */}
      <div className="grid grid-cols-1 gap-6">
        <OverallRating />
        <Tasks />
        <RecentActivities />
      </div>
    </div>
  );
}
