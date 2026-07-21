'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const assessments = [
  {
    id: 'react',
    name: 'React.js',
    icon: '⚛️',
    difficulty: 'Intermediate',
    questions: 25,
    duration: '30 min',
    taken: true,
    score: 88,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: '📘',
    difficulty: 'Advanced',
    questions: 30,
    duration: '40 min',
    taken: true,
    score: 82,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    icon: '🟢',
    difficulty: 'Intermediate',
    questions: 25,
    duration: '30 min',
    taken: false,
    score: null,
  },
  {
    id: 'python',
    name: 'Python',
    icon: '🐍',
    difficulty: 'Beginner',
    questions: 20,
    duration: '25 min',
    taken: false,
    score: null,
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: '🗄',
    difficulty: 'Intermediate',
    questions: 25,
    duration: '30 min',
    taken: true,
    score: 91,
  },
  {
    id: 'system-design',
    name: 'System Design',
    icon: '🏗',
    difficulty: 'Advanced',
    questions: 15,
    duration: '45 min',
    taken: false,
    score: null,
  },
]

const sampleQuestions = [
  {
    id: 1,
    question: 'What is the virtual DOM in React?',
    options: [
      'A direct copy of the real DOM',
      'A lightweight representation of the real DOM in memory',
      'A browser API for manipulating the DOM',
      'A CSS styling technique',
    ],
    correct: 1,
  },
  {
    id: 2,
    question: 'Which hook is used for side effects in React?',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    correct: 1,
  },
  {
    id: 3,
    question: 'What does JSX stand for?',
    options: [
      'JavaScript XML',
      'Java Syntax Extension',
      'JSON XML Syntax',
      'JavaScript Extension',
    ],
    correct: 0,
  },
]

