'use client'

import { useParams, useRouter } from 'next/navigation'
import { useMemo } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { Tabs } from '@/components/ui/tabs'
import { ArrowLeft, Edit, Mail, User, Calendar, Phone, MapPin, Briefcase, Clock, Shield, Activity, FileText, Award, TrendingUp } from 'lucide-react'

// Mock user data with extended information
const users = [
  { 
    id: 1, 
    name: 'John Doe', 
    role: 'Receptionist', 
    status: 'Active', 
    email: 'john.doe@hotel.com', 
    joinDate: '2023-01-15', 
    phone: '+1 (555) 123-4567', 
    address: '123 Main St, City, State 12345',
    department: 'Front Desk',
    employeeId: 'EMP001',
    manager: 'Sarah Wilson',
    workSchedule: 'Monday - Friday, 9AM - 5PM',
    performanceScore: 4.5,
    completedTasks: 342,
    pendingTasks: 8,
    lastLogin: '2025-10-03 14:30',
    emergencyContact: 'Jane Doe - (555) 111-2222',
    certifications: ['Customer Service Excellence', 'PMS Training', 'Fire Safety'],
    recentActivity: [
      { action: 'Checked in Guest #4523', time: '2 hours ago' },
      { action: 'Processed payment for Room 305', time: '4 hours ago' },
      { action: 'Updated guest preferences', time: '1 day ago' }
    ]
  },
  { 
    id: 2, 
    name: 'Jane Smith', 
    role: 'Housekeeper', 
    status: 'Active', 
    email: 'jane.smith@hotel.com', 
    joinDate: '2023-02-20', 
    phone: '+1 (555) 234-5678', 
    address: '456 Oak Ave, City, State 12345',
    department: 'Housekeeping',
    employeeId: 'EMP002',
    manager: 'Lisa Davis',
    workSchedule: 'Tuesday - Saturday, 8AM - 4PM',
    performanceScore: 4.8,
    completedTasks: 856,
    pendingTasks: 12,
    lastLogin: '2025-10-03 08:15',
    emergencyContact: 'Mark Smith - (555) 222-3333',
    certifications: ['Housekeeping Standards', 'Hazardous Materials', 'Quality Assurance'],
    recentActivity: [
      { action: 'Completed Room 412 cleaning', time: '1 hour ago' },
      { action: 'Reported maintenance issue', time: '3 hours ago' },
      { action: 'Inventory check completed', time: '5 hours ago' }
    ]
  },
  { 
    id: 3, 
    name: 'Mike Johnson', 
    role: 'Receptionist', 
    status: 'Inactive', 
    email: 'mike.johnson@hotel.com', 
    joinDate: '2022-11-10', 
    phone: '+1 (555) 345-6789', 
    address: '789 Pine Rd, City, State 12345',
    department: 'Front Desk',
    employeeId: 'EMP003',
    manager: 'Sarah Wilson',
    workSchedule: 'N/A',
    performanceScore: 3.9,
    completedTasks: 1204,
    pendingTasks: 0,
    lastLogin: '2025-09-15 16:45',
    emergencyContact: 'Emily Johnson - (555) 333-4444',
    certifications: ['Basic Training'],
    recentActivity: [
      { action: 'Account deactivated', time: '19 days ago' }
    ]
  },
]

