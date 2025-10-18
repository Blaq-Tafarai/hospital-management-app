'use client'

import React, { useMemo } from 'react'
import { Users, UserCheck, UserX } from 'lucide-react'

interface User {
  id: number
  name: string
  role: string
  status: string
  email: string
}

interface UserSummaryCardsProps {
  users: User[]
}

interface StatCardProps {
  title: string
  value: number
  icon: React.ReactNode
  textColor: string
  bgColor: string
  subtitle?: string
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, textColor, bgColor, subtitle }) => (
  <div className={`relative overflow-hidden rounded-xl ${bgColor} border border-border backdrop-blur-sm`}>
    <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-transparent opacity-50" />
    <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
    <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
    <div className="relative p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`p-2 rounded-lg bg-muted-foreground/15 ${textColor}`}>
          {icon}
        </div>
      </div>
      <p className={`text-4xl font-bold ${textColor}`}>{value}</p>
      {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
    </div>
  </div>
)

const UserSummaryCards: React.FC<UserSummaryCardsProps> = ({ users }) => {
  const stats = useMemo(() => ({
    total: users.length,
    receptionists: users.filter(u => u.role === 'Receptionist').length,
    housekeepers: users.filter(u => u.role === 'Housekeeper').length,
    active: users.filter(u => u.status === 'Active').length,
    inactive: users.filter(u => u.status !== 'Active').length,
  }), [users])

  const cards = [
    {
      title: 'Total Users',
      value: stats.total,
      icon: <Users className="w-5 h-5" />,
      textColor: 'text-[hsl(var(--primary))]',
      bgColor: 'bg-card',
    },
    {
      title: 'Receptionists',
      value: stats.receptionists,
      icon: <UserCheck className="w-5 h-5" />,
      textColor: 'text-green-600',
      bgColor: 'bg-card',
    },
    {
      title: 'Housekeepers',
      value: stats.housekeepers,
      icon: <UserCheck className="w-5 h-5" />,
      textColor: 'text-blue-600',
      bgColor: 'bg-card',
    },
    {
      title: 'Active / Inactive',
      value: stats.active,
      icon: <UserCheck className="w-5 h-5" />,
      textColor: 'text-emerald-600',
      bgColor: 'bg-card',
      subtitle: `${stats.active} / ${stats.inactive}`,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {cards.map((card, idx) => (
        <StatCard key={idx} {...card} />
      ))}
    </div>
  )
}

export default UserSummaryCards
