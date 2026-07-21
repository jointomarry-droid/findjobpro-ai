'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const interviewHistory = [
  {
    id: 1,
    company: 'Google',
    role: 'Senior Frontend Developer',
    date: '2026-07-20',
    type: 'Technical',
    round: 'On-site',
    feedback: {
      rating: 4,
      strengths: ['Strong React knowledge', 'Good system design skills', 'Clear communication'],
      improvements: ['Could dive deeper into performance optimization', 'Practice more coding challenges'],
      overall: 'Strong candidate with solid technical skills. Recommended for hire.',
    },
    interviewer: 'Tech Lead',
    status: 'Completed',
  },
  {
    id: 2,
    company: 'Meta',
    role: 'Staff Frontend Engineer',
    date: '2026-07-15',
    type: 'System Design',
    round: 'Virtual',
    feedback: {
      rating: 3,
      strengths: ['Good high-level design', 'Considered scalability'],
      improvements: ['Need more detail on edge cases', 'Practice diagramming complex systems'],
      overall: 'Good potential but needs more depth in system design.',
    },
    interviewer: 'Engineering Manager',
    status: 'Completed',
  },
  {
    id: 3,
    company: 'Netflix',
    role: 'Principal Developer',
    date: '2026-07-25',
    type: 'Behavioral',
    round: 'On-site',
    feedback: null,
    interviewer: 'VP of Engineering',
    status: 'Scheduled',
  },
]

const practiceTopics = [
  { id: 1, title: 'React Hooks Deep Dive', difficulty: 'Advanced', questions: 15, completed: 12 },
  { id: 2, title: 'System Design Patterns', difficulty: 'Advanced', questions: 20, completed: 8 },
  { id: 3, title: 'Behavioral Questions', difficulty: 'Intermediate', questions: 25, completed: 20 },
  { id: 4, title: 'Coding Challenges', difficulty: 'Intermediate', questions: 30, completed: 15 },
]

export default function InterviewFeedbackPage() {
  const [selectedInterview, setSelectedInterview] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'history' | 'practice'>('history')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Interview Feedback 📋</h1>
        <p className="text-text-secondary">Track your interview performance and practice areas</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Interviews Completed', value: '8', emoji: '✅' },
          { label: 'Average Rating', value: '3.8', emoji: '⭐' },
          { label: 'Offers Received', value: '2', emoji: '🎉' },
          { label: 'Practice Questions', value: '85', emoji: '📝' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-surface border border-border"
          >
            <div className="flex items-center gap-2 mb-2">
              <span>{stat.emoji}</span>
              <span className="text-sm text-text-secondary">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-text">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'history'
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
          }`}
        >
          Interview History
        </button>
        <button
          onClick={() => setActiveTab('practice')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'practice'
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
          }`}
        >
          Practice Areas
        </button>
      </div>

      {/* Interview History */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {interviewHistory.map((interview, index) => (
            <motion.div
              key={interview.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-text">{interview.role}</h3>
                  <div className="text-sm text-text-secondary">
                    {interview.company} • {interview.type} • {interview.round}
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  interview.status === 'Completed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                }`}>
                  {interview.status}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
                <span>📅 {interview.date}</span>
                <span>👤 {interview.interviewer}</span>
                {interview.feedback && (
                  <span className="flex items-center gap-1">
                    ⭐ {interview.feedback.rating}/5
                  </span>
                )}
              </div>

              {interview.feedback ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-background border border-border">
                    <div className="text-sm font-medium text-text mb-2">Strengths</div>
                    <ul className="text-sm text-text-secondary space-y-1">
                      {interview.feedback.strengths.map((strength, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-success">✓</span> {strength}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-background border border-border">
                    <div className="text-sm font-medium text-text mb-2">Areas for Improvement</div>
                    <ul className="text-sm text-text-secondary space-y-1">
                      {interview.feedback.improvements.map((improvement, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-warning">⚡</span> {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="text-sm font-medium text-primary mb-1">Overall Feedback</div>
                    <p className="text-sm text-text-secondary">{interview.feedback.overall}</p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-background border border-border text-center text-sm text-text-secondary">
                  Feedback pending after interview completion
                </div>
              )}

              <div className="flex gap-3 mt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all text-sm font-semibold"
                >
                  View Details
                </motion.button>
                {interview.status === 'Completed' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-2.5 rounded-xl btn-gradient text-sm font-semibold"
                  >
                    Practice Similar
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Practice Areas */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          {practiceTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-text">{topic.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    topic.difficulty === 'Advanced' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                  }`}>
                    {topic.difficulty}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">
                    {topic.completed}/{topic.questions}
                  </div>
                  <div className="text-xs text-text-secondary">completed</div>
                </div>
              </div>

              <div className="h-2 bg-border rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  style={{ width: `${(topic.completed / topic.questions) * 100}%` }}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-xl btn-gradient text-sm font-semibold"
              >
                {topic.completed > 0 ? 'Continue Practice' : 'Start Practice'}
              </motion.button>
            </motion.div>
          ))}
        </div>
      )}

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text mb-2">AI Interview Insights</h3>
            <p className="text-sm text-text-secondary">
              Based on your recent interviews, you excel at <span className="text-success font-semibold">communication</span> and{' '}
              <span className="text-success font-semibold">problem-solving</span>. To improve your{' '}
              <span className="text-warning font-semibold">system design</span> skills, we recommend practicing more{' '}
              <span className="text-primary font-semibold">real-world architecture problems</span> and{' '}
              <span className="text-primary font-semibold">edge case analysis</span>.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
