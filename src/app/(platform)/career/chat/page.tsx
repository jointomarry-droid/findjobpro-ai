'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const quickActions = [
  { label: 'Review my resume', emoji: '📄' },
  { label: 'Prepare for interview', emoji: '🎯' },
  { label: 'Negotiate salary', emoji: '💰' },
  { label: 'Career change advice', emoji: '🔄' },
  { label: 'Skill recommendations', emoji: '📚' },
  { label: 'Improve LinkedIn', emoji: '💼' },
]

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI Career Coach. I can help you with:\n\n• Resume optimization\n• Interview preparation\n• Salary negotiation\n• Career path planning\n• Skill development\n• LinkedIn profile improvement\n\nWhat would you like to work on today?",
      timestamp: new Date(2026, 0, 1),
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const userMessage: Message = {
      id: messageId,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: content,
          feature: 'career_coach',
          provider: 'openai',
          model: 'gpt-4',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get AI response')
      }

      const assistantMessage: Message = {
        id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role: 'assistant',
        content: data.response || data.text || 'I received your message. How can I help you further?',
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('AI response error:', error)
      
      // Fallback to local response if AI API fails
      const fallbackResponse = getFallbackResponse(content)
      
      const errorMessage: Message = {
        id: `ai-fallback-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role: 'assistant',
        content: fallbackResponse,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const getFallbackResponse = (content: string): string => {
    const lowerContent = content.toLowerCase()
    
    if (lowerContent.includes('resume')) {
      return "I'd be happy to help review your resume! Here are some key areas to focus on:\n\n1. **Professional Summary**: Make it concise and highlight your unique value proposition\n2. **Quantifiable Achievements**: Use numbers to demonstrate impact (e.g., 'increased revenue by 25%')\n3. **Keywords**: Ensure you're using industry-specific keywords for ATS systems\n4. **Action Verbs**: Start each bullet point with strong action verbs\n\nWould you like me to analyze your current resume?"
    }
    
    if (lowerContent.includes('interview')) {
      return "Let's prepare you for your upcoming interview! Here's my approach:\n\n1. **Research the Company**: Understand their mission, products, and recent news\n2. **Practice STAR Method**: Structure behavioral answers with Situation, Task, Action, Result\n3. **Technical Prep**: Review relevant technical concepts and practice coding problems\n4. **Questions to Ask**: Prepare thoughtful questions about the role and team\n\nWhat type of interview are you preparing for?"
    }
    
    if (lowerContent.includes('salary')) {
      return "Salary negotiation is an important skill! Here are my top tips:\n\n1. **Research Market Rates**: Use sites like Glassdoor and Levels.fyi\n2. **Know Your Worth**: Consider your experience, skills, and unique value\n3. **Practice the Ask**: Be confident but not aggressive\n4. **Consider Total Comp**: Think about benefits, equity, and growth opportunities\n\nWould you like help preparing a negotiation strategy?"
    }

    return "That's a great question! Let me help you with that. Based on current job market trends and best practices, I'd recommend focusing on the following areas:\n\n1. Highlight your unique strengths and achievements\n2. Tailor your approach to the specific role or company\n3. Practice and prepare thoroughly\n\nWould you like me to go deeper into any specific area?"
  }

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-text">AI Career Coach 🎯</h1>
          <p className="text-text-secondary">Get personalized career advice and guidance</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
            ● Online
          </span>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex gap-4 overflow-hidden">
        {/* Messages */}
        <div className="flex-1 flex flex-col rounded-2xl bg-surface border border-border overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-2xl rounded-br-md'
                    : 'bg-background border border-border text-text rounded-2xl rounded-bl-md'
                } px-4 py-3`}>
                  <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                  <div className={`text-xs mt-1 ${
                    message.role === 'user' ? 'text-white/70' : 'text-text-secondary'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-background border border-border rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
                placeholder="Ask about career advice, resume tips, interview prep..."
                className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-text 
                           placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="px-6 py-3 rounded-xl btn-gradient font-semibold disabled:opacity-50"
              >
                Send
              </motion.button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block w-72 space-y-4"
        >
          {/* Quick Actions */}
          <div className="p-4 rounded-2xl bg-surface border border-border">
            <h3 className="font-bold text-text mb-3">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => sendMessage(action.label)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left 
                             hover:bg-background transition-all text-sm"
                >
                  <span>{action.emoji}</span>
                  <span className="text-text-secondary">{action.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Session Stats */}
          <div className="p-4 rounded-2xl bg-surface border border-border">
            <h3 className="font-bold text-text mb-3">Session Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Messages</span>
                <span className="text-text">{messages.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Credits Used</span>
                <span className="text-text">3 / 100</span>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
            <h3 className="font-bold text-primary mb-2">💡 Pro Tip</h3>
            <p className="text-sm text-text-secondary">
              Be specific in your questions for more personalized advice. Instead of &quot;help with resume,&quot; 
              try &quot;review my resume for product manager roles&quot;
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
