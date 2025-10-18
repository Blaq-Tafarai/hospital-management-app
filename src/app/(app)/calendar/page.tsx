
"use client";

import React, { useState } from 'react';
import { Dropdown } from '@/components/ui/dropdown';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';
import  InputField from '@/components/ui/inputField';
import DatePicker from '@/components/ui/datepicker';
import { Toast } from '@/components/ui/toast';

const categories = [
  { name: 'Training', color: 'bg-primary', textColor: 'text-primary-foreground' },
  { name: 'Meeting', color: 'bg-secondary', textColor: 'text-secondary-foreground' },
  { name: 'Guest Service', color: 'bg-accent', textColor: 'text-accent-foreground' },
  { name: 'Maintenance', color: 'bg-destructive', textColor: 'text-destructive-foreground' },
  { name: 'Event', color: 'bg-muted', textColor: 'text-muted-foreground' },
];

const events = [
  { date: 5, time: '2:00 PM - 4:00 PM', title: 'Fire Safety Training', category: 'Training' },
  { date: 7, time: '12:00 PM', title: 'VIP Guest Arrival', category: 'Meeting' },
  { date: 10, time: '10:00 AM - 5:00 PM', title: 'Team Building Activity', category: 'Event' },
  { date: 12, time: '9:00 AM - 11:00 AM', title: 'Inventory Check', category: 'Maintenance' },
  { date: 15, time: '11:00 AM - 1:00 PM', title: 'Housekeeping Training', category: 'Training' },
  { date: 18, time: '10:00 AM - 12:00 PM', title: 'Marketing Strategy Meeting', category: 'Meeting' },
  { date: 21, time: '9:00 AM - 10:00 AM', title: 'Staff Meeting', category: 'Meeting' },
  { date: 22, time: '', title: 'Guest Welcome Event', category: 'Guest Service' },
  { date: 23, time: '11:00 AM - 1:00 PM', title: 'Maintenance Check', category: 'Maintenance' },
  { date: 24, time: '', title: 'Fire Drill', category: 'Maintenance' },
  { date: 29, time: '11:00 AM - 1:00 PM', title: 'Monthly Performance Review', category: 'Meeting' },
  { date: 30, time: '5:00 PM - 7:00 PM', title: 'End of Month Celebration', category: 'Event' },
];

function getCategoryColor(categoryName: string) {
  const category = categories.find((c) => c.name === categoryName);
  return category ? category.color : 'bg-gray-200';
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getStartDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}



