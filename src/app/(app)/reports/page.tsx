'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { Table } from '@/components/ui/table'
import {
  FileText,
  Download,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Bed,
  ClipboardList,
  BarChart3,
  Filter,
  RefreshCw
} from 'lucide-react'

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [selectedReport, setSelectedReport] = useState('overview')

  // Mock data
  const summaryStats = {
    totalRevenue: 125400,
    revenueChange: 12.5,
    totalBookings: 342,
    bookingsChange: 8.3,
    occupancyRate: 87.5,
    occupancyChange: -2.1,
    averageRate: 245,
    rateChange: 5.7
  }

  const recentReports = [
    { id: 1, name: 'Monthly Revenue Report', type: 'Financial', date: '2025-10-01', status: 'Ready' },
    { id: 2, name: 'Occupancy Analysis', type: 'Operations', date: '2025-09-28', status: 'Ready' },
    { id: 3, name: 'Staff Performance Report', type: 'HR', date: '2025-09-25', status: 'Ready' },
    { id: 4, name: 'Guest Satisfaction Survey', type: 'Quality', date: '2025-09-20', status: 'Ready' },
    { id: 5, name: 'Maintenance Log Summary', type: 'Operations', date: '2025-09-15', status: 'Ready' },
  ]

  const bookingsBySource = [
    { source: 'Direct Booking', count: 145, percentage: 42 },
    { source: 'Online Travel Agency', count: 112, percentage: 33 },
    { source: 'Phone Reservation', count: 58, percentage: 17 },
    { source: 'Walk-in', count: 27, percentage: 8 },
  ]

  const roomPerformance = [
    { type: 'Deluxe Suite', occupied: 28, total: 30, revenue: 34500 },
    { type: 'Standard Room', occupied: 45, total: 50, revenue: 28750 },
    { type: 'Family Room', occupied: 18, total: 20, revenue: 22400 },
    { type: 'Executive Suite', occupied: 12, total: 15, revenue: 39800 },
  ]

  const roomPerformanceColumns = [
    { key: 'type' as const, label: 'Room Type' },
    { key: 'occupied' as const, label: 'Occupancy', render: (value: number, row: any) => `${value} / ${row.total}` },
    { key: 'occupied' as const, label: 'Occupancy Rate', render: (value: number, row: any) => (
      <div className="flex items-center space-x-3">
        <div className="w-24 bg-muted rounded-full h-2">
          <div className="bg-primary h-2 rounded-full" style={{ width: `${(value / row.total) * 100}%` }}></div>
        </div>
        <span className="text-sm font-semibold">{Math.round((value / row.total) * 100)}%</span>
      </div>
    ) },
    { key: 'revenue' as const, label: 'Revenue', align: 'right' as const, format: (value: number) => `$${value.toLocaleString()}` },
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Reports & Analytics</h1>
            <p className="text-muted-foreground">Comprehensive insights and performance metrics</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export All
            </Button>
          </div>
        </div>

        {/* Period Selector */}
        <div className="flex items-center space-x-2 bg-card border border-border rounded-lg p-1 w-fit">
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedPeriod === 'week'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            This Week
          </button>
          <button
            onClick={() => setSelectedPeriod('month')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedPeriod === 'month'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => setSelectedPeriod('quarter')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedPeriod === 'quarter'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            This Quarter
          </button>
          <button
            onClick={() => setSelectedPeriod('year')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              selectedPeriod === 'year'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            This Year
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 text-green-500" />
            <div className={`flex items-center text-sm ${summaryStats.revenueChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {summaryStats.revenueChange > 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              {Math.abs(summaryStats.revenueChange)}%
            </div>
          </div>
          <p className="text-2xl font-bold">${summaryStats.totalRevenue.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">Total Revenue</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <ClipboardList className="w-8 h-8 text-blue-500" />
            <div className={`flex items-center text-sm ${summaryStats.bookingsChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {summaryStats.bookingsChange > 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              {Math.abs(summaryStats.bookingsChange)}%
            </div>
          </div>
          <p className="text-2xl font-bold">{summaryStats.totalBookings}</p>
          <p className="text-sm text-muted-foreground mt-1">Total Bookings</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Bed className="w-8 h-8 text-purple-500" />
            <div className={`flex items-center text-sm ${summaryStats.occupancyChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {summaryStats.occupancyChange > 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              {Math.abs(summaryStats.occupancyChange)}%
            </div>
          </div>
          <p className="text-2xl font-bold">{summaryStats.occupancyRate}%</p>
          <p className="text-sm text-muted-foreground mt-1">Occupancy Rate</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-8 h-8 text-orange-500" />
            <div className={`flex items-center text-sm ${summaryStats.rateChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {summaryStats.rateChange > 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              {Math.abs(summaryStats.rateChange)}%
            </div>
          </div>
          <p className="text-2xl font-bold">${summaryStats.averageRate}</p>
          <p className="text-sm text-muted-foreground mt-1">Average Daily Rate</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Booking Sources */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Booking Sources</h2>
          <div className="space-y-4">
            {bookingsBySource.map((source, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{source.source}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-muted-foreground">{source.count} bookings</span>
                    <span className="text-sm font-bold">{source.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${source.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Generate Report</h2>
          <div className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <DollarSign className="w-4 h-4 mr-2" />
              Financial Report
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="w-4 h-4 mr-2" />
              Staff Report
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Bed className="w-4 h-4 mr-2" />
              Occupancy Report
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <ClipboardList className="w-4 h-4 mr-2" />
              Booking Report
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Custom Report
            </Button>
          </div>
        </div>
      </div>

      {/* Room Performance */}
      <Table
        data={roomPerformance}
        columns={roomPerformanceColumns}
        title="Room Performance"
        className="mb-8"
        hoverable={false}
      />

      {/* Recent Reports */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recent Reports</h2>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/5">
              <div className="flex items-center space-x-4">
                <FileText className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">{report.name}</p>
                  <div className="flex items-center space-x-3 mt-1">
                    <Chip variant="tonal" color="primary">{report.type}</Chip>
                    <span className="text-sm text-muted-foreground flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(report.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Chip variant="tonal" color="success">{report.status}</Chip>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}