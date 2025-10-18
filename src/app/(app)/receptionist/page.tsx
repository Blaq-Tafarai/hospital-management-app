"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Table } from "@/components/ui/table";
import {
  UserCheck,
  UserX,
  Calendar,
  Bell,
  Phone,
  Clock,
  Users,
  Home,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Wifi,
  Car,
  Coffee,
  MapPin,
  Thermometer,
  Droplets,
  CalendarDays,
  Settings,
  HeadphonesIcon
} from "lucide-react";
import { Chip } from "@/components/ui/chip";

interface Guest {
  id: string;
  name: string;
  room: string;
  status: "checked-in" | "checked-out" | "arriving" | "departing";
  time: string;
  specialRequests?: string;
}

interface RoomStatus {
  number: string;
  type: string;
  status: "available" | "occupied" | "cleaning" | "maintenance";
  guest?: string;
}

interface Booking {
  id: string;
  guestName: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: "confirmed" | "pending" | "cancelled";
  total: number;
}

export default function ReceptionistDashboard() {
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState({ temp: 22, condition: "Sunny" });
  const [activeModal, setActiveModal] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const receptionistName = "Maria";
  const greeting = currentTime.getHours() < 12 ? "Good Morning" : currentTime.getHours() < 18 ? "Good Afternoon" : "Good Evening";

  // Mock data for receptionist dashboard
  const todaysGuests: Guest[] = [
    { id: "1", name: "John Smith", room: "101", status: "arriving", time: "2:00 PM", specialRequests: "Late check-in, needs parking" },
    { id: "2", name: "Sarah Johnson", room: "205", status: "departing", time: "11:00 AM" },
    { id: "3", name: "Mike Davis", room: "312", status: "checked-in", time: "8:30 AM" },
    { id: "4", name: "Emma Wilson", room: "108", status: "checked-in", time: "9:15 AM", specialRequests: "Extra towels requested" },
  ];

  const todaysBookings: Booking[] = [
    { id: "B001", guestName: "John Smith", room: "101", checkIn: "2024-01-15", checkOut: "2024-01-18", status: "confirmed", total: 450 },
    { id: "B002", guestName: "Sarah Johnson", room: "205", checkIn: "2024-01-10", checkOut: "2024-01-15", status: "confirmed", total: 625 },
    { id: "B003", guestName: "Mike Davis", room: "312", checkIn: "2024-01-12", checkOut: "2024-01-16", status: "confirmed", total: 520 },
    { id: "B004", guestName: "Emma Wilson", room: "108", checkIn: "2024-01-14", checkOut: "2024-01-17", status: "pending", total: 390 },
    { id: "B005", guestName: "David Brown", room: "203", checkIn: "2024-01-16", checkOut: "2024-01-20", status: "confirmed", total: 680 },
  ];

  const roomStatuses: RoomStatus[] = [
    { number: "101", type: "Deluxe", status: "available" },
    { number: "102", type: "Standard", status: "occupied", guest: "John Smith" },
    { number: "103", type: "Suite", status: "cleaning" },
    { number: "104", type: "Standard", status: "maintenance" },
    { number: "105", type: "Deluxe", status: "occupied", guest: "Sarah Johnson" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "success";
      case "occupied": return "primary";
      case "cleaning": return "warning";
      case "maintenance": return "error";
      default: return "default";
    }
  };

  const getGuestStatusIcon = (status: string) => {
    switch (status) {
      case "arriving": return <UserCheck className="w-4 h-4 text-green-500" />;
      case "departing": return <UserX className="w-4 h-4 text-orange-500" />;
      case "checked-in": return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case "checked-out": return <XCircle className="w-4 h-4 text-gray-500" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {greeting}, {receptionistName}!
            </h1>
            <p className="text-muted-foreground text-lg">
              Front Desk Dashboard • {currentTime.toLocaleDateString()}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4" />
                {weather.temp}°C • {weather.condition}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 my-6 lg:my-0">
            <Button
              onClick={() => router.push('/reservation')}
            >
              <CalendarDays className="w-4 h-4 mr-2" />
              View Reservations
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/rooms')}
            >
              <Settings className="w-4 h-4 mr-2" />
              Room Management
            </Button>
            <Button
              variant="outline"
              className="border-primary/20 hover:border-primary/40 hover:bg-primary/5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => router.push('/house-keeping')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Housekeeping
            </Button>
            <Button
              variant="outline"
              className="border-primary/20 hover:border-primary/40 hover:bg-primary/5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => router.push('/concierge')}
            >
              <HeadphonesIcon className="w-4 h-4 mr-2" />
              Guest Services
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-green-500/10 to-green-500/5 backdrop-blur-sm border border-green-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Today's Arrivals</p>
              <p className="text-3xl font-bold text-green-500">8</p>
            </div>
            <UserCheck className="w-8 h-8 text-green-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">3 VIP guests expected</div>
        </div>

        <div className="bg-gradient-to-r from-orange-500/10 to-orange-500/5 backdrop-blur-sm border border-orange-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Today's Departures</p>
              <p className="text-3xl font-bold text-orange-500">12</p>
            </div>
            <UserX className="w-8 h-8 text-orange-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">2 late check-outs</div>
        </div>

        <div className="bg-gradient-to-r from-blue-500/10 to-blue-500/5 backdrop-blur-sm border border-blue-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Occupied Rooms</p>
              <p className="text-3xl font-bold text-blue-500">156</p>
            </div>
            <Home className="w-8 h-8 text-blue-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">94% occupancy rate</div>
        </div>

        <div className="bg-gradient-to-r from-purple-500/10 to-purple-500/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Issues</p>
              <p className="text-3xl font-bold text-purple-500">3</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-purple-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">1 maintenance, 2 guest requests</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="xl:col-span-8 space-y-6">
          {/* Today's Bookings */}
          <Table
            className="text-nowrap"
            data={todaysBookings}
            columns={[
              { key: 'id', label: 'Booking ID', sortable: true },
              { key: 'guestName', label: 'Guest Name', sortable: true },
              { key: 'room', label: 'Room', sortable: true },
              { key: 'checkIn', label: 'Check-In', sortable: true },
              { key: 'checkOut', label: 'Check-Out', sortable: true },
              {
                key: 'status',
                label: 'Status',
                sortable: true,
                render: (value) => (
                  <Chip variant="tonal" color={value === 'confirmed' ? 'success' : value === 'pending' ? 'warning' : 'error'}>
                    {value}
                  </Chip>
                )
              },
              {
                key: 'total',
                label: 'Total ($)',
                sortable: true,
                format: (value) => `$${value}`
              }
            ]}
            title="Today's Bookings"
            searchable={true}
            searchPlaceholder="Search bookings..."
            pagination={false}
            itemsPerPage={5}
            hoverable={true}
          />

          {/* Room Status Grid */}
          <div className="card transition-all duration-300">
            <div className="md:flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold mb-4 md:mb-0">Room Status Overview</h2>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  Available
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  Occupied
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  Cleaning
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  Maintenance
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {roomStatuses.map((room) => (
                <div 
                  key={room.number} 
                  className="bg-background rounded-lg p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  {/* Room number and status in clean layout */}
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-semibold">#{room.number}</span>
                    <Badge 
                      color={getStatusColor(room.status)} 
                      className="text-xs font-medium px-2 py-1 rounded-md"
                    >
                      {room.status}
                    </Badge>
                  </div>
                  
                  {/* Room type */}
                  <div className="text-xs mb-1">{room.type}</div>
                  
                  {/* Guest name with subtle styling */}
                  {room.guest && (
                    <div className="text-xs text-primary font-medium mt-2 pt-2 border-t border-border">
                      {room.guest}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="xl:col-span-4 space-y-6">
          {/* Quick Services */}
          <div className="card transition-all duration-300">
            <h3 className="text-lg font-bold mb-4">Quick Services</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="sm"
                className="h-auto p-3 flex flex-col items-center gap-2"
                onClick={() => setActiveModal('wifi')}
              >
                <Wifi className="w-5 h-5" />
                <span className="text-xs">WiFi Password</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-auto p-3 flex flex-col items-center gap-2"
                onClick={() => setActiveModal('parking')}
              >
                <Car className="w-5 h-5" />
                <span className="text-xs">Parking</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-auto p-3 flex flex-col items-center gap-2"
                onClick={() => setActiveModal('room-service')}
              >
                <Coffee className="w-5 h-5" />
                <span className="text-xs">Room Service</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-auto p-3 flex flex-col items-center gap-2"
                onClick={() => setActiveModal('local-guide')}
              >
                <MapPin className="w-5 h-5" />
                <span className="text-xs">Local Guide</span>
              </Button>
            </div>
          </div>

          {/* Active Alerts */}
          <div className="card transition-all duration-300">
            <h3 className="text-lg font-bold mb-4">Active Alerts</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                <div>
                  <div className="font-medium text-red-700 dark:text-red-400">Maintenance Required</div>
                  <div className="text-sm text-red-600 dark:text-red-500">Room 204 - Broken shower</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                <Bell className="w-5 h-5 text-orange-500 mt-0.5" />
                <div>
                  <div className="font-medium text-orange-700 dark:text-orange-400">Guest Request</div>
                  <div className="text-sm text-orange-600 dark:text-orange-500">Room 108 - Extra pillows</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <Users className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <div className="font-medium text-blue-700 dark:text-blue-400">VIP Arrival</div>
                  <div className="text-sm text-blue-600 dark:text-blue-500">Mr. Johnson arriving at 3:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="card transition-all duration-300">
            <h3 className="text-lg font-bold mb-4">Today's Schedule</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Staff Meeting</div>
                  <div className="text-xs text-muted-foreground">9:00 AM - 9:30 AM</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">VIP Check-in</div>
                  <div className="text-xs text-muted-foreground">2:00 PM - 3:00 PM</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Shift Handover</div>
                  <div className="text-xs text-muted-foreground">6:00 PM - 7:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Modals */}
      <Dialog
        isOpen={activeModal === 'wifi'}
        onClose={() => setActiveModal(null)}
        title="WiFi Information"
        size="sm"
      >
        <div className="space-y-4">
          <div className="text-center">
            <Wifi className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Hotel WiFi</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Network Name (SSID):</div>
              <div className="text-lg font-mono text-primary">HotelGuest_WiFi</div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Password:</div>
              <div className="text-lg font-mono text-primary">Welcome2024!</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground text-center">
            WiFi is available throughout the hotel premises and all guest rooms.
          </div>
        </div>
      </Dialog>

      <Dialog
        isOpen={activeModal === 'parking'}
        onClose={() => setActiveModal(null)}
        title="Parking Information"
        size="sm"
      >
        <div className="space-y-4">
          <div className="text-center">
            <Car className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Parking Services</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Valet Parking:</div>
              <div className="text-sm">Available 24/7 at the main entrance</div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Self-Parking:</div>
              <div className="text-sm">Level P2-P4 in the underground garage</div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Rate:</div>
              <div className="text-sm">$25 per night for guests</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground text-center">
            Complimentary valet service for VIP guests and extended stays.
          </div>
        </div>
      </Dialog>

      <Dialog
        isOpen={activeModal === 'room-service'}
        onClose={() => setActiveModal(null)}
        title="Room Service"
        size="sm"
      >
        <div className="space-y-4">
          <div className="text-center">
            <Coffee className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Room Service Menu</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Hours:</div>
              <div className="text-sm">6:00 AM - 11:00 PM daily</div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Popular Items:</div>
              <div className="text-sm space-y-1">
                <div>• Continental Breakfast</div>
                <div>• Club Sandwich</div>
                <div>• Fresh Salads</div>
                <div>• Specialty Coffees</div>
              </div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Contact:</div>
              <div className="text-sm">Dial 0 from your room phone</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground text-center">
            All dietary requirements accommodated. 24-hour notice for special requests.
          </div>
        </div>
      </Dialog>

      <Dialog
        isOpen={activeModal === 'local-guide'}
        onClose={() => setActiveModal(null)}
        title="Local Guide"
        size="sm"
      >
        <div className="space-y-4">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Local Attractions</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Nearby Restaurants:</div>
              <div className="text-sm space-y-1">
                <div>• Downtown Bistro (0.2 miles)</div>
                <div>• Seafood Harbor (0.5 miles)</div>
                <div>• Italian Villa (0.3 miles)</div>
              </div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Attractions:</div>
              <div className="text-sm space-y-1">
                <div>• City Museum (1.2 miles)</div>
                <div>• Waterfront Park (0.8 miles)</div>
                <div>• Shopping District (0.6 miles)</div>
              </div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <div className="font-medium">Transportation:</div>
              <div className="text-sm">Taxi, Uber, and public transit available</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground text-center">
            Concierge can arrange tours and reservations upon request.
          </div>
        </div>
      </Dialog>
    </div>
  );
}
