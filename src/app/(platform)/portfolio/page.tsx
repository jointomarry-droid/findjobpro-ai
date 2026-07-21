'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration.',
    image: '🛒',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/user/ecommerce',
    live: 'https://ecommerce-demo.com',
    featured: true,
    stars: 128,
    forks: 34,
  },
  {
    id: 2,
    title: 'AI Chat Application',
    description: 'Real-time chat app with AI-powered responses using OpenAI API.',
    image: '🤖',
    technologies: ['Next.js', 'TypeScript', 'OpenAI', 'Socket.io'],
    github: 'https://github.com/user/ai-chat',
    live: 'https://ai-chat-demo.com',
    featured: true,
    stars: 89,
    forks: 21,
  },
  {
    id: 3,
    title: 'Task Management Dashboard',
    description: 'Project management tool with drag-and-drop interface and team collaboration.',
    image: '📋',
    technologies: ['React', 'TypeScript', 'Tailwind', 'Firebase'],
    github: 'https://github.com/user/taskmanager',
    live: 'https://taskmanager-demo.com',
    featured: false,
    stars: 56,
    forks: 12,
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description: 'Beautiful weather app with location-based forecasts and interactive maps.',
    image: '🌤',
    technologies: ['Vue.js', 'OpenWeather API', 'Mapbox'],
    github: 'https://github.com/user/weather',
    live: 'https://weather-demo.com',
    featured: false,
    stars: 43,
    forks: 8,
  },
]

export default function PortfolioPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: '',
    github: '',
    live: '',
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Portfolio & Projects 💼</h1>
          <p className="text-text-secondary">Showcase your work to potential employers</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          + Add Project
        </motion.button>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: '4', emoji: '📁' },
          { label: 'Total Stars', value: '316', emoji: '⭐' },
          { label: 'Total Forks', value: '75', emoji: '🍴' },
          { label: 'Profile Views', value: '1.2k', emoji: '👁' },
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

      {/* Featured Projects */}
      <div>
        <h2 className="text-xl font-bold text-text mb-4">⭐ Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{project.image}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text mb-2">{project.title}</h3>
                  <p className="text-sm text-text-secondary mb-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
                    <span>⭐ {project.stars}</span>
                    <span>🍴 {project.forks}</span>
                  </div>

                  <div className="flex gap-3">
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                                 hover:border-primary/30 transition-all text-sm font-medium"
                    >
                      GitHub
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl btn-gradient text-sm font-medium"
                    >
                      Live Demo
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* All Projects */}
      <div>
        <h2 className="text-xl font-bold text-text mb-4">📁 All Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{project.image}</span>
                <h3 className="font-bold text-text">{project.title}</h3>
              </div>
              <p className="text-sm text-text-secondary mb-3 line-clamp-2">{project.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-0.5 rounded-full bg-background text-text-secondary text-xs">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-text-secondary">
                  <span>⭐ {project.stars}</span>
                  <span>🍴 {project.forks}</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 rounded-lg hover:bg-background transition-colors text-text-secondary text-sm">
                    ✏️
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-background transition-colors text-error text-sm">
                    🗑
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Project Modal */}
      {showAddModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg p-6 rounded-2xl bg-surface border border-border max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Add New Project</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Project Title</label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="My Awesome Project"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Description</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Brief description of your project..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Technologies (comma-separated)</label>
                <input
                  type="text"
                  value={newProject.technologies}
                  onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                  placeholder="React, TypeScript, Node.js"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">GitHub URL</label>
                <input
                  type="url"
                  value={newProject.github}
                  onChange={(e) => setNewProject({ ...newProject, github: e.target.value })}
                  placeholder="https://github.com/user/project"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Live Demo URL</label>
                <input
                  type="url"
                  value={newProject.live}
                  onChange={(e) => setNewProject({ ...newProject, live: e.target.value })}
                  placeholder="https://myproject.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all font-medium"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    alert('Project added!')
                    setShowAddModal(false)
                  }}
                  className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
                >
                  Add Project
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