export default function CalendarPage() {
  const [currentYear, setCurrentYear] = useState(2028);
  const [currentMonth, setCurrentMonth] = useState(5); // June (0-based index)
  const [activeTab, setActiveTab] = useState('Month');
  const [selectedDay, setSelectedDay] = useState(new Date(2028, 5, 1)); // Default to first day of month
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [eventDate, setEventDate] = useState(new Date());
  const [eventTime, setEventTime] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);

  const handleDateChange = (selectedDates: Date[], dateStr: string) => {
    if (selectedDates.length > 0) {
      setEventDate(selectedDates[0]);
    } else {
      setEventDate(new Date());
    }
  };

  const handleTimeChange = (selectedDates: Date[], dateStr: string) => {
    if (selectedDates.length > 0) {
      const timeString = selectedDates[0].toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setEventTime(timeString);
    } else {
      setEventTime('');
    }
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const startDay = getStartDay(currentYear, currentMonth);

  // Dropdown options for categories including 'All Categories'
  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...categories.map((cat) => ({ value: cat.name, label: cat.name })),
  ];

  // Filter events based on selectedCategory
  const filteredEvents = selectedCategory === 'all' ? events : events.filter((e) => e.category === selectedCategory);

  // Generate calendar days with events
  const calendarDays = [];
  for (let i = 1; i <= daysInMonth; i++) {
    const dayEvents = filteredEvents.filter((e) => e.date === i);
    calendarDays.push(
      <div key={i} className="border border-border rounded-md p-1 min-h-[80px] relative">
        <div className="text-xs font-semibold mb-1">{i}</div>
        {dayEvents.map((event, idx) => (
          <div
            key={idx}
            className={`${getCategoryColor(event.category)} rounded-md p-1 mb-1 text-xs cursor-pointer`}
            title={`${event.time} - ${event.title}`}
            onClick={() => { setSelectedEvent(event); setIsEventDialogOpen(true); }}
          >
            <div className="font-semibold mb-1">{event.time}</div>
            <div>{event.title}</div>
            <div className="text-base pt-10">{event.category}</div>
          </div>
        ))}
      </div>
    );
  }

  // Fill empty days before the start of the month
  const emptyDays = [];
  for (let i = 0; i < startDay; i++) {
    emptyDays.push(<div key={`empty-${i}`} className="p-1 bg-transparent"></div>);
  }

  // Month names for display
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Handlers for previous and next month buttons
  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentYear(currentYear - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentYear(currentYear + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('Schedule added successfully!');
    setShowToast(true);
    setIsDialogOpen(false);
  };

  return (
    <div className="flex h-full p-6 gap-6">
      {/* Left Sidebar */}
      <div className="w-64 flex flex-col border-r card pr-6">
        {/* Month Calendar */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={handlePrevMonth}
              className="px-2 rounded-md text-froreground bg-background hover:bg-black/10 focus:outline-none cursor-pointer"
              aria-label="Previous Month"
            >
              &#8592;
            </button>
            <div className="text-lg font-semibold">
              {monthNames[currentMonth]} {currentYear}
            </div>
            <button
              onClick={handleNextMonth}
              className="px-2 rounded-md text-froreground bg-background hover:bg-black/10 focus:outline-none cursor-pointer"
              aria-label="Next Month"
            >
              &#8594;
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="font-semibold">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {/* Empty days before month start */}
            {emptyDays}
            {/* Days */}
            {Array.from({ length: daysInMonth }, (_, i) => (
              <div
                key={i}
                className={`p-1 rounded cursor-pointer hover:bg-muted ${
                  i + 1 === 6 ? 'bg-primary text-primary-foreground font-semibold' : ''
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div>
          <div className="text-sm font-bold mb-4">Category</div>
          <ul>
            {categories.map((cat) => (
              <li key={cat.name} className="flex items-center mb-6 cursor-pointer">
                <span className={`inline-block w-3 h-3 rounded-full mr-2 ${cat.color}`}></span>
                <span className="text-sm">{cat.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main Schedule Area */}
      <div className="flex-1 pl-6 flex flex-col card">
        {/* Header with Tabs and Add Schedule Button */}
        <div className="flex items-center justify-end space-x-4 mb-10">
          <div className="flex items-center space-x-4">
            <div className="flex text-sm font-semibold bg-background rounded-md p-2">
              <button
                className={`px-3 py-1 cursor-pointer rounded-l ${
                  activeTab === 'Day' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
                onClick={() => setActiveTab('Day')}
              >
                Day
              </button>
              <button
                className={`px-3 py-1 cursor-pointer ${
                  activeTab === 'Week' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
                onClick={() => setActiveTab('Week')}
              >
                Week
              </button>
              <button
                className={`px-3 py-1 cursor-pointer rounded-r ${
                  activeTab === 'Month' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
                onClick={() => setActiveTab('Month')}
              >
                Month
              </button>
          </div>
            <div className="w-48">
              <Dropdown
                options={categoryOptions}
                value={selectedCategory}
                onChange={(val) => setSelectedCategory(val)}
                size="md"
              />
            </div>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>Add Schedule</Button>
        </div>

        {/* Schedule View */}
        <div className="flex-1 flex flex-col text-xs">
          {activeTab === 'Day' && (
            <div>
              <div className="mb-2 font-semibold">
                {selectedDay.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div>
                {filteredEvents
                  .filter((e) => e.date === selectedDay.getDate())
                  .map((event, idx) => (
                    <div
                      key={idx}
                      className={`${getCategoryColor(event.category)} rounded-md p-2 mb-2 text-xs cursor-pointer`}
                      title={`${event.time} - ${event.title}`}
                      onClick={() => { setSelectedEvent(event); setIsEventDialogOpen(true); }}
                    >
                      <div className="font-semibold">{event.time}</div>
                      <div>{event.title}</div>
                    </div>
                  ))}
                {filteredEvents.filter((e) => e.date === selectedDay.getDate()).length === 0 && (
                  <div className="text-gray-500">No events for this day.</div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'Week' && (
            <div>
              <div className="mb-2 font-semibold">
                Week of {selectedDay.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 7 }).map((_, i) => {
                  const dayDate = new Date(selectedDay);
                  dayDate.setDate(selectedDay.getDate() - selectedDay.getDay() + i);
                  const dayEvents = filteredEvents.filter((e) => e.date === dayDate.getDate());
                  return (
                    <div key={i} className="border border-border rounded-md p-1 min-h-[80px] relative">
                      <div className="text-xs font-semibold mb-1">
                        {dayDate.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' })}
                      </div>
                      {dayEvents.map((event, idx) => (
                        <div
                          key={idx}
                          className={`${getCategoryColor(event.category)} rounded-md p-1 mb-1 text-xs cursor-pointer`}
                          title={`${event.time} - ${event.title}`}
                          onClick={() => { setSelectedEvent(event); setIsEventDialogOpen(true); }}
                        >
                          <div className="font-semibold">{event.time}</div>
                          <div>{event.title}</div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'Month' && (
            <>
              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-1 text-xs font-semibold pb-1">
                {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                  <div key={day} className="text-center">
                    {day}
                  </div>
                ))}
              </div>

              {/* Empty days before month start */}
              <div className="grid grid-cols-7 gap-1">{emptyDays}</div>

              {/* Days with events */}
              <div className="grid grid-cols-7 gap-1">{calendarDays}</div>
            </>
          )}


        </div>
      </div>

      <Dialog size={'xl'} isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} title="Add Schedule" actions={
              <>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit}>Confirm</Button>
              </>
            }>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4">
            <InputField variant='filled' label="Title" name="title" placeholder='Enter title' onChange={(e) => setTitle(e.target.value)} />
            <Select variant='filled' clearable searchable options={categoryOptions} label="Category" value={selectedCategory} onChange={(val) => {
                if (typeof val === 'string') {
                  setSelectedCategory(val);
                } else if (Array.isArray(val) && val.length > 0) {
                  setSelectedCategory(val[0]);
                }
              }} />
            <DatePicker  id="date-filter" mode="single" placeholder="Select date" label="Date Filter" onChange={handleDateChange} />
            <DatePicker  id="time-filter" mode="time" placeholder="Select time" label="Time Filter" onChange={handleTimeChange} />
          </div>
        </form>
      </Dialog>

      {selectedEvent && (
        <Dialog size={'md'} isOpen={isEventDialogOpen} onClose={() => setIsEventDialogOpen(false)} title="Event Details" actions={
          <Button onClick={() => setIsEventDialogOpen(false)}>Close</Button>
        }>
          <div className="space-y-4">
            <div><strong>Title:</strong> {selectedEvent.title}</div>
            <div><strong>Time:</strong> {selectedEvent.time || 'All day'}</div>
            <div><strong>Category:</strong> {selectedEvent.category}</div>
          </div>
        </Dialog>
      )}

      {showToast && (
        <Toast variant="success" message={toastMessage} onClose={() => setShowToast(false)} />
      )}
    </div>
  );
}
