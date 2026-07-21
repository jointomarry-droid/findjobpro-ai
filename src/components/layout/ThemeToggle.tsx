'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useThemeStore, themes, ThemeName } from '@/stores/themeStore'

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore()
  const [isOpen, setIsOpen] = useState(false)
  const mountedRef = useRef(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Read from localStorage and sync theme
    const saved = localStorage.getItem('findjobpro-theme') as ThemeName | null
    if (saved && saved !== theme) {
      setTheme(saved)
    }
    
    // Use requestAnimationFrame to avoid cascading renders
    requestAnimationFrame(() => {
      mountedRef.current = true
      setMounted(true)
    })
  }, [])

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-full 
                   bg-surface border border-border hover:border-primary/40 
                   transition-all duration-300 cursor-pointer"
        aria-label="Toggle theme"
      >
        <span className="text-xl" suppressHydrationWarning>
          {mounted ? themes[theme].emoji : '🌞'}
        </span>
        <span className="text-sm font-medium hidden sm:inline text-text" suppressHydrationWarning>
          {mounted ? themes[theme].label : 'Sunshine Mode'}
        </span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-4 h-4 text-text-secondary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-64 rounded-xl 
                         bg-surface border border-border shadow-2xl 
                         overflow-hidden z-50"
            >
              <div className="p-2">
                <p className="px-3 py-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Choose Theme
                </p>
                {Object.entries(themes).map(([key, value]) => (
                  <motion.button
                    key={key}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      setTheme(key as ThemeName)
                      setIsOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                               transition-colors duration-200 cursor-pointer
                               ${theme === key 
                                 ? 'bg-primary/10 text-primary' 
                                 : 'hover:bg-surface-hover text-text'}`}
                  >
                    <span className="text-xl">{value.emoji}</span>
                    <div className="text-left flex-1">
                      <div className="font-medium text-sm">{value.label}</div>
                      <div className="text-xs text-text-secondary">
                        {value.colors.primary} + {value.colors.secondary}
                      </div>
                    </div>
                    {theme === key && (
                      <motion.div
                        layoutId="activeTheme"
                        className="w-2 h-2 rounded-full bg-primary"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
