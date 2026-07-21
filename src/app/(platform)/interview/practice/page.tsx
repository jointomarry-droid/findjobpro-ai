'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const interviewTypes = [
  { id: 'behavioral', label: 'Behavioral', emoji: '🗣', description: 'STAR method questions' },
  { id: 'technical', label: 'Technical', emoji: '💻', description: 'Coding & system design' },
  { id: 'mock', label: 'Mock Interview', emoji: '🎤', description: 'Full simulation' },
  { id: 'salary', label: 'Salary Negotiation', emoji: '💰', description: 'Negotiation tactics' },
]

const questions = [
  {
    id: 1,
    question: 'Tell me about a time you faced a challenging technical problem. How did you approach it?',
    type: 'behavioral',
    difficulty: 'Medium',
    tips: 'Use the STAR method: Situation, Task, Action, Result',
  },
  {
    id: 2,
    question: 'How would you design a real-time chat application that handles millions of users?',
    type: 'technical',
    difficulty: 'Hard',
    tips: 'Think about scalability, WebSocket, message queues, and database design',
  },
  {
    id: 3,
    question: 'Describe a situation where you had to work with a difficult team member.',
    type: 'behavioral',
    difficulty: 'Medium',
    tips: 'Focus on conflict resolution and communication skills',
  },
]

export default function InterviewPracticePage() {
  const [selectedType, setSelectedType] = useState('behavioral')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [showTips, setShowTips] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Interview Practice 🎤</h1>
        <p className="text-text-secondary">
          Practice with AI-powered mock interviews and get instant feedback
        </p>
      </div>

      {/* Interview Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {interviewTypes.map((type) => (
          <motion.button
            key={type.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedType(type.id)}
            className={`p-4 rounded-2xl border-2 transition-all text-left
              ${selectedType === type.id
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-primary/30 bg-surface'}`}
          >
            <span className="text-2xl mb-2 block">{type.emoji}</span>
            <h3 className="font-semibold text-text">{type.label}</h3>
            <p className="text-xs text-text-secondary mt-1">{type.description}</p>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Question Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Current Question */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium
                  ${questions[currentQuestion].difficulty === 'Hard' 
                    ? 'bg-error/10 text-error' 
                    : 'bg-warning/10 text-warning'}`}>
                  {questions[currentQuestion].difficulty}
                </span>
              </div>
              <button
                onClick={() => setShowTips(!showTips)}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                {showTips ? 'Hide Tips' : 'Show Tips'} 💡
              </button>
            </div>

            <h2 className="text-xl font-bold text-text mb-4">
              {questions[currentQuestion].question}
            </h2>

            {showTips && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-4 rounded-xl bg-primary/5 border border-primary/20 mb-4"
              >
                <p className="text-sm text-primary">
                  💡 <strong>Tip:</strong> {questions[currentQuestion].tips}
                </p>
              </motion.div>
            )}

            {/* Video/Voice Controls */}
            <div className="flex items-center justify-center gap-4 py-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsRecording(!isRecording)}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all
                  ${isRecording 
                    ? 'bg-error text-white animate-pulse' 
                    : 'bg-gradient-to-r from-primary to-secondary text-white'}`}
              >
                {isRecording ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
                  </svg>
                )}
              </motion.button>
            </div>

            {isRecording && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 text-error">
                  <span className="w-3 h-3 rounded-full bg-error animate-pulse" />
                  <span className="text-sm font-medium">Recording...</span>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-between">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all disabled:opacity-50"
            >
              Previous
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
              disabled={currentQuestion === questions.length - 1}
              className="btn-gradient px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              Next Question
            </motion.button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Performance Score */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">📊 Performance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">Communication</span>
                  <span className="text-primary font-medium">85%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" 
                       style={{ width: '85%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">Confidence</span>
                  <span className="text-primary font-medium">78%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-secondary to-accent rounded-full" 
                       style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">Technical Depth</span>
                  <span className="text-primary font-medium">92%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-accent to-primary rounded-full" 
                       style={{ width: '92%' }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Question List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">📋 Questions</h3>
            <div className="space-y-2">
              {questions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-full text-left p-3 rounded-xl transition-all text-sm
                    ${currentQuestion === index 
                      ? 'bg-primary/10 border border-primary/30' 
                      : 'hover:bg-surface-hover border border-transparent'}`}
                >
                  <span className="line-clamp-2 text-text">{q.question}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
