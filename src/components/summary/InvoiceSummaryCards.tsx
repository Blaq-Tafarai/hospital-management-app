'use client';

import React, { useMemo } from 'react';
import { DollarSign, CheckCircle2, Clock, FileText } from 'lucide-react';

interface Reservation {
  guestName: string;
  bookingId: string;
  room: string;
  pricePerNight: string;
  duration: string;
  amount: string;
  status: 'Paid' | 'Unpaid';
  bookingDate: string;
}

interface InvoiceSummaryCardsProps {
  reservations: Reservation[];
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  textColor: string;
  bgColor: string;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, textColor, bgColor, index }) => (
  <div className={`group relative overflow-hidden rounded-2xl ${bgColor} border border-border backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50`}>
    {/* Animated mesh gradient background */}
    <div 
      className="absolute inset-0 opacity-40"
      style={{
        background: `
          radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, hsl(var(--primary) / 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 20%, hsl(var(--primary) / 0.08) 0%, transparent 50%),
          linear-gradient(135deg, hsl(var(--primary) / 0.05) 0%, transparent 50%)
        `,
        animation: 'mesh-float 8s ease-in-out infinite',
        animationDelay: `${index * 0.5}s`
      }}
    />
    
    {/* Floating particles effect */}
    <div className="absolute inset-0 overflow-hidden">
      <div 
        className="absolute w-32 h-32 bg-primary/10 rounded-full blur-2xl"
        style={{
          top: '10%',
          right: '15%',
          animation: 'float-up 6s ease-in-out infinite',
          animationDelay: `${index * 0.6}s`
        }}
      />
      <div 
        className="absolute w-24 h-24 bg-primary/8 rounded-full blur-xl"
        style={{
          bottom: '20%',
          left: '10%',
          animation: 'float-down 7s ease-in-out infinite',
          animationDelay: `${index * 0.4}s`
        }}
      />
      <div 
        className="absolute w-20 h-20 bg-primary/6 rounded-full blur-lg"
        style={{
          top: '60%',
          right: '25%',
          animation: 'float-diagonal 5s ease-in-out infinite',
          animationDelay: `${index * 0.3}s`
        }}
      />
    </div>

    {/* Shimmer effect on hover */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent, hsl(var(--primary) / 0.1), transparent)',
          animation: 'shimmer 2s infinite',
        }}
      />
    </div>

    <div className="relative p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`p-2.5 rounded-xl bg-primary/10 ${textColor} transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          {icon}
        </div>
      </div>
      <p className={`text-4xl font-bold ${textColor} transition-all duration-300 group-hover:scale-105`}>{value}</p>
      <div className="mt-3 flex items-center text-xs text-muted-foreground">
        <span className="inline-block w-2 h-2 rounded-full bg-current mr-2 animate-pulse" />
        {typeof value === 'number' && value === 0 ? 'No invoices' : 'Current total'}
      </div>
    </div>

    <style jsx>{`
      @keyframes mesh-float {
        0%, 100% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(10px, -10px) scale(1.05); }
        66% { transform: translate(-10px, 10px) scale(0.95); }
      }
      
      @keyframes float-up {
        0%, 100% { transform: translate(0, 0); opacity: 0.3; }
        50% { transform: translate(0, -20px); opacity: 0.6; }
      }
      
      @keyframes float-down {
        0%, 100% { transform: translate(0, 0); opacity: 0.2; }
        50% { transform: translate(0, 15px); opacity: 0.5; }
      }
      
      @keyframes float-diagonal {
        0%, 100% { transform: translate(0, 0); opacity: 0.25; }
        50% { transform: translate(15px, -15px); opacity: 0.4; }
      }
      
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `}</style>
  </div>
);

const InvoiceSummaryCards: React.FC<InvoiceSummaryCardsProps> = ({ reservations }) => {
  const stats = useMemo(() => {
    const total = reservations.length;
    const paid = reservations.filter(r => r.status === 'Paid').length;
    const unpaid = reservations.filter(r => r.status === 'Unpaid').length;
    const totalAmount = reservations.reduce((sum, r) => {
      const amount = parseFloat(r.amount.replace('$', ''));
      return sum + (isNaN(amount) ? 0 : amount);
    }, 0);
    return { total, paid, unpaid, totalAmount };
  }, [reservations]);

  const cards = [
    {
      title: 'Total Invoices',
      value: stats.total,
      icon: <FileText className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
    {
      title: 'Paid Invoices',
      value: stats.paid,
      icon: <CheckCircle2 className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
    {
      title: 'Unpaid Invoices',
      value: stats.unpaid,
      icon: <Clock className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
    {
      title: 'Total Amount',
      value: `$${stats.totalAmount.toFixed(2)}`,
      icon: <DollarSign className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card, idx) => (
        <StatCard key={idx} {...card} index={idx} />
      ))}
    </div>
  );
};

export default InvoiceSummaryCards;