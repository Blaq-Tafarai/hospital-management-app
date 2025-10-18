'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { Chip } from '@/components/ui/chip'
import { Badge } from '@/components/ui/badge'
import { Bell, Check, CheckCheck, AlertTriangle, Info, Calendar, Wrench, MessageSquare, Trash2, Filter } from 'lucide-react'

// Mock notifications data
const mockNotifications = [
  {
    id: 1,
    type: 'booking',
    title: 'New Booking Confirmed',
    message: 'Room 305 has been booked for Mr. Johnson from Dec 15-18, 2024',
    timestamp: '2024-10-03T10:30:00Z',
    read: false,
    priority: 'high',
    icon: Calendar
  },
  {
    id: 2,
    type: 'maintenance',
    title: 'Maintenance Request',
    message: 'Room 412 requires plumbing repair - reported by housekeeping',
    timestamp: '2024-10-03T09:15:00Z',
    read: false,
    priority: 'medium',
    icon: Wrench
  },
  {
    id: 3,
    type: 'system',
    title: 'System Update Completed',
    message: 'Hotel management system has been updated to version 2.1.4',
    timestamp: '2024-10-02T16:45:00Z',
    read: true,
    priority: 'low',
    icon: Info
  },
  {
    id: 4,
    type: 'booking',
    title: 'Check-out Reminder',
    message: 'Guest in Room 205 scheduled to check out at 11:00 AM today',
    timestamp: '2024-10-02T08:00:00Z',
    read: true,
    priority: 'medium',
    icon: Calendar
  },
  {
    id: 5,
    type: 'alert',
    title: 'Low Inventory Alert',
    message: 'Towels stock is below minimum threshold (45 remaining)',
    timestamp: '2024-10-01T14:20:00Z',
    read: false,
    priority: 'high',
    icon: AlertTriangle
  },
  {
    id: 6,
    type: 'message',
    title: 'New Guest Message',
    message: 'Message from guest in Room 108 regarding room temperature',
    timestamp: '2024-10-01T11:30:00Z',
    read: true,
    priority: 'low',
    icon: MessageSquare
  },
  {
    id: 7,
    type: 'booking',
    title: 'Reservation Modified',
    message: 'Reservation for Room 301 extended by 2 nights',
    timestamp: '2024-09-30T13:45:00Z',
    read: true,
    priority: 'medium',
    icon: Calendar
  },
  {
    id: 8,
    type: 'maintenance',
    title: 'Equipment Check Required',
    message: 'Monthly HVAC system inspection due this week',
    timestamp: '2024-09-29T10:00:00Z',
    read: true,
    priority: 'low',
    icon: Wrench
  }
]

type NotificationType = 'all' | 'booking' | 'maintenance' | 'system' | 'alert' | 'message'
type ReadStatus = 'all' | 'read' | 'unread'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filterType, setFilterType] = useState<NotificationType>('all')
  const [filterRead, setFilterRead] = useState<ReadStatus>('all')

  const filteredNotifications = useMemo(() => {
    return notifications.filter(notification => {
      const typeMatch = filterType === 'all' || notification.type === filterType
      const readMatch = filterRead === 'all' ||
        (filterRead === 'read' && notification.read) ||
        (filterRead === 'unread' && !notification.read)
      return typeMatch && readMatch
    })
  }, [notifications, filterType, filterRead])

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(notif => notif.id !== id))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'error'
      case 'medium': return 'warning'
      case 'low': return 'info'
      default: return 'default'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'booking': return 'primary'
      case 'maintenance': return 'warning'
      case 'system': return 'info'
      case 'alert': return 'error'
      case 'message': return 'success'
      default: return 'default'
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold flex items-center">
            <Bell className="w-6 h-6 mr-2" />
            Notifications
          </h1>
          <p className="text-muted-foreground">Stay updated with hotel activities and alerts</p>
        </div>
        <div className="flex items-center space-x-4">
          {unreadCount > 0 && (
            <Chip variant='tonal' color="error" className="px-2 py-1">
              {unreadCount} unread
            </Chip>
          )}
          <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <CheckCheck className="w-4 h-4 mr-2" />
            Mark All Read
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-4">
            <Select
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'booking', label: 'Bookings' },
                { value: 'maintenance', label: 'Maintenance' },
                { value: 'system', label: 'System' },
                { value: 'alert', label: 'Alerts' },
                { value: 'message', label: 'Messages' }
              ]}
              value={filterType}
              onChange={(value) => setFilterType(value as NotificationType)}
              placeholder="Filter by type"
            />
            <Select
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'unread', label: 'Unread' },
                { value: 'read', label: 'Read' }
              ]}
              value={filterRead}
              onChange={(value) => setFilterRead(value as ReadStatus)}
              placeholder="Filter by status"
            />
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No notifications found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => {
            const IconComponent = notification.icon
            return (
              <div
                key={notification.id}
                className={`bg-card border border-border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${
                  !notification.read ? 'border-l-4 border-l-primary bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-full ${
                    notification.read ? 'bg-muted' : 'bg-primary/10'
                  }`}>
                    <IconComponent className={`w-5 h-5 ${
                      notification.read ? 'text-muted-foreground' : 'text-primary'
                    }`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className={`font-semibold ${
                            notification.read ? 'text-foreground' : 'text-foreground'
                          }`}>
                            {notification.title}
                          </h3>
                          <Chip
                            variant="tonal"
                            color={getPriorityColor(notification.priority)}
                            size="sm"
                          >
                            {notification.priority}
                          </Chip>
                          <Chip
                            variant="tonal"
                            color={getTypeColor(notification.type)}
                            size="sm"
                          >
                            {notification.type}
                          </Chip>
                        </div>
                        <p className={`text-sm mb-2 ${
                          notification.read ? 'text-muted-foreground' : 'text-foreground'
                        }`}>
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatTimestamp(notification.timestamp)}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                            className="text-primary hover:text-primary/80"
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-destructive hover:text-destructive/80"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{notifications.length}</div>
          <div className="text-sm text-muted-foreground">Total Notifications</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-error">{unreadCount}</div>
          <div className="text-sm text-muted-foreground">Unread</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning">
            {notifications.filter(n => n.priority === 'high').length}
          </div>
          <div className="text-sm text-muted-foreground">High Priority</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-info">
            {notifications.filter(n => n.type === 'booking').length}
          </div>
          <div className="text-sm text-muted-foreground">Booking Related</div>
        </div>
      </div>
    </div>
  )
}
