'use client';

import React, { useMemo } from 'react';
import { Activity, Users, Zap, UserCheck } from 'lucide-react';

interface Log {
  id: number;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  role: string;
}

interface UserLogsSummaryCardsProps {
  logs: Log[];
}

const UserLogsSummaryCards: React.FC<UserLogsSummaryCardsProps> = ({ logs }) => {
  const stats = useMemo(() => {
    const totalLogs = logs.length;
    const uniqueUsers = new Set(logs.map(log => log.user)).size;
    const uniqueActions = new Set(logs.map(log => log.action)).size;
    const roleCounts = logs.reduce((acc, log) => {
      acc[log.role] = (acc[log.role] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const mostActiveRole = Object.keys(roleCounts).reduce((a, b) => roleCounts[a] > roleCounts[b] ? a : b, '');
    return { totalLogs, uniqueUsers, uniqueActions, roleCounts, mostActiveRole };
  }, [logs]);

  const cards = [
    {
      icon: Activity,
      value: stats.totalLogs,
      label: 'Total Logs',
      subtitle: 'All recorded activities',
    },
    {
      icon: Users,
      value: stats.uniqueUsers,
      label: 'Active Users',
      subtitle: 'Distinct users logged',
    },
    {
      icon: Zap,
      value: stats.uniqueActions,
      label: 'Action Types',
      subtitle: 'Different actions performed',
    },
    {
      icon: UserCheck,
      value: stats.mostActiveRole,
      label: 'Most Active Role',
      subtitle: `${stats.roleCounts[stats.mostActiveRole]} logs`,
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
                  {typeof card.value === 'number' ? card.value : card.value}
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

export default UserLogsSummaryCards;
