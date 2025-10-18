import React, { useState } from "react";
import { Table } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { Chip } from "../ui/chip";

interface Booking {
  id: string;
  guestName: string;
  roomType: string;
  roomNumber: string;
  duration: string;
  checkIn: string;
  checkOut: string;
  status: "Checked-in" | "Checked-out" | "Pending";
}

const bookingsData: Booking[] = [
  { id: "LG-800108", guestName: "Angus Copper", roomType: "Deluxe", roomNumber: "Room 101", duration: "3 nights", checkIn: "June 19, 2028", checkOut: "June 22, 2028", status: "Checked-in" },
  { id: "LG-800109", guestName: "Catherine Lapp", roomType: "Standard", roomNumber: "Room 202", duration: "2 nights", checkIn: "June 19, 2028", checkOut: "June 21, 2028", status: "Checked-out" },
  { id: "LG-800110", guestName: "Edgar Irving", roomType: "Suite", roomNumber: "Room 303", duration: "5 nights", checkIn: "June 19, 2028", checkOut: "June 24, 2028", status: "Pending" },
  { id: "LG-800111", guestName: "Ice B. Holland", roomType: "Standard", roomNumber: "Room 105", duration: "4 nights", checkIn: "June 19, 2028", checkOut: "June 23, 2028", status: "Checked-in" },
  { id: "LG-800112", guestName: "Gertrude Bale", roomType: "Deluxe", roomNumber: "Room 204", duration: "1 night", checkIn: "June 19, 2028", checkOut: "June 20, 2028", status: "Checked-in" },
];

const statusToColor = (status: string) => {
  switch (status) {
    case "Checked-in":
      return "success";
    case "Checked-out":
      return "error";
    case "Pending":
      return "warning";
    default:
      return "default";
  }
};

const BookingList: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<"All" | "Checked-in" | "Checked-out" | "Pending">("All");

  const filteredBookings = bookingsData.filter((booking) => {
    const matchesStatus = statusFilter === "All" || booking.status === statusFilter;
    return matchesStatus;
  });

  const columns = [
    { key: "id" as keyof Booking, label: "Booking ID" },
    { key: "guestName" as keyof Booking, label: "Guest Name" },
    { key: "roomType" as keyof Booking, label: "Room Type" },
    { key: "roomNumber" as keyof Booking, label: "Room Number" },
    { key: "duration" as keyof Booking, label: "Duration" },
    {
      key: "checkIn" as keyof Booking,
      label: "Check-In & Check-Out",
      render: (_: any, row: Booking) => `${row.checkIn} - ${row.checkOut}`,
    },
    {
      key: "status" as keyof Booking,
      label: "Status",
      render: (value: string) => <Chip variant="tonal" color={statusToColor(value)}>{value}</Chip>,
    },
  ];

  const statusSelect = (
    <Select
      size="sm"
      options={[
        { value: "All", label: "All Status" },
        { value: "Checked-in", label: "Checked-in" },
        { value: "Checked-out", label: "Checked-out" },
        { value: "Pending", label: "Pending" },
      ]}
      value={statusFilter}
      onChange={(value) => setStatusFilter(value as any)}
      placeholder="All Status"
    />
  );

  return (
    <div className="">
      <Table
        data={filteredBookings}
        columns={columns}
        title="Booking List"
        searchable={true}
        searchPlaceholder="Search guest, status, etc."
        filters={statusSelect}
      />
    </div>
  );
};

export default BookingList;
