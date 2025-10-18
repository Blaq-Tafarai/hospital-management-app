import React, { useMemo } from 'react';
import { Home, Sparkles, AlertTriangle, CheckCircle } from 'lucide-react';

interface Room {
  id: string;
  roomNumber: string;
  roomType: string;
  housekeepingStatus: string;
  priority: string;
  floor: string;
  reservationStatus: string;
  notes: string;
}

interface HousekeepingSummaryCardsProps {
  rooms: Room[];
}

export default function HousekeepingSummaryCards({ rooms }: HousekeepingSummaryCardsProps) {
  const stats = useMemo(() => {
    const totalRooms = rooms.length;
    const cleaningInProgress = rooms.filter(r => r.housekeepingStatus === 'Cleaning in Progress').length;
    const ready = rooms.filter(r => r.housekeepingStatus === 'Ready').length;
    const needsAttention = rooms.filter(r => 
      r.housekeepingStatus === 'Needs Cleaning' || 
      r.housekeepingStatus === 'Needs Inspection'
    ).length;
    const highPriority = rooms.filter(r => r.priority === 'High').length;
    const checkedIn = rooms.filter(r => r.reservationStatus === 'Checked-In').length;
    const checkedOut = rooms.filter(r => r.reservationStatus === 'Checked-Out').length;
    const reserved = rooms.filter(r => r.reservationStatus === 'Reserved').length;

    return {
      totalRooms,
      cleaningInProgress,
      ready,
      needsAttention,
      highPriority,
      checkedIn,
      checkedOut,
      reserved,
    };
  }, [rooms]);

  const cards = [
    { 
      icon: Home, 
      value: stats.totalRooms, 
      label: 'Total Rooms',
      subtitle: `${stats.checkedIn} Checked-In • ${stats.reserved} Reserved`
    },
    { 
      icon: Sparkles, 
      value: stats.ready, 
      label: 'Ready Rooms',
      subtitle: `${stats.checkedOut} Checked-Out Today`
    },
    { 
      icon: AlertTriangle, 
      value: stats.needsAttention, 
      label: 'Needs Attention',
      subtitle: `${stats.highPriority} High Priority`
    },
    { 
      icon: CheckCircle, 
      value: stats.cleaningInProgress, 
      label: 'In Progress',
      subtitle: 'Active Cleaning'
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
      {cards.map((card, index) => (
        <div key={index} className="relative overflow-hidden bg-card p-4 rounded-lg border border-border">
          {/* Diagonal gradient sweep */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/8 via-primary/3 to-transparent" />
          
          {/* Animated corner highlights */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-radial from-primary/20 to-transparent rounded-full blur-xl animate-pulse"
               style={{ animationDuration: '3s', animationDelay: `${index * 0.3}s` }} />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-radial from-primary/15 to-transparent rounded-full blur-lg animate-pulse"
               style={{ animationDuration: '4s', animationDelay: `${index * 0.3 + 0.5}s` }} />
          
          {/* Subtle rotating glow */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at ${30 + index * 15}% ${40 + index * 10}%, hsl(var(--primary) / 0.15), transparent 5%)`,
              animation: 'pulse 6s ease-in-out infinite',
              animationDelay: `${index * 0.4}s`
            }}
          />

          <div className="relative">
            <div className="flex items-center mb-2">
              <div className="p-3 bg-primary/5 rounded-full mr-4 mb-4">
                <card.icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{card.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}