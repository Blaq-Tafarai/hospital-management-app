'use client';

import React, { useMemo } from 'react';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';

interface Reservation {
  id: string;
  guest: string;
  guestId: string;
  room: string;
  request: string;
  duration: string;
  checkInOut: string;
  status: 'Confirmed' | 'Pending';
}

interface SummaryCardsProps {
  reservations: Reservation[];
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  textColor: string;
  bgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, textColor, bgColor }) => (
  <div className={`relative overflow-hidden rounded-xl ${bgColor} border border-border backdrop-blur-sm`}>
    {/* Subtle background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-transparent opacity-50" />
    
    {/* Animated glowing orbs */}
    <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" 
         style={{ animationDuration: '4s' }} />
    <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl animate-pulse" 
         style={{ animationDuration: '5s', animationDelay: '1s' }} />
    
    <div className="relative p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`p-2 rounded-lg bg-muted-foreground/15 ${textColor}`}>
          {icon}
        </div>
      </div>
      <p className={`text-4xl font-bold ${textColor}`}>{value}</p>
      <div className="mt-3 flex items-center text-xs text-muted-foreground">
        <span className="inline-block w-2 h-2 rounded-full bg-current mr-2" />
        {value === 0 ? 'No reservations' : `${((value / (value || 1)) * 100).toFixed(0)}% of segment`}
      </div>
    </div>
  </div>
);

const SummaryCards: React.FC<SummaryCardsProps> = ({ reservations }) => {
  const stats = useMemo(() => ({
    total: reservations.length,
    confirmed: reservations.filter(r => r.status === 'Confirmed').length,
    pending: reservations.filter(r => r.status === 'Pending').length,
  }), [reservations]);

  const cards = [
    {
      title: 'Total Reservations',
      value: stats.total,
      icon: <Calendar className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
    {
      title: 'Confirmed',
      value: stats.confirmed,
      icon: <CheckCircle2 className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: <Clock className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
      {cards.map((card, idx) => (
        <StatCard key={idx} {...card} />
      ))}
    </div>
  );
};

export default SummaryCards;