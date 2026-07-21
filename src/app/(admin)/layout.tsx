'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const adminMenu = [
  { href: '/admin', label: 'Dashboard', emoji: '📊' },
  { href: '/admin/users', label: 'Users', emoji: '👥' },
  { href: '/admin/companies', label: 'Companies', emoji: '🏢' },
  { href: '/admin/jobs', label: 'Jobs', emoji: '💼' },
  { href: '/admin/reports', label: 'Reports', emoji: '⚠️' },
  { href: '/admin/analytics', label: 'Analytics', emoji: '📈' },
  { href: '/admin/settings', label: 'System Settings', emoji: '⚙️' },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 250 }}
        animate={{ width: sidebarOpen ? 250 : 70 }}
        className="bg-surface border-r border-border flex flex-col transition-all duration-300"
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          {sidebarOpen && (
            <span className="text-xl font-bold gradient-text">Admin Panel</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {adminMenu.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-surface-hover'}`}
              >
                <span className="text-lg">{item.emoji}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {sidebarOpen && (
              <Link href="/dashboard" className="text-xs text-text-secondary hover:text-primary">
                Back to App
              </Link>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold text-text">FindJobPro AI Admin</span>
            <span className="px-2 py-0.5 rounded-full bg-error/10 text-error text-xs font-semibold">
              ADMIN
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-4 pr-10 py-2 rounded-xl border border-border bg-background text-text 
                           focus:outline-none focus:ring-2 focus:ring-primary/50 w-64"
              />
            </div>
            <button className="p-2 rounded-lg hover:bg-surface-hover transition-colors relative">
              🔔
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs 
                               rounded-full flex items-center justify-center">3</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-orange-500 
                              flex items-center justify-center text-white text-sm font-bold">A</div>
              <span className="text-sm font-medium text-text">Admin</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  )
}
