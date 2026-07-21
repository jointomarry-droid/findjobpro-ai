'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

const quickActions = [
  { label: 'Analyze my resume', emoji: '📝' },
  { label: 'Find skill gaps', emoji: '🔍' },
  { label: 'Career roadmap', emoji: '🗺' },
  { label: 'Salary insights', emoji: '💰' },
  { label: 'Interview prep', emoji: '🎤' },
  { label: 'Job recommendations', emoji: '💼' },
]

export default function CareerCoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm your AI Career Coach. 🎯 How can I help you today?", timestamp: 'Just now' },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || isLoading) return
    
    const userMessage: Message = { role: 'user', content: input, timestamp: 'Just now' }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: input,
          feature: 'career_coach',
          provider: 'openai',
          model: 'gpt-4',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get AI response')
      }

      const aiMessage: Message = {
        role: 'assistant',
        content: data.response || data.text || 'I received your message. How can I help you further?',
        timestamp: 'Just now',
      }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('AI response error:', error)
      
      // Fallback response
      const fallbackMessage: Message = {
        role: 'assistant',
        content: "I'd be happy to help you with that! Based on your profile, here are my recommendations:\n\n1. **Skill Enhancement**: Consider adding cloud certifications\n2. **Experience**: Your experience is strong\n3. **Target Roles**: Senior positions matching your skills\n\nWould you like me to dive deeper into any of these areas?",
        timestamp: 'Just now',
      }
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-text">AI Career Coach 🎯</h1>
        <p className="text-text-secondary">
          Your personal AI career advisor - get guidance, insights, and recommendations
        </p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col rounded-2xl bg-surface border border-border overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl ${
                    message.role === 'user' 
                      ? 'bg-gradient-to-r from-primary to-secondary text-white' 
                      : 'bg-background border border-border'
                  }`}>
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🤖</span>
                        <span className="text-sm font-semibold text-primary">AI Coach</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-text-secondary'}`}>
                      {message.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-background border border-border rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="px-6 pb-3">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickActions.map((action) => (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setInput(action.label)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full 
                             bg-primary/5 hover:bg-primary/10 text-primary 
                             text-sm whitespace-nowrap transition-colors"
                >
                  <span>{action.emoji}</span>
                  <span>{action.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your career coach anything..."
                className="flex-1 px-4 py-3 rounded-xl bg-background border border-border 
                           text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50"
                disabled={isLoading}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="btn-gradient px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
              >
                {isLoading ? 'Thinking...' : 'Send'}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Sidebar - Insights */}
        <div className="hidden lg:flex w-80 flex-col gap-4">
          {/* Career Score */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">📊 Career Score</h3>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">87</div>
              <div className="text-sm text-text-secondary">out of 100</div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Skills</span>
                <span className="text-success">92%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Experience</span>
                <span className="text-success">88%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Education</span>
                <span className="text-warning">75%</span>
              </div>
            </div>
          </motion.div>

          {/* Suggested Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">🎯 Suggested Actions</h3>
            <div className="space-y-3">
              {[
                { label: 'Add AWS Certification', priority: 'High', emoji: '🔴' },
                { label: 'Update project portfolio', priority: 'Medium', emoji: '🟡' },
                { label: 'Practice system design', priority: 'High', emoji: '🔴' },
                { label: 'Network with Google engineers', priority: 'Low', emoji: '🟢' },
              ].map((action, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer">
                  <span>{action.emoji}</span>
                  <span className="flex-1 text-sm text-text">{action.label}</span>
                  <span className="text-xs text-text-secondary">{action.priority}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
