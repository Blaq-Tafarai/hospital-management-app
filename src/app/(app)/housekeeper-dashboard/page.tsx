"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Clock,
  AlertTriangle,
  Home,
  Users,
  Calendar,
  Bell,
  Wrench,
  Sparkles,
  Droplets,
  Bed,
  Bath,
  Coffee,
  Wifi,
  Thermometer,
  Wind,
  Zap,
  CheckSquare,
  XCircle,
  Timer,
  Star
} from "lucide-react";
import { Chip } from "@/components/ui/chip";

interface RoomTask {
  id: string;
  roomNumber: string;
  roomType: string;
  status: "pending" | "in-progress" | "completed" | "needs-inspection";
  priority: "high" | "medium" | "low";
  tasks: string[];
  estimatedTime: number; // minutes
  guestName?: string;
  checkOutTime?: string;
  notes?: string;
}

interface Housekeeper {
  id: string;
  name: string;
  status: "available" | "busy" | "break" | "off-duty";
  currentRoom?: string;
  tasksCompleted: number;
  efficiency: number; // percentage
}

export default function HousekeeperDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedFloor, setSelectedFloor] = useState("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const housekeeperName = "Maria";
  const greeting = mounted ? (currentTime.getHours() < 12 ? "Good Morning" : currentTime.getHours() < 18 ? "Good Afternoon" : "Good Evening") : "Good Morning";

  // Mock data for housekeeper dashboard
  const todaysTasks: RoomTask[] = [
    {
      id: "1",
      roomNumber: "101",
      roomType: "Deluxe",
      status: "in-progress",
      priority: "high",
      tasks: ["Change linens", "Clean bathroom", "Restock amenities"],
      estimatedTime: 45,
      guestName: "John Smith",
      checkOutTime: "11:00 AM",
      notes: "VIP guest - extra attention to detail"
    },
    {
      id: "2",
      roomNumber: "205",
      roomType: "Standard",
      status: "pending",
      priority: "high",
      tasks: ["Deep clean", "Check appliances", "Restock minibar"],
      estimatedTime: 60,
      checkOutTime: "2:00 PM",
      notes: "Extended stay - thorough cleaning required"
    },
    {
      id: "3",
      roomNumber: "312",
      roomType: "Suite",
      status: "completed",
      priority: "medium",
      tasks: ["Light cleaning", "Towel refresh", "Vacuum"],
      estimatedTime: 30,
      guestName: "Sarah Johnson",
      notes: "Guest staying another night"
    },
    {
      id: "4",
      roomNumber: "108",
      roomType: "Deluxe",
      status: "needs-inspection",
      priority: "medium",
      tasks: ["Final inspection", "Quality check"],
      estimatedTime: 15,
      notes: "Ready for guest arrival at 3:00 PM"
    },
  ];

  const teamMembers: Housekeeper[] = [
    { id: "1", name: "Maria", status: "busy", currentRoom: "101", tasksCompleted: 8, efficiency: 95 },
    { id: "2", name: "Carlos", status: "available", tasksCompleted: 6, efficiency: 88 },
    { id: "3", name: "Anna", status: "break", tasksCompleted: 7, efficiency: 92 },
    { id: "4", name: "David", status: "busy", currentRoom: "205", tasksCompleted: 5, efficiency: 85 },
  ];

  const floorRooms = {
    "1st": [
      { number: "101", status: "in-progress", type: "Deluxe" },
      { number: "102", status: "completed", type: "Standard" },
      { number: "103", status: "pending", type: "Suite" },
      { number: "104", status: "available", type: "Standard" },
      { number: "105", status: "maintenance", type: "Deluxe" },
    ],
    "2nd": [
      { number: "201", status: "completed", type: "Standard" },
      { number: "202", status: "pending", type: "Deluxe" },
      { number: "203", status: "in-progress", type: "Suite" },
      { number: "204", status: "available", type: "Standard" },
      { number: "205", status: "in-progress", type: "Standard" },
    ],
    "3rd": [
      { number: "301", status: "available", type: "Deluxe" },
      { number: "302", status: "completed", type: "Suite" },
      { number: "303", status: "pending", type: "Standard" },
      { number: "304", status: "maintenance", type: "Deluxe" },
      { number: "305", status: "in-progress", type: "Standard" },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "success";
      case "in-progress": return "info";
      case "completed": return "success";
      case "pending": return "warning";
      case "maintenance": return "error";
      case "needs-inspection": return "warning";
      default: return "default";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "error";
      case "medium": return "warning";
      case "low": return "success";
      default: return "default";
    }
  };

  const getTaskStatusIcon = (status: string) => {
    switch (status) {
      case "in-progress": return <Clock className="w-4 h-4 text-blue-500" />;
      case "completed": return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "pending": return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case "needs-inspection": return <Star className="w-4 h-4 text-purple-500" />;
      default: return null;
    }
  };

  const getTeamStatusIcon = (status: string) => {
    switch (status) {
      case "available": return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "busy": return <Clock className="w-4 h-4 text-blue-500" />;
      case "break": return <Coffee className="w-4 h-4 text-orange-500" />;
      case "off-duty": return <XCircle className="w-4 h-4 text-gray-500" />;
      default: return null;
    }
  };

  const filteredRooms = selectedFloor === "all"
    ? Object.values(floorRooms).flat()
    : floorRooms[selectedFloor as keyof typeof floorRooms] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {greeting}, {housekeeperName}!
            </h1>
            <p className="text-muted-foreground text-lg">
              Housekeeping Dashboard • {mounted ? currentTime.toLocaleDateString() : new Date().toLocaleDateString()}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {mounted ? currentTime.toLocaleTimeString() : "Loading..."}
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4" />
                22°C • Comfortable
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            <Button>
              <CheckSquare className="w-4 h-4 mr-2" />
              Start Cleaning
            </Button>
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Report Issue
            </Button>
            <Button variant="outline">
              <Wrench className="w-4 h-4 mr-2" />
              Maintenance
            </Button>
            <Button variant="outline">
              <Sparkles className="w-4 h-4 mr-2" />
              Supplies
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500/10 to-blue-500/5 backdrop-blur-sm border border-blue-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Rooms to Clean</p>
              <p className="text-3xl font-bold text-blue-500">12</p>
            </div>
            <Home className="w-8 h-8 text-blue-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">8 completed today</div>
        </div>

        <div className="bg-gradient-to-r from-orange-500/10 to-orange-500/5 backdrop-blur-sm border border-orange-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">High Priority</p>
              <p className="text-3xl font-bold text-orange-500">4</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-orange-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">Due within 2 hours</div>
        </div>

        <div className="bg-gradient-to-r from-green-500/10 to-green-500/5 backdrop-blur-sm border border-green-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Team Efficiency</p>
              <p className="text-3xl font-bold text-green-500">92%</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">Above target</div>
        </div>

        <div className="bg-gradient-to-r from-purple-500/10 to-purple-500/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg. Clean Time</p>
              <p className="text-3xl font-bold text-purple-500">38m</p>
            </div>
            <Timer className="w-8 h-8 text-purple-500" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">Per room</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="xl:col-span-8 space-y-6">
          {/* Today's Tasks */}
          <div className="card transition-all duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Today's Cleaning Tasks</h2>
              <Badge color="primary" className="px-3 py-1">Priority Queue</Badge>
            </div>

            <div className="space-y-4">
              {todaysTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 bg-background rounded-lg hover:bg-muted transition-colors">
                  <div className="flex items-center gap-4">
                    {getTaskStatusIcon(task.status)}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">Room {task.roomNumber}</span>
                        <Chip color={getStatusColor(task.status)} className="text-xs">
                          {task.status.replace("-", " ")}
                        </Chip>
                        <Chip color={getPriorityColor(task.priority)} variant="tonal" className="text-xs">
                          {task.priority}
                        </Chip>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {task.roomType} • {task.tasks.join(", ")}
                      </div>
                      {task.guestName && (
                        <div className="text-xs text-primary">Guest: {task.guestName}</div>
                      )}
                      {task.notes && (
                        <div className="text-xs text-orange-600">{task.notes}</div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{task.estimatedTime} min</div>
                    {task.checkOutTime && (
                      <div className="text-xs text-muted-foreground">Due: {task.checkOutTime}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Floor View */}
          <div className="card transition-all duration-300">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-xl font-bold">Floor Overview</h2>
              <div className="flex gap-2">
                {["all", "1st", "2nd", "3rd"].map((floor) => (
                  <Button
                    key={floor}
                    variant={selectedFloor === floor ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setSelectedFloor(floor)}
                    className="text-xs"
                  >
                    {floor === "all" ? "All Floors" : `${floor} Floor`}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {filteredRooms.map((room) => (
                <div key={room.number} className="p-4 bg-background rounded-lg hover:shadow-md transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{room.number}</span>
                    <Chip color={getStatusColor(room.status)} className="text-xs" variant="tonal">
                      {room.status}
                    </Chip>
                  </div>
                  <div className="text-xs text-muted-foreground">{room.type}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="xl:col-span-4 space-y-6">
          {/* Team Status */}
          <div className="card transition-all duration-300">
            <h3 className="text-lg font-bold mb-4">Team Status</h3>
            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    {getTeamStatusIcon(member.status)}
                    <div>
                      <div className="font-medium text-sm">{member.name}</div>
                      <div className="text-xs text-muted-foreground capitalize">
                        {member.status} {member.currentRoom && `• Room ${member.currentRoom}`}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{member.tasksCompleted}</div>
                    <div className="text-xs text-muted-foreground">{member.efficiency}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Checklist */}
          <div className="card transition-all duration-300">
            <h3 className="text-lg font-bold mb-4">Cleaning Checklist</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Bed className="w-5 h-5 text-primary" />
                <span className="text-sm">Change bed linens</span>
              </div>
              <div className="flex items-center gap-3">
                <Bath className="w-5 h-5 text-primary" />
                <span className="text-sm">Clean bathroom</span>
              </div>
              <div className="flex items-center gap-3">
                <Droplets className="w-5 h-5 text-primary" />
                <span className="text-sm">Restock toiletries</span>
              </div>
              <div className="flex items-center gap-3">
                <Coffee className="w-5 h-5 text-primary" />
                <span className="text-sm">Coffee/tea station</span>
              </div>
              <div className="flex items-center gap-3">
                <Wind className="w-5 h-5 text-primary" />
                <span className="text-sm">Check HVAC</span>
              </div>
              <div className="flex items-center gap-3">
                <Wifi className="w-5 h-5 text-primary" />
                <span className="text-sm">Test WiFi</span>
              </div>
            </div>
          </div>

          {/* Supplies Status */}
          <div className="card transition-all duration-300">
            <h3 className="text-lg font-bold mb-4">Supplies Status</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm">Towels</span>
                <Chip variant="tonal" color="success" className="text-xs">Stocked</Chip>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Toilet Paper</span>
                <Chip variant="tonal" color="warning" className="text-xs">Low Stock</Chip>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Cleaning Supplies</span>
                <Chip variant="tonal" color="success" className="text-xs">Stocked</Chip>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Bed Linens</span>
                <Chip variant="tonal" color="error" className="text-xs">Out Of Stock</Chip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
