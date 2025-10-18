'use client'

import React, { useMemo } from 'react'
import { Users, UserCheck, UserX } from 'lucide-react'

interface Customer {
  id: number
  name: string
  email: string
  phone: string
  status: string
}

interface CustomerSummaryCardsProps {
  customers: Customer[]
}

interface StatCardProps {
  title: string
  value: number
  icon: React.ReactNode
  textColor: string
  accentColor: string
  bgColor: string
  subtitle?: string
  index: number
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, textColor, accentColor, bgColor, subtitle, index }) => (
  <div className={`group relative overflow-hidden rounded-2xl ${bgColor} border border-border backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-${accentColor}/20 hover:scale-[1.05] hover:border-opacity-50 hover:-translate-y-1`}>
    {/* Multi-layered gradient mesh */}
    <div 
      className="absolute inset-0 opacity-50"
      style={{
        background: `
          radial-gradient(circle at 15% 20%, ${accentColor}15 0%, transparent 45%),
          radial-gradient(circle at 85% 80%, ${accentColor}12 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, ${accentColor}08 0%, transparent 60%),
          linear-gradient(135deg, ${accentColor}10 0%, transparent 70%)
        `,
        animation: 'mesh-morph 12s ease-in-out infinite',
        animationDelay: `${index * 0.6}s`
      }}
    />
    
    {/* Pulsing secondary layer */}
    <div 
      className="absolute inset-0 opacity-40"
      style={{
        background: `linear-gradient(145deg, ${accentColor}08 0%, transparent 60%)`,
        animation: 'pulse-gentle 5s ease-in-out infinite',
        animationDelay: `${index * 0.4}s`
      }}
    />

    {/* Multiple orbiting particles */}
    <div 
      className="absolute w-40 h-40 rounded-full blur-3xl"
      style={{
        top: '-18%',
        right: '-12%',
        background: `radial-gradient(circle, ${accentColor}20 0%, transparent 70%)`,
        animation: 'orbit-complex-1 9s ease-in-out infinite',
        animationDelay: `${index * 0.5}s`
      }}
    />
    <div 
      className="absolute w-28 h-28 rounded-full blur-2xl"
      style={{
        bottom: '-12%',
        left: '-8%',
        background: `radial-gradient(circle, ${accentColor}18 0%, transparent 70%)`,
        animation: 'orbit-complex-2 10s ease-in-out infinite',
        animationDelay: `${index * 0.4 + 1}s`
      }}
    />
    <div 
      className="absolute w-24 h-24 rounded-full blur-xl"
      style={{
        top: '45%',
        right: '25%',
        background: `radial-gradient(circle, ${accentColor}15 0%, transparent 70%)`,
        animation: 'orbit-complex-3 7s ease-in-out infinite',
        animationDelay: `${index * 0.7}s`
      }}
    />
    <div 
      className="absolute w-20 h-20 rounded-full blur-lg"
      style={{
        top: '20%',
        left: '15%',
        background: `radial-gradient(circle, ${accentColor}12 0%, transparent 70%)`,
        animation: 'float-diagonal 8s ease-in-out infinite',
        animationDelay: `${index * 0.3}s`
      }}
    />

    {/* Animated shimmer sweep */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(120deg, transparent 30%, ${accentColor}15 50%, transparent 70%)`,
          animation: 'shimmer-sweep 2.5s ease-in-out infinite',
        }}
      />
    </div>

    {/* Glowing border on hover */}
    <div 
      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
      style={{
        boxShadow: `inset 0 0 40px ${accentColor}20, 0 0 20px ${accentColor}10`,
      }}
    />

    {/* Content */}
    <div className="relative p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
          {title}
        </h3>
        <div 
          className={`p-3 rounded-xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-lg`}
          style={{
            background: `linear-gradient(135deg, ${accentColor}20 0%, ${accentColor}10 100%)`,
            boxShadow: `0 4px 12px ${accentColor}15`
          }}
        >
          <div className={`${textColor} transition-transform duration-500 group-hover:scale-110`}>
            {icon}
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <p className={`text-5xl font-bold ${textColor} transition-all duration-500 group-hover:scale-110 group-hover:tracking-wide`}>
          {value}
        </p>
        
        {subtitle && (
          <div className="flex items-center gap-2 pt-2 border-t border-border/30">
            <div 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ 
                backgroundColor: accentColor,
                boxShadow: `0 0 8px ${accentColor}60`
              }}
            />
            <p className="text-xs text-muted-foreground font-medium">
              {subtitle}
            </p>
          </div>
        )}
      </div>
      
      {/* Progress indicator */}
      <div className="mt-4 h-1 bg-border/30 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${Math.min((value / Math.max(value, 1)) * 100, 100)}%`,
            background: `linear-gradient(90deg, ${accentColor}80 0%, ${accentColor}40 100%)`,
            animation: 'progress-pulse 2s ease-in-out infinite'
          }}
        />
      </div>
    </div>

    <style jsx>{`
      @keyframes mesh-morph {
        0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.5; }
        25% { transform: translate(4px, -4px) scale(1.05) rotate(2deg); opacity: 0.6; }
        50% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.4; }
        75% { transform: translate(-4px, 4px) scale(0.95) rotate(-2deg); opacity: 0.6; }
      }
      
      @keyframes pulse-gentle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(1.02); }
      }
      
      @keyframes orbit-complex-1 {
        0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.3; }
        33% { transform: translate(-20px, 15px) scale(1.15) rotate(120deg); opacity: 0.5; }
        66% { transform: translate(15px, -20px) scale(0.9) rotate(240deg); opacity: 0.35; }
      }
      
      @keyframes orbit-complex-2 {
        0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 0.3; }
        50% { transform: translate(25px, -15px) scale(1.2) rotate(180deg); opacity: 0.45; }
      }
      
      @keyframes orbit-complex-3 {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.25; }
        33% { transform: translate(15px, 20px) scale(1.1); opacity: 0.4; }
        66% { transform: translate(-10px, -15px) scale(0.95); opacity: 0.3; }
      }
      
      @keyframes float-diagonal {
        0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.2; }
        50% { transform: translate(18px, -18px) rotate(180deg); opacity: 0.35; }
      }
      
      @keyframes shimmer-sweep {
        0% { transform: translateX(-120%) skewX(-20deg); }
        100% { transform: translateX(120%) skewX(-20deg); }
      }
      
      @keyframes progress-pulse {
        0%, 100% { opacity: 0.8; }
        50% { opacity: 1; }
      }
    `}</style>
  </div>
)

