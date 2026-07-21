'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const mentors = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'VP of Engineering at Google',
    avatar: '👩‍💻',
    expertise: ['Engineering Leadership', 'System Design', 'Career Growth'],
    experience: '15+ years',
    rating: 4.9,
    reviews: 128,
    mentees: 45,
    availability: 'Available',
    responseTime: '< 24 hours',
    bio: 'Passionate about helping engineers grow into leadership roles. Former Tech Lead at Meta with experience scaling teams from 5 to 50+.',
  },
  {
    id: 2,
    name: 'Mike Johnson',
    role: 'CTO at Stripe',
    avatar: '👨‍💼',
    expertise: ['Technical Strategy', 'Startup Leadership', 'FinTech'],
    experience: '18+ years',
    rating: 4.8,
    reviews: 89,
    mentees: 32,
    availability: 'Limited',
    responseTime: '< 48 hours',
    bio: 'Building and scaling engineering organizations. Previously at PayPal and Square. Love mentoring the next generation of tech leaders.',
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    role: 'AI Researcher at OpenAI',
    avatar: '🤖',
    expertise: ['Machine Learning', 'AI Career', 'Research'],
    experience: '12+ years',
    rating: 4.9,
    reviews: 156,
    mentees: 67,
    availability: 'Available',
    responseTime: '< 24 hours',
    bio: 'PhD in Computer Science from Stanford. Published 20+ papers on AI. Passionate about making AI accessible and ethical.',
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'Senior Director at Netflix',
    avatar: '🎬',
    expertise: ['Product Engineering', 'Team Building', 'Culture'],
    experience: '14+ years',
    rating: 4.7,
    reviews: 78,
    mentees: 28,
    availability: 'Waitlist',
    responseTime: '1 week',
    bio: 'Building high-performing engineering teams at scale. Expert in distributed systems and streaming technology.',
  },
]

const matchingPreferences = [
  { id: 'leadership', label: 'Engineering Leadership', icon: '👑' },
  { id: 'technical', label: 'Technical Skills', icon: '⚙️' },
  { id: 'career', label: 'Career Growth', icon: '📈' },
  { id: 'interview', label: 'Interview Prep', icon: '🎯' },
  { id: 'resume', label: 'Resume Review', icon: '📄' },
  { id: 'networking', label: 'Networking', icon: '🤝' },
]

export default function MentorshipPage() {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([])
  const [showRequestModal, setShowRequestModal] = useState<number | null>(null)
  const [requestMessage, setRequestMessage] = useState('')

  const togglePreference = (id: string) => {
    setSelectedPreferences(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Mentorship Program 🤝</h1>
          <p className="text-text-secondary">Connect with industry leaders and accelerate your career</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-5 py-2.5 rounded-xl border border-border text-text-secondary 
                     hover:border-primary/30 transition-all font-semibold"
        >
          👨‍🏫 Become a Mentor
        </motion.button>
      </div>

      {/* AI Match */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text">AI Mentor Matching</h3>
            <p className="text-sm text-text-secondary">
              Based on your career goals (Senior Frontend Engineer → Tech Lead), we recommend{' '}
              <span className="text-primary font-semibold">Sarah Chen</span> who specializes in{' '}
              engineering leadership and has helped 45 mentees advance their careers.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">What do you need help with?</h2>
        <div className="flex flex-wrap gap-2">
          {matchingPreferences.map((pref) => (
            <button
              key={pref.id}
              onClick={() => togglePreference(pref.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedPreferences.includes(pref.id)
                  ? 'bg-primary text-white'
                  : 'bg-background border border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              <span>{pref.icon}</span>
              <span>{pref.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mentors.map((mentor, index) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary 
                              flex items-center justify-center text-3xl">
                {mentor.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-text">{mentor.name}</h3>
                    <div className="text-sm text-text-secondary">{mentor.role}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    mentor.availability === 'Available' ? 'bg-success/10 text-success' :
                    mentor.availability === 'Limited' ? 'bg-warning/10 text-warning' :
                    'bg-error/10 text-error'
                  }`}>
                    {mentor.availability}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
                  <span className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span> {mentor.rating}
                  </span>
                  <span>{mentor.reviews} reviews</span>
                  <span>{mentor.mentees} mentees</span>
                </div>

                <p className="text-sm text-text-secondary mt-3 line-clamp-2">{mentor.bio}</p>

                <div className="flex flex-wrap gap-1 mt-3">
                  {mentor.expertise.map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <span className="text-xs text-text-secondary">
                    ⏱ Response time: {mentor.responseTime}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowRequestModal(mentor.id)}
                    className="px-4 py-2 rounded-xl btn-gradient text-sm font-semibold"
                  >
                    Request Mentorship
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mentorship Benefits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">Benefits of Mentorship</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '📈', title: 'Career Growth', description: 'Get personalized guidance to advance your career faster' },
            { icon: '🎯', title: 'Goal Setting', description: 'Define clear milestones and accountability' },
            { icon: '🤝', title: 'Networking', description: 'Access to your mentor\'s professional network' },
          ].map((benefit) => (
            <div key={benefit.title} className="p-4 rounded-xl bg-background border border-border text-center">
              <span className="text-3xl block mb-2">{benefit.icon}</span>
              <h3 className="font-medium text-text mb-1">{benefit.title}</h3>
              <p className="text-sm text-text-secondary">{benefit.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Request Modal */}
      {showRequestModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowRequestModal(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md p-6 rounded-2xl bg-surface border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Request Mentorship</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border">
                <span className="text-2xl">
                  {mentors.find(m => m.id === showRequestModal)?.avatar}
                </span>
                <div>
                  <div className="font-medium text-text">
                    {mentors.find(m => m.id === showRequestModal)?.name}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {mentors.find(m => m.id === showRequestModal)?.role}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">What do you hope to achieve?</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                   focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Career guidance and growth</option>
                  <option>Technical skill development</option>
                  <option>Interview preparation</option>
                  <option>Leadership development</option>
                  <option>Networking and connections</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Message to mentor</label>
                <textarea
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  rows={4}
                  placeholder="Introduce yourself and explain what you're looking for in a mentor..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowRequestModal(null)}
                  className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all font-medium"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    alert('Mentorship request sent!')
                    setShowRequestModal(null)
                  }}
                  className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
                >
                  Send Request
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
