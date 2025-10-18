import React from 'react';
import { Badge } from '@/components/ui/badge';

interface SummaryCardProps {
  title: string;
  amount: string;
  change: string;
  changePositive: boolean;
  description: string;
  index: number;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, change, changePositive, description, index }) => {
  return (
    <div className="flex-1">
      <div className="group relative overflow-hidden p-4 card rounded-xl border border-border transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:scale-[1.03] hover:border-primary/30">
        {/* Layered gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-primary/1 to-transparent opacity-40" />
        <div 
          className="absolute inset-0 bg-gradient-to-tl from-primary/2 via-transparent to-primary/1 opacity-30"
          style={{ animation: 'pulse-slow 4s ease-in-out infinite' }}
        />
        
        {/* Advanced wave patterns */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 15% 25%, hsl(var(--primary) / 0.04) 0%, transparent 40%),
              radial-gradient(ellipse at 85% 75%, hsl(var(--primary) / 0.035) 0%, transparent 45%),
              radial-gradient(ellipse at 50% 50%, hsl(var(--primary) / 0.025) 0%, transparent 55%),
              linear-gradient(135deg, hsl(var(--primary) / 0.02) 0%, transparent 60%)
            `,
            animationName: 'wave-shift',
            animationDuration: '10s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDelay: `${index * 0.5}s`
          }}
        />

        {/* Multiple floating orbs with varied movements */}
        <div
          className="absolute w-32 h-32 bg-primary/4 rounded-full blur-3xl"
          style={{
            top: '-15%',
            right: '-10%',
            animationName: 'float-orb-1',
            animationDuration: '7s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDelay: `${index * 0.4}s`
          }}
        />
        <div
          className="absolute w-24 h-24 bg-primary/3 rounded-full blur-2xl"
          style={{
            bottom: '-10%',
            left: '5%',
            animationName: 'float-orb-2',
            animationDuration: '8s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDelay: `${index * 0.3 + 1}s`
          }}
        />
        <div
          className="absolute w-20 h-20 bg-primary/2 rounded-full blur-xl"
          style={{
            top: '45%',
            right: '20%',
            animationName: 'float-orb-3',
            animationDuration: '6s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDelay: `${index * 0.6}s`
          }}
        />

        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(110deg, transparent 25%, hsl(var(--primary) / 0.08) 50%, transparent 75%)',
              animation: 'shimmer 2.5s infinite',
            }}
          />
        </div>

        {/* Glow border effect on hover */}
        <div 
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            boxShadow: 'inset 0 0 30px hsl(var(--primary) / 0.1)',
          }}
        />

        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-primary/80">{title}</h3>
            <div className="transition-transform duration-300 group-hover:scale-110">
              <Badge color={changePositive ? 'success' : 'error'} variant="filled" rounded="rounded-md">
                {changePositive ? '▲' : '▼'} {change}
              </Badge>
            </div>
          </div>
          <p className="text-2xl font-semibold mt-2 transition-all duration-300 group-hover:scale-105 group-hover:text-primary">{amount}</p>
          <p className="text-xs text-gray-400 mt-1 flex items-center">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 animate-pulse" />
            {description}
          </p>
        </div>

        <style jsx>{`
          @keyframes wave-shift {
            0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.6; }
            25% { transform: translate(3px, -3px) rotate(1deg); opacity: 0.7; }
            50% { transform: translate(0, 0) rotate(0deg); opacity: 0.5; }
            75% { transform: translate(-3px, 3px) rotate(-1deg); opacity: 0.7; }
          }
          
          @keyframes pulse-slow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.5; }
          }
          
          @keyframes float-orb-1 {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
            33% { transform: translate(-15px, 10px) scale(1.1); opacity: 0.5; }
            66% { transform: translate(10px, -15px) scale(0.95); opacity: 0.35; }
          }
          
          @keyframes float-orb-2 {
            0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.3; }
            50% { transform: translate(18px, -12px) scale(1.15) rotate(180deg); opacity: 0.45; }
          }
          
          @keyframes float-orb-3 {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
            50% { transform: translate(-12px, 18px) scale(1.1); opacity: 0.35; }
          }
          
          @keyframes shimmer {
            0% { transform: translateX(-150%) skewX(-15deg); }
            100% { transform: translateX(150%) skewX(-15deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

interface SummaryCardsProps {
  totalBalance: {
    amount: string;
    change: string;
    description: string;
  };
  totalIncome: {
    amount: string;
    change: string;
    description: string;
  };
  totalExpenses: {
    amount: string;
    change: string;
    description: string;
  };
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ totalBalance, totalIncome, totalExpenses }) => {
  return (
    <div className="flex flex-wrap gap-4 justify-between mb-6">
      <SummaryCard
        title="Total Balance"
        amount={totalBalance.amount}
        change={totalBalance.change}
        changePositive={true}
        description={totalBalance.description}
        index={0}
      />
      <SummaryCard
        title="Total Income"
        amount={totalIncome.amount}
        change={totalIncome.change}
        changePositive={false}
        description={totalIncome.description}
        index={1}
      />
      <SummaryCard
        title="Total Expenses"
        amount={totalExpenses.amount}
        change={totalExpenses.change}
        changePositive={true}
        description={totalExpenses.description}
        index={2}
      />
    </div>
  );
};