'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/inputField'
import { Select } from '@/components/ui/select'
import { Dialog } from '@/components/ui/dialog'
import { Tabs } from '@/components/ui/tabs'
import { Chip } from '@/components/ui/chip'
import { User, Mail, Phone, MapPin, Shield, Edit, Save, X, Key, Bell, Settings, Calendar, Briefcase, Clock, Award } from 'lucide-react'

// Mock current user data (simulating logged-in user)
const currentUser = {
  id: 1,
  name: 'John Doe',
  role: 'Receptionist',
  status: 'Active',
  email: 'john.doe@hotel.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main St, City, State 12345',
  joinDate: '2023-01-15',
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
  avatar: null // No avatar for now
}

export default function ProfilePage() {
  const [user, setUser] = useState(currentUser)
  const [isEditing, setIsEditing] = useState(false)
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false)

  // Form states for editing
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    emergencyContact: user.emergencyContact
  })

  // Password change states
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleEditSave = () => {
    setUser({ ...user, ...editForm })
    setIsEditing(false)
  }

  const handleEditCancel = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      emergencyContact: user.emergencyContact
    })
    setIsEditing(false)
  }

  const handlePasswordChange = () => {
    // Mock password change - in real app, this would call an API
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match')
      return
    }
    alert('Password changed successfully!')
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setIsPasswordDialogOpen(false)
  }

  const personalInfoContent = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Personal Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <User className="w-5 h-5 mr-2" />
            Personal Information
          </h2>
          {!isEditing && (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          )}
        </div>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <User className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Full Name</p>
              {isEditing ? (
                <Input
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                />
              ) : (
                <p className="font-medium">{user.name}</p>
              )}
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Email</p>
              {isEditing ? (
                <Input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                />
              ) : (
                <p className="font-medium">{user.email}</p>
              )}
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              {isEditing ? (
                <Input
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                />
              ) : (
                <p className="font-medium">{user.phone}</p>
              )}
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Address</p>
              {isEditing ? (
                <Input
                  value={editForm.address}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                />
              ) : (
                <p className="font-medium">{user.address}</p>
              )}
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Emergency Contact</p>
              {isEditing ? (
                <Input
                  value={editForm.emergencyContact}
                  onChange={(e) => setEditForm({ ...editForm, emergencyContact: e.target.value })}
                />
              ) : (
                <p className="font-medium">{user.emergencyContact}</p>
              )}
            </div>
          </div>
        </div>
        {isEditing && (
          <div className="flex space-x-2 mt-6">
            <Button onClick={handleEditSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={handleEditCancel}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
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

  const accountSettingsContent = (
    <div className="space-y-6">
      {/* Password Change */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Key className="w-5 h-5 mr-2" />
          Change Password
        </h2>
        <p className="text-muted-foreground mb-4">Update your account password to keep your account secure.</p>
        <Button onClick={() => setIsPasswordDialogOpen(true)}>
          <Key className="w-4 h-4 mr-2" />
          Change Password
        </Button>
      </div>

      {/* Notification Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Bell className="w-5 h-5 mr-2" />
          Notification Preferences
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive notifications via email</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Task Reminders</p>
              <p className="text-sm text-muted-foreground">Get reminded about pending tasks</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </div>

      {/* Account Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Settings className="w-5 h-5 mr-2" />
          Account Status
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Account Status</p>
            <p className="text-sm text-muted-foreground">Your account is currently active</p>
          </div>
          <Chip variant="tonal" color="success">{user.status}</Chip>
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Last Login</p>
              <p className="text-sm text-muted-foreground">{user.lastLogin}</p>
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
          <Award className="w-5 h-5 mr-2" />
          Performance Overview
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
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{user.completedTasks}</p>
              <p className="text-sm text-muted-foreground">Completed Tasks</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{user.pendingTasks}</p>
              <p className="text-sm text-muted-foreground">Pending Tasks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2" />
          Certifications
        </h2>
        <div className="flex flex-wrap gap-2">
          {user.certifications.map((cert, index) => (
            <Chip key={index} variant="tonal" color="primary">
              {cert}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  )

  const tabs = [
    { id: 'personal', label: 'Personal Info', content: personalInfoContent },
    { id: 'account', label: 'Account Settings', content: accountSettingsContent },
    { id: 'performance', label: 'Performance', content: performanceContent },
  ]

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and account settings</p>
      </div>

      {/* Profile Header */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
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
            </div>
          </div>
        </div>
      </div>

      <Tabs variant='filled' tabs={tabs} defaultActiveId="personal" />

      {/* Password Change Dialog */}
      <Dialog
        isOpen={isPasswordDialogOpen}
        onClose={() => setIsPasswordDialogOpen(false)}
        title="Change Password"
        size="md"
        actions={
          <>
            <Button variant="outline" onClick={() => setIsPasswordDialogOpen(false)}>Cancel</Button>
            <Button onClick={handlePasswordChange}>Change Password</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            type="password"
            label="Current Password"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
          />
          <Input
            type="password"
            label="New Password"
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
          />
          <Input
            type="password"
            label="Confirm New Password"
            value={passwordForm.confirmPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
          />
        </div>
      </Dialog>
    </div>
  )
}
