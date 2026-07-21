'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const careerPaths = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    icon: '🎨',
    description: 'Build beautiful, interactive user interfaces',
    stages: [
      { level: 'Junior', title: 'Frontend Developer', salary: '$60k-$80k', skills: ['HTML/CSS', 'JavaScript', 'React Basics'], years: '0-2' },
      { level: 'Mid', title: 'Frontend Engineer', salary: '$80k-$120k', skills: ['React', 'TypeScript', 'State Management'], years: '2-5' },
      { level: 'Senior', title: 'Senior Frontend Engineer', salary: '$120k-$160k', skills: ['Architecture', 'Testing', 'Performance'], years: '5-8' },
      { level: 'Lead', title: 'Frontend Lead', salary: '$150k-$200k', skills: ['Team Leadership', 'System Design', 'Mentoring'], years: '8+' },
      { level: 'Principal', title: 'Principal Engineer', salary: '$180k-$250k+', skills: ['Technical Strategy', 'Innovation', 'Industry Expertise'], years: '10+' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Engineering',
    icon: '🔀',
    description: 'Master both frontend and backend development',
    stages: [
      { level: 'Junior', title: 'Junior Developer', salary: '$65k-$85k', skills: ['HTML/CSS', 'JavaScript', 'Basic Backend'], years: '0-2' },
      { level: 'Mid', title: 'Full Stack Developer', salary: '$90k-$130k', skills: ['React', 'Node.js', 'Databases'], years: '2-5' },
      { level: 'Senior', title: 'Senior Full Stack Engineer', salary: '$130k-$170k', skills: ['System Design', 'DevOps', 'Architecture'], years: '5-8' },
      { level: 'Lead', title: 'Full Stack Lead', salary: '$160k-$210k', skills: ['Team Management', 'Technical Decisions', 'Mentoring'], years: '8+' },
      { level: 'Principal', title: 'Staff Engineer', salary: '$190k-$260k+', skills: ['Technical Vision', 'Cross-team Leadership', 'Innovation'], years: '10+' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    icon: '⚙️',
    description: 'Build scalable server-side systems and APIs',
    stages: [
      { level: 'Junior', title: 'Backend Developer', salary: '$65k-$85k', skills: ['APIs', 'Databases', 'Basic DevOps'], years: '0-2' },
      { level: 'Mid', title: 'Backend Engineer', salary: '$90k-$130k', skills: ['Microservices', 'Cloud', 'Security'], years: '2-5' },
      { level: 'Senior', title: 'Senior Backend Engineer', salary: '$130k-$175k', skills: ['System Design', 'Distributed Systems', 'Performance'], years: '5-8' },
      { level: 'Lead', title: 'Backend Lead', salary: '$160k-$220k', skills: ['Architecture', 'Team Leadership', 'Strategy'], years: '8+' },
      { level: 'Principal', title: 'Principal Engineer', salary: '$200k-$280k+', skills: ['Technical Strategy', 'Innovation', 'Industry Leadership'], years: '10+' },
    ],
  },
]

export default function CareerPathPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Career Path Explorer 🗺</h1>
        <p className="text-text-secondary">Discover your potential career progression and required skills</p>
      </div>

      {/* AI Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text">AI Career Insight</h3>
            <p className="text-sm text-text-secondary">
              Based on your profile (8 years experience, React/TypeScript skills), you&apos;re well-positioned 
              for a <span className="text-primary font-semibold">Senior Frontend Engineer</span> or{' '}
              <span className="text-primary font-semibold">Senior Full Stack Engineer</span> role. 
              Consider learning system design and cloud architecture to reach Lead level.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Career Paths */}
      <div className="space-y-8">
        {careerPaths.map((path, pathIndex) => (
          <motion.div
            key={path.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: pathIndex * 0.2 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{path.icon}</span>
              <div>
                <h2 className="text-xl font-bold text-text">{path.title}</h2>
                <p className="text-sm text-text-secondary">{path.description}</p>
              </div>
            </div>

            {/* Path Timeline */}
            <div className="relative">
              {/* Connection Line */}
              <div className="absolute top-8 left-8 right-8 h-0.5 bg-border hidden md:block" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {path.stages.map((stage, stageIndex) => (
                  <motion.div
                    key={stage.level}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + stageIndex * 0.1 }}
                    className="relative"
                  >
                    {/* Stage Card */}
                    <div className={`p-4 rounded-xl border-2 transition-all ${
                      stageIndex === 2 
                        ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' 
                        : 'border-border bg-background hover:border-primary/30'
                    }`}>
                      <div className="text-center mb-3">
                        <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center text-sm font-bold ${
                          stageIndex === 2 
                            ? 'bg-primary text-white' 
                            : 'bg-border text-text-secondary'
                        }`}>
                          {stageIndex + 1}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          stageIndex === 2 ? 'bg-primary/10 text-primary' : 'bg-background text-text-secondary'
                        }`}>
                          {stage.level}
                        </span>
                        <h3 className="font-bold text-text mt-2 text-sm">{stage.title}</h3>
                        <div className="text-xs text-text-secondary mt-1">{stage.salary}</div>
                        <div className="text-xs text-text-secondary">{stage.years} years</div>
                      </div>

                      {stageIndex === 2 && (
                        <div className="mt-3 p-2 rounded-lg bg-primary/10 text-center">
                          <span className="text-xs font-medium text-primary">📍 You are here</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Skills for Current Level */}
            <div className="mt-6 p-4 rounded-xl bg-background border border-border">
              <h3 className="font-medium text-text mb-3">Skills needed for next level:</h3>
              <div className="flex flex-wrap gap-2">
                {path.stages[3].skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-warning/10 text-warning text-sm">
                    📚 {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">📚 Career Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Skills Assessment', description: 'Test your current skill level', emoji: '🧠', href: '/career/assessment' },
            { title: 'Skills Gap Analysis', description: 'Identify areas for improvement', emoji: '🔍', href: '/career/skills-gap' },
            { title: 'AI Career Coach', description: 'Get personalized guidance', emoji: '🎯', href: '/career/coach' },
          ].map((resource) => (
            <Link
              key={resource.title}
              href={resource.href}
              className="p-4 rounded-xl bg-background border border-border hover:border-primary/30 transition-all"
            >
              <span className="text-2xl block mb-2">{resource.emoji}</span>
              <h3 className="font-medium text-text">{resource.title}</h3>
              <p className="text-sm text-text-secondary">{resource.description}</p>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
