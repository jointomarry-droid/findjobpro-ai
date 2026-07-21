'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const currentSkills = [
  { name: 'React', level: 90, category: 'Frontend' },
  { name: 'TypeScript', level: 85, category: 'Frontend' },
  { name: 'Node.js', level: 80, category: 'Backend' },
  { name: 'Python', level: 70, category: 'Backend' },
  { name: 'SQL', level: 75, category: 'Database' },
  { name: 'Git', level: 85, category: 'Tools' },
]

const targetRole = {
  title: 'Senior Full Stack Engineer',
  requiredSkills: [
    { name: 'React', required: 85, importance: 'high' },
    { name: 'TypeScript', required: 80, importance: 'high' },
    { name: 'Node.js', required: 75, importance: 'high' },
    { name: 'PostgreSQL', required: 70, importance: 'medium' },
    { name: 'AWS', required: 65, importance: 'high' },
    { name: 'Docker', required: 60, importance: 'medium' },
    { name: 'GraphQL', required: 55, importance: 'medium' },
    { name: 'System Design', required: 70, importance: 'high' },
  ],
}

export default function SkillsGapPage() {
  const [selectedRole, setSelectedRole] = useState('Senior Full Stack Engineer')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">AI Skills Gap Analysis 🔍</h1>
        <p className="text-text-secondary">Identify skill gaps and get personalized learning recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">🛠 Your Current Skills</h2>
          <div className="space-y-4">
            {currentSkills.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-text">{skill.name}</span>
                  <span className="text-text-secondary">{skill.level}%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl bg-primary/5 text-center">
            <div className="text-sm text-text-secondary">Overall Skill Score</div>
            <div className="text-3xl font-bold gradient-text">81%</div>
          </div>
        </motion.div>

        {/* Gap Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Target Role */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">🎯 Target Role: {targetRole.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {targetRole.requiredSkills.map((skill, index) => {
                const currentSkill = currentSkills.find(s => s.name === skill.name)
                const currentLevel = currentSkill?.level || 0
                const gap = skill.required - currentLevel

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className={`p-4 rounded-xl border ${
                      gap > 0 
                        ? 'bg-warning/5 border-warning/30' 
                        : 'bg-success/5 border-success/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-text">{skill.name}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        skill.importance === 'high' ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
                      }`}>
                        {skill.importance}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-text-secondary">Current: {currentLevel}%</span>
                          <span className="text-text-secondary">Required: {skill.required}%</span>
                        </div>
                        <div className="h-2 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                               style={{ width: `${currentLevel}%` }} />
                        </div>
                      </div>
                      {gap > 0 && (
                        <div className="text-right">
                          <div className="text-sm font-bold text-warning">-{gap}%</div>
                          <div className="text-xs text-text-secondary">gap</div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">🤖 AI Learning Recommendations</h2>
            <div className="space-y-3">
              {[
                { skill: 'AWS', action: 'Take AWS Solutions Architect certification', time: '2-3 months', priority: 'High', emoji: '☁️' },
                { skill: 'Docker', action: 'Complete Docker & Kubernetes course', time: '1-2 months', priority: 'Medium', emoji: '🐳' },
                { skill: 'GraphQL', action: 'Build 2-3 projects with GraphQL', time: '2-4 weeks', priority: 'Medium', emoji: '🔗' },
                { skill: 'System Design', action: "Study 'Designing Data-Intensive Applications'", time: '3-4 months', priority: 'High', emoji: '🏗' },
              ].map((rec, index) => (
                <motion.div
                  key={rec.skill}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border"
                >
                  <span className="text-2xl">{rec.emoji}</span>
                  <div className="flex-1">
                    <div className="font-medium text-text">{rec.skill}</div>
                    <div className="text-sm text-text-secondary">{rec.action}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-text">{rec.time}</div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      rec.priority === 'High' ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
                    }`}>
                      {rec.priority}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