export default function SkillsAssessmentPage() {
  const [activeAssessment, setActiveAssessment] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)

  const startAssessment = (id: string) => {
    setActiveAssessment(id)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setAnswers([])
    setShowResult(false)
  }

  const handleAnswer = () => {
    if (selectedAnswer === null) return
    
    const newAnswers = [...answers, selectedAnswer]
    setAnswers(newAnswers)
    setSelectedAnswer(null)

    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setShowResult(true)
    }
  }

  const calculateScore = () => {
    let correct = 0
    answers.forEach((answer, index) => {
      if (answer === sampleQuestions[index].correct) correct++
    })
    return Math.round((correct / sampleQuestions.length) * 100)
  }

  if (activeAssessment && !showResult) {
    const question = sampleQuestions[currentQuestion]
    
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveAssessment(null)}
            className="text-text-secondary hover:text-primary transition-colors"
          >
            ← Back to Assessments
          </button>
          <span className="text-sm text-text-secondary">
            Question {currentQuestion + 1} of {sampleQuestions.length}
          </span>
        </div>

        {/* Progress */}
        <div className="h-2 bg-border rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${((currentQuestion + 1) / sampleQuestions.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Question Card */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-6">{question.question}</h2>
          
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedAnswer(index)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  selectedAnswer === index
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    selectedAnswer === index ? 'bg-primary text-white' : 'bg-background text-text-secondary'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-text">{option}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnswer}
          disabled={selectedAnswer === null}
          className="w-full py-3 rounded-xl btn-gradient font-semibold disabled:opacity-50"
        >
          {currentQuestion === sampleQuestions.length - 1 ? 'Finish Assessment' : 'Next Question'}
        </motion.button>
      </div>
    )
  }

  if (showResult) {
    const score = calculateScore()
    
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 rounded-2xl bg-surface border border-border text-center"
        >
          <div className="text-6xl mb-4">
            {score >= 80 ? '🎉' : score >= 60 ? '👍' : '📚'}
          </div>
          <h1 className="text-3xl font-bold text-text mb-2">Assessment Complete!</h1>
          <div className="text-6xl font-bold gradient-text my-6">{score}%</div>
          <p className="text-text-secondary mb-6">
            {score >= 80 
              ? 'Excellent work! You have strong skills in this area.'
              : score >= 60
                ? 'Good job! Consider reviewing some topics to improve.'
                : 'Keep learning! Practice makes perfect.'}
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-background border border-border">
              <div className="text-2xl font-bold text-success">{answers.filter((a, i) => a === sampleQuestions[i].correct).length}</div>
              <div className="text-sm text-text-secondary">Correct</div>
            </div>
            <div className="p-4 rounded-xl bg-background border border-border">
              <div className="text-2xl font-bold text-error">{answers.filter((a, i) => a !== sampleQuestions[i].correct).length}</div>
              <div className="text-sm text-text-secondary">Incorrect</div>
            </div>
            <div className="p-4 rounded-xl bg-background border border-border">
              <div className="text-2xl font-bold text-text">{sampleQuestions.length}</div>
              <div className="text-sm text-text-secondary">Total</div>
            </div>
          </div>

          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => startAssessment(activeAssessment!)}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all font-semibold"
            >
              Retake
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveAssessment(null)}
              className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
            >
              View Certificates
            </motion.button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Skills Assessment 🧠</h1>
        <p className="text-text-secondary">Test your skills and earn certificates to boost your profile</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Assessments Taken', value: '3', emoji: '📝' },
          { label: 'Average Score', value: '87%', emoji: '📊' },
          { label: 'Certificates', value: '2', emoji: '🏆' },
          { label: 'Skill Rank', value: 'Top 15%', emoji: '⭐' },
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

      {/* Assessments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assessments.map((assessment, index) => (
          <motion.div
            key={assessment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{assessment.icon}</span>
              <div>
                <h3 className="font-bold text-text">{assessment.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  assessment.difficulty === 'Beginner' ? 'bg-success/10 text-success' :
                  assessment.difficulty === 'Intermediate' ? 'bg-warning/10 text-warning' :
                  'bg-error/10 text-error'
                }`}>
                  {assessment.difficulty}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
              <span>📝 {assessment.questions} questions</span>
              <span>⏱ {assessment.duration}</span>
            </div>

            {assessment.taken ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Your Score</span>
                  <span className={`text-lg font-bold ${
                    assessment.score! >= 80 ? 'text-success' :
                    assessment.score! >= 60 ? 'text-warning' : 'text-error'
                  }`}>
                    {assessment.score}%
                  </span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      assessment.score! >= 80 ? 'bg-success' :
                      assessment.score! >= 60 ? 'bg-warning' : 'bg-error'
                    }`}
                    style={{ width: `${assessment.score}%` }}
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => startAssessment(assessment.id)}
                  className="w-full py-2.5 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all text-sm font-semibold"
                >
                  Retake Assessment
                </motion.button>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => startAssessment(assessment.id)}
                className="w-full py-2.5 rounded-xl btn-gradient font-semibold"
              >
                Start Assessment
              </motion.button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">🏆 Top Performers</h2>
        <div className="space-y-3">
          {[
            { rank: 1, name: 'Alice Johnson', score: 98, badge: '🥇' },
            { rank: 2, name: 'Bob Smith', score: 95, badge: '🥈' },
            { rank: 3, name: 'You', score: 87, badge: '🥉', isYou: true },
            { rank: 4, name: 'Carol Williams', score: 85, badge: '4️⃣' },
            { rank: 5, name: 'David Brown', score: 82, badge: '5️⃣' },
          ].map((user) => (
            <div 
              key={user.rank}
              className={`flex items-center justify-between p-3 rounded-xl ${
                user.isYou ? 'bg-primary/10 border border-primary/20' : 'bg-background border border-border'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{user.badge}</span>
                <span className={`font-medium ${user.isYou ? 'text-primary' : 'text-text'}`}>
                  {user.name}
                </span>
              </div>
              <span className="font-bold text-text">{user.score}%</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