export default function UserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = parseInt(params.id as string)

  const user = useMemo(() => {
    return users.find(u => u.id === userId) || users[0]
  }, [userId])

  const overviewContent = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Contact Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Mail className="w-5 h-5 mr-2" />
          Contact Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{user.phone}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium">{user.address}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Emergency Contact</p>
              <p className="font-medium">{user.emergencyContact}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Employment Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Briefcase className="w-5 h-5 mr-2" />
          Employment Details
        </h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <User className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium">{user.role}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Briefcase className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="font-medium">{user.department}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <User className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Manager</p>
              <p className="font-medium">{user.manager}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Join Date</p>
              <p className="font-medium">{new Date(user.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Work Schedule</p>
              <p className="font-medium">{user.workSchedule}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const performanceContent = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Performance Metrics */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2" />
          Performance Metrics
        </h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Overall Rating</span>
              <span className="text-sm font-bold">{user.performanceScore}/5.0</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${(user.performanceScore / 5) * 100}%` }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Task Completion Rate</span>
              <span className="text-sm font-bold">97%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '97%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Punctuality</span>
              <span className="text-sm font-bold">95%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '95%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Customer Satisfaction</span>
              <span className="text-sm font-bold">4.7/5.0</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }}></div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border">
          <h3 className="font-semibold mb-3">Certifications & Training</h3>
          <div className="flex flex-wrap gap-2">
            {user.certifications.map((cert, index) => (
              <Chip key={index} variant="tonal" color="primary">
                {cert}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {/* Task Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2" />
          Task Overview
        </h2>
        <div className="space-y-4">
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-lg">{user.completedTasks}</span>
              <Activity className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-muted-foreground">Total Completed Tasks</p>
          </div>
          
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-lg">{user.pendingTasks}</span>
              <Clock className="w-5 h-5 text-orange-500" />
            </div>
            <p className="text-sm text-muted-foreground">Pending Tasks</p>
          </div>
          
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-lg">24 days</span>
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-sm text-muted-foreground">Average Task Completion Time</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <h3 className="font-semibold mb-3">Recent Tasks</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium">Guest check-in process</p>
                <p className="text-xs text-muted-foreground">Completed 2 hours ago</p>
              </div>
              <Chip variant="tonal" color="success">Done</Chip>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium">Room assignment update</p>
                <p className="text-xs text-muted-foreground">Due in 3 hours</p>
              </div>
              <Chip variant="tonal" color="primary">In Progress</Chip>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium">Weekly inventory report</p>
                <p className="text-xs text-muted-foreground">Due tomorrow</p>
              </div>
              <Chip variant="tonal" color="primary">Pending</Chip>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const activityContent = (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Activity className="w-5 h-5 mr-2" />
        Recent Activity
      </h2>
      <div className="space-y-4">
        {user.recentActivity.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3 pb-4 border-b border-border last:border-0">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="font-medium">{activity.action}</p>
              <p className="text-sm text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const tabs = [
    { id: 'overview', label: 'Overview', content: overviewContent },
    { id: 'activity', label: 'Recent Activity', content: activityContent },
    { id: 'performance', label: 'Performance & Tasks', content: performanceContent },
  ]

  if (!user) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">User Not Found</h1>
          <Button onClick={() => router.push('/users')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Users
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <ArrowLeft className='w-4 h-4 hover:text-foreground/70 cursor-pointer' onClick={() => window.history.back()} />
          <h1 className="text-xl font-bold">User Details</h1>
        </div>

        {/* Breadcrumbs can go here if needed */}
        <div className="flex items-center space-x-2 mb-6">
          <Link href="/users" className="text-sm text-primary hover:text-primary/80">Users</Link>
          <span className="mx-2">/</span>
          <span className="text-sm">{user.name}</span>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-muted-foreground mt-1">{user.employeeId} • {user.department}</p>
                <div className="flex items-center space-x-3 mt-3">
                  <Chip variant="tonal" color="primary">{user.role}</Chip>
                  <Chip
                    variant="tonal"
                    color={user.status === 'Active' ? 'success' : 'error'}
                  >
                    {user.status}
                  </Chip>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Last active: {user.lastLogin}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
              <Button>
                <Edit className="w-4 h-4 mr-2" />
                Edit User
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Performance</p>
              <p className="text-2xl font-bold">{user.performanceScore}/5.0</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Completed Tasks</p>
              <p className="text-2xl font-bold">{user.completedTasks}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending Tasks</p>
              <p className="text-2xl font-bold">{user.pendingTasks}</p>
            </div>
            <FileText className="w-8 h-8 text-orange-500" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Certifications</p>
              <p className="text-2xl font-bold">{user.certifications.length}</p>
            </div>
            <Award className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      <Tabs tabs={tabs} defaultActiveId="overview" />
    </div>
  )
}