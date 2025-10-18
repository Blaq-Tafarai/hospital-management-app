'use client';

import React, { useMemo } from 'react';
import { Users, CheckCircle2, Crown, Calendar } from 'lucide-react';

interface Concierge {
  id: number;
  name: string;
  position: string;
  schedule: string;
  contact: string;
  email: string;
  status: 'Active' | 'Inactive';
}

interface ConciergeSummaryCardsProps {
  conciergeData: Concierge[];
}

const ConciergeSummaryCards: React.FC<ConciergeSummaryCardsProps> = ({ conciergeData }) => {
  const stats = useMemo(() => ({
    total: conciergeData.length,
    active: conciergeData.filter(c => c.status === 'Active').length,
    inactive: conciergeData.filter(c => c.status === 'Inactive').length,
    headConcierges: conciergeData.filter(c => c.position === 'Head Concierge').length,
    regularConcierges: conciergeData.filter(c => c.position === 'Concierge').length,
    weekday: conciergeData.filter(c => c.schedule === 'Monday - Friday').length,
    weekend: conciergeData.filter(c => c.schedule === 'Saturday - Sunday').length,
  }), [conciergeData]);

  const cards = [
    {
      icon: Users,
      value: stats.total,
      label: 'Total Concierges',
      subtitle: `${stats.active} Active • ${stats.inactive} Inactive`,
    },
    {
      icon: Crown,
      value: stats.headConcierges,
      label: 'Head Concierges',
      subtitle: `${stats.regularConcierges} Regular Concierges`,
    },
    {
      icon: CheckCircle2,
      value: stats.active,
      label: 'Active Staff',
      subtitle: `${stats.weekday} Weekday • ${stats.weekend} Weekend`,
    },
    {
      icon: Calendar,
      value: stats.weekday + stats.weekend,
      label: 'Total Shifts',
      subtitle: 'All Scheduled Shifts',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
      {cards.map((card, index) => (
        <div key={index} className="group relative overflow-hidden bg-card p-4 rounded-xl border border-border transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
          {/* Primary color gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.005] via-primary/[0.005] to-transparent opacity-50" />
          
          {/* Animated primary color waves */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 20% 30%, hsl(var(--primary) / 0.005) 0%, transparent 50%),
                radial-gradient(circle at 80% 70%, hsl(var(--primary) / 0.005) 0%, transparent 60%),
                linear-gradient(135deg, hsl(var(--primary) / 0.005) 0%, transparent 70%)
              `,
              animation: 'wave-shift 8s ease-in-out infinite',
              animationDelay: `${index * 0.5}s`
            }}
          />

          {/* Floating primary orbs */}
          <div
            className="absolute w-32 h-32 bg-primary/[0.005] rounded-full blur-3xl"
            style={{
              top: '-15%',
              right: '-10%',
              animation: 'float-orb-1 6s ease-in-out infinite',
              animationDelay: `${index * 0.4}s`
            }}
          />
          <div
            className="absolute w-24 h-24 bg-primary/[0.005] rounded-full blur-2xl"
            style={{
              bottom: '-10%',
              left: '5%',
              animation: 'float-orb-2 7s ease-in-out infinite',
              animationDelay: `${index * 0.3 + 1}s`
            }}
          />
          <div
            className="absolute w-20 h-20 bg-primary/[0.005] rounded-full blur-xl"
            style={{
              top: '40%',
              right: '15%',
              animation: 'float-orb-3 5s ease-in-out infinite',
              animationDelay: `${index * 0.6}s`
            }}
          />

          {/* Hover glow effect */}

          <div className="relative">
            <div className="flex items-center mb-2">
              <div className="p-3 bg-primary/10 rounded-xl mr-4 transition-all duration-300 group-hover:bg-primary/15 group-hover:scale-110 group-hover:rotate-6">
                <card.icon className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary transition-all duration-300 group-hover:scale-105">
                  {card.value}
                </p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 animate-pulse" />
              {card.subtitle}
            </p>
          </div>

          <style jsx>{`
            @keyframes wave-shift {
              0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.6; }
              33% { transform: translate(5px, -5px) rotate(2deg); opacity: 0.7; }
              66% { transform: translate(-5px, 5px) rotate(-2deg); opacity: 0.5; }
            }
            
            @keyframes float-orb-1 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(-20px, 15px) scale(1.1); }
            }
            
            @keyframes float-orb-2 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(15px, -10px) scale(1.15); }
            }
            
            @keyframes float-orb-3 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(-10px, 20px) scale(0.9); }
            }
          `}</style>
        </div>
      ))}
    </div>
  );
};

export default ConciergeSummaryCards;