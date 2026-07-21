'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const events = [
  {
    id: 1,
    title: 'Tech Career Summit 2026',
    type: 'Conference',
    date: '2026-08-15',
    time: '9:00 AM - 5:00 PM PST',
    location: 'Virtual + San Francisco',
    host: 'FindJobPro AI',
    attendees: 2450,
    maxAttendees: 5000,
    price: 'Free',
    speakers: [
      { name: 'Sarah Chen', role: 'VP of Engineering at Google', avatar: '👩‍💻' },
      { name: 'Mike Johnson', role: 'CTO at Stripe', avatar: '👨‍💼' },
    ],
    topics: ['AI in Tech', 'Career Growth', 'Interview Prep'],
    registered: false,
  },
  {
    id: 2,
    title: 'React Summit Workshop',
    type: 'Workshop',
    date: '2026-08-20',
    time: '2:00 PM - 6:00 PM PST',
    location: 'Virtual',
    host: 'React Community',
    attendees: 890,
    maxAttendees: 1000,
    price: '$49',
    speakers: [
      { name: 'Dan Abramov', role: 'React Core Team', avatar: '⚛️' },
    ],
    topics: ['React 20', 'Server Components', 'Performance'],
    registered: true,
  },
  {
    id: 3,
    title: 'Salary Negotiation Masterclass',
    type: 'Webinar',
    date: '2026-08-25',
    time: '12:00 PM - 1:30 PM PST',
    location: 'Virtual',
    host: 'Career Pro Academy',
    attendees: 1560,
    maxAttendees: 2000,
    price: 'Free',
    speakers: [
      { name: 'Lisa Park', role: 'Career Coach & Author', avatar: '📚' },
    ],
    topics: ['Negotiation Tactics', 'Market Research', 'Counter-offers'],
    registered: false,
  },
  {
    id: 4,
    title: 'AI in Hiring: Panel Discussion',
    type: 'Panel',
    date: '2026-09-01',
    time: '3:00 PM - 4:30 PM PST',
    location: 'Virtual',
    host: 'TechLeaders Forum',
    attendees: 780,
    maxAttendees: 1500,
    price: 'Free',
    speakers: [
      { name: 'Dr. Emily Davis', role: 'AI Researcher at OpenAI', avatar: '🤖' },
      { name: 'James Wilson', role: 'HR Tech Founder', avatar: '💼' },
      { name: 'Maria Garcia', role: 'DEI Leader at Netflix', avatar: '🌍' },
    ],
    topics: ['AI Screening', 'Bias in AI', 'Future of Hiring'],
    registered: false,
  },
  {
    id: 5,
    title: 'Virtual Job Fair: Tech Edition',
    type: 'Job Fair',
    date: '2026-09-10',
    time: '10:00 AM - 4:00 PM PST',
    location: 'Virtual',
    host: 'FindJobPro AI',
    attendees: 3200,
    maxAttendees: 10000,
    price: 'Free',
    speakers: [],
    topics: ['Hiring', 'Networking', 'Career Opportunities'],
    registered: false,
    companies: ['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Netflix'],
  },
]

const eventTypes = ['All', 'Conference', 'Workshop', 'Webinar', 'Panel', 'Job Fair']