const CustomerSummaryCards: React.FC<CustomerSummaryCardsProps> = ({ customers }) => {
  const stats = useMemo(() => ({
    total: customers.length,
    active: customers.filter(c => c.status === 'Active').length,
    inactive: customers.filter(c => c.status !== 'Active').length,
  }), [customers])

  const cards = [
    {
      title: 'Total Customers',
      value: stats.total,
      icon: <Users className="w-6 h-6" />,
      textColor: 'text-blue-600 dark:text-blue-400',
      accentColor: '#3b82f6',
      bgColor: 'bg-card',
    },
    {
      title: 'Active Customers',
      value: stats.active,
      icon: <UserCheck className="w-6 h-6" />,
      textColor: 'text-green-600 dark:text-green-400',
      accentColor: '#10b981',
      bgColor: 'bg-card',
    },
    {
      title: 'Inactive Customers',
      value: stats.inactive,
      icon: <UserX className="w-6 h-6" />,
      textColor: 'text-red-600 dark:text-red-400',
      accentColor: '#ef4444',
      bgColor: 'bg-card',
    },
    {
      title: 'Active / Inactive Ratio',
      value: stats.active,
      icon: <UserCheck className="w-6 h-6" />,
      textColor: 'text-emerald-600 dark:text-emerald-400',
      accentColor: '#059669',
      bgColor: 'bg-card',
      subtitle: `${stats.active} Active / ${stats.inactive} Inactive`,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {cards.map((card, idx) => (
        <StatCard key={idx} {...card} index={idx} />
      ))}
    </div>
  )
}

export default CustomerSummaryCards