'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                'July', 'August', 'September', 'October', 'November', 'December']

const scheduledInterviews = [
  {
    id: 1,
    candidate: 'Alice Johnson',
    company: 'TechCorp',
    position: 'Senior React Developer',
    date: '2026-07-22',
    time: '10:00 AM',
    type: 'Technical',
    status: 'confirmed',
    logo: '🏢',
  },
  {
    id: 2,
    candidate: 'Bob Smith',
    company: 'InnovateLabs',
    position: 'AI Engineer',
    date: '2026-07-23',
    time: '2:00 PM',
    type: 'Behavioral',
    status: 'pending',
    logo: '🤖',
  },
  {
    id: 3,
    candidate: 'Carol Williams',
    company: 'TechCorp',
    position: 'Full Stack Developer',
    date: '2026-07-25',
    time: '11:00 AM',
    type: 'System Design',
    status: 'confirmed',
    logo: '🏢',
  },
]

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM',
]

export default function InterviewSchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 1))
  const [selectedDate, setSelectedDate] = useState<number | null>(22)
  const [showScheduleModal, setShowScheduleModal] = useState(false)

  const today = new Date()
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return scheduledInterviews.filter(i => i.date === dateStr)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Interview Schedule 📅</h1>
          <p className="text-text-secondary">Manage your upcoming interviews</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowScheduleModal(true)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          + Schedule Interview
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border"
        >
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-background transition-colors">
              ◀
            </button>
            <h2 className="text-lg font-bold text-text">
              {months[month]} {year}
            </h2>
            <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-background transition-colors">
              ▶
            </button>
          </div>

          {/* Days Header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-text-secondary py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const events = getEventsForDate(day)
              const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
              const isSelected = day === selectedDate

              return (
                <motion.button
                  key={day}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all ${
                    isSelected
                      ? 'bg-primary text-white'
                      : isToday
                        ? 'bg-primary/10 text-primary border border-primary/30'
                        : events.length > 0
                          ? 'bg-secondary/10 hover:bg-secondary/20 text-text'
                          : 'hover:bg-background text-text'
                  }`}
                >
                  <span className={`text-sm font-medium ${isSelected ? 'text-white' : ''}`}>
                    {day}
                  </span>
                  {events.length > 0 && (
                    <div className={`flex gap-0.5 mt-0.5`}>
                      {events.slice(0, 3).map((_, idx) => (
                        <span key={idx} className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-primary'
                        }`} />
                      ))}
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Upcoming Interviews */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <h3 className="font-bold text-text">Upcoming Interviews</h3>
          
          {scheduledInterviews.map((interview, index) => (
            <motion.div
              key={interview.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="p-4 rounded-xl bg-surface border border-border"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 
                                flex items-center justify-center text-lg">
                  {interview.logo}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-text text-sm">{interview.candidate}</div>
                  <div className="text-xs text-text-secondary">{interview.position}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <span>📅 {interview.date}</span>
                <span>🕐 {interview.time}</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  interview.type === 'Technical' ? 'bg-primary/10 text-primary' :
                  interview.type === 'Behavioral' ? 'bg-secondary/10 text-secondary' :
                  'bg-warning/10 text-warning'
                }`}>
                  {interview.type}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  interview.status === 'confirmed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                }`}>
                  {interview.status}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowScheduleModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md p-6 rounded-2xl bg-surface border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Schedule Interview</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Candidate</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                   focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Alice Johnson - Senior React Developer</option>
                  <option>Bob Smith - AI Engineer</option>
                  <option>Carol Williams - Full Stack Developer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Interview Type</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                   focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Technical</option>
                  <option>Behavioral</option>
                  <option>System Design</option>
                  <option>Culture Fit</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Time</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                     focus:outline-none focus:ring-2 focus:ring-primary/50">
                    {timeSlots.map((slot) => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Duration</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                   focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>30 minutes</option>
                  <option>45 minutes</option>
                  <option>1 hour</option>
                  <option>1.5 hours</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Add any additional notes..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all font-medium"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
                >
                  Schedule
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