export default function EventsPage() {
  const [filter, setFilter] = useState('All')
  const [showDetailModal, setShowDetailModal] = useState<number | null>(null)

  const filtered = filter === 'All' 
    ? events 
    : events.filter(e => e.type === filter)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Events & Webinars 📅</h1>
          <p className="text-text-secondary">Attend career events, workshops, and virtual job fairs</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          📤 Host an Event
        </motion.button>
      </div>

      {/* Upcoming Featured Event */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded-full bg-primary text-white text-xs font-semibold">Featured</span>
          <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-semibold">Free</span>
        </div>
        <h2 className="text-2xl font-bold text-text mb-2">{events[0].title}</h2>
        <p className="text-text-secondary mb-4">
          Join {events[0].attendees.toLocaleString()}+ attendees for the biggest tech career event of the year.
          Network with industry leaders and learn about the latest trends.
        </p>
        <div className="flex items-center gap-6 text-sm text-text-secondary mb-4">
          <span>📅 {formatDate(events[0].date)}</span>
          <span>🕐 {events[0].time}</span>
          <span>📍 {events[0].location}</span>
        </div>
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-xl btn-gradient font-semibold"
          >
            Register Now
          </motion.button>
          <span className="text-sm text-text-secondary">
            {events[0].attendees.toLocaleString()} / {events[0].maxAttendees.toLocaleString()} registered
          </span>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto">
        {eventTypes.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              filter === type
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                event.type === 'Conference' ? 'bg-primary/10 text-primary' :
                event.type === 'Workshop' ? 'bg-secondary/10 text-secondary' :
                event.type === 'Webinar' ? 'bg-success/10 text-success' :
                event.type === 'Panel' ? 'bg-warning/10 text-warning' :
                'bg-error/10 text-error'
              }`}>
                {event.type}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                event.price === 'Free' ? 'bg-success/10 text-success' : 'bg-background text-text-secondary'
              }`}>
                {event.price}
              </span>
              {event.registered && (
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  ✓ Registered
                </span>
              )}
            </div>

            <h3 className="font-bold text-text mb-2">{event.title}</h3>
            
            <div className="space-y-2 text-sm text-text-secondary mb-4">
              <div className="flex items-center gap-2">
                <span>📅</span> {formatDate(event.date)}
              </div>
              <div className="flex items-center gap-2">
                <span>🕐</span> {event.time}
              </div>
              <div className="flex items-center gap-2">
                <span>📍</span> {event.location}
              </div>
            </div>

            {/* Speakers */}
            {event.speakers.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm text-text-secondary">Speakers:</span>
                <div className="flex -space-x-2">
                  {event.speakers.slice(0, 3).map((speaker, idx) => (
                    <div key={idx} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary 
                                              flex items-center justify-center text-sm border-2 border-surface">
                      {speaker.avatar}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-text-secondary">
                  {event.speakers.slice(0, 2).map(s => s.name.split(' ')[0]).join(', ')}
                  {event.speakers.length > 2 && ` +${event.speakers.length - 2}`}
                </span>
              </div>
            )}

            {/* Companies for Job Fair */}
            {event.companies && (
              <div className="mb-4">
                <div className="text-sm text-text-secondary mb-2">Companies attending:</div>
                <div className="flex flex-wrap gap-1">
                  {event.companies.slice(0, 4).map((company) => (
                    <span key={company} className="px-2 py-0.5 rounded-full bg-background text-xs text-text-secondary">
                      {company}
                    </span>
                  ))}
                  {event.companies.length > 4 && (
                    <span className="px-2 py-0.5 rounded-full bg-background text-xs text-text-secondary">
                      +{event.companies.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Topics */}
            <div className="flex flex-wrap gap-1 mb-4">
              {event.topics.map((topic) => (
                <span key={topic} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                  {topic}
                </span>
              ))}
            </div>

            {/* Attendance */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-text-secondary mb-1">
                <span>{event.attendees.toLocaleString()} registered</span>
                <span>{event.maxAttendees.toLocaleString()} max</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-2.5 rounded-xl font-semibold transition-all ${
                event.registered 
                  ? 'bg-success/10 text-success border border-success/20'
                  : event.attendees >= event.maxAttendees
                    ? 'bg-border text-text-secondary cursor-not-allowed'
                    : 'btn-gradient'
              }`}
              disabled={event.attendees >= event.maxAttendees && !event.registered}
            >
              {event.registered ? '✓ View Details' : 
               event.attendees >= event.maxAttendees ? 'Full' : 'Register'}
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* My Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">📖 My Registered Events</h2>
        {events.filter(e => e.registered).length > 0 ? (
          <div className="space-y-3">
            {events.filter(e => e.registered).map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📅</span>
                  <div>
                    <div className="font-medium text-text">{event.title}</div>
                    <div className="text-sm text-text-secondary">{formatDate(event.date)} • {event.time}</div>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 rounded-xl btn-gradient text-sm font-semibold"
                >
                  Join Event
                </motion.button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-text-secondary text-center py-4">
            You haven&apos;t registered for any events yet. Browse events above to get started!
          </p>
        )}
      </motion.div>
    </div>
  )
}
