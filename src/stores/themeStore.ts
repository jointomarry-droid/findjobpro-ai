import { create } from 'zustand'

export type ThemeName = 'light' | 'dark' | 'ocean' | 'sunset' | 'forest' | 'cosmic'

export interface ThemeColors {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  surfaceHover: string
  text: string
  textSecondary: string
  border: string
  success: string
  warning: string
  error: string
}

export interface ThemeConfig {
  name: ThemeName
  emoji: string
  label: string
  colors: ThemeColors
}

export const themes: Record<ThemeName, ThemeConfig> = {
  light: {
    name: 'light',
    emoji: '🌞',
    label: 'Sunshine Mode',
    colors: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: '#ffffff',
      surface: '#f8fafc',
      surfaceHover: '#f1f5f9',
      text: '#0f172a',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  dark: {
    name: 'dark',
    emoji: '🌙',
    label: 'Midnight Mode',
    colors: {
      primary: '#818cf8',
      secondary: '#a78bfa',
      accent: '#22d3ee',
      background: '#0f172a',
      surface: '#1e293b',
      surfaceHover: '#334155',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
      border: '#334155',
      success: '#34d399',
      warning: '#fbbf24',
      error: '#f87171',
    },
  },
  ocean: {
    name: 'ocean',
    emoji: '🌊',
    label: 'Ocean Breeze',
    colors: {
      primary: '#0ea5e9',
      secondary: '#06b6d4',
      accent: '#8b5cf6',
      background: '#f0f9ff',
      surface: '#e0f2fe',
      surfaceHover: '#bae6fd',
      text: '#0c4a6e',
      textSecondary: '#0369a1',
      border: '#7dd3fc',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  sunset: {
    name: 'sunset',
    emoji: '🌅',
    label: 'Sunset Glow',
    colors: {
      primary: '#f97316',
      secondary: '#ef4444',
      accent: '#eab308',
      background: '#fffbeb',
      surface: '#fef3c7',
      surfaceHover: '#fde68a',
      text: '#78350f',
      textSecondary: '#92400e',
      border: '#fcd34d',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  forest: {
    name: 'forest',
    emoji: '🌲',
    label: 'Forest Calm',
    colors: {
      primary: '#059669',
      secondary: '#10b981',
      accent: '#06b6d4',
      background: '#f0fdf4',
      surface: '#dcfce7',
      surfaceHover: '#bbf7d0',
      text: '#14532d',
      textSecondary: '#166534',
      border: '#86efac',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  cosmic: {
    name: 'cosmic',
    emoji: '🌌',
    label: 'Cosmic Purple',
    colors: {
      primary: '#a855f7',
      secondary: '#ec4899',
      accent: '#06b6d4',
      background: '#1a1625',
      surface: '#2d2640',
      surfaceHover: '#3d3655',
      text: '#f5f3ff',
      textSecondary: '#c4b5fd',
      border: '#4c1d95',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
}

interface ThemeStore {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  toggleEmoji: boolean
  setToggleEmoji: (value: boolean) => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'light' as ThemeName,
  setTheme: (theme) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('findjobpro-theme', theme)
      document.documentElement.setAttribute('data-theme', theme)
    }
    set({ theme })
  },
  toggleEmoji: true,
  setToggleEmoji: (value) => set({ toggleEmoji: value }),
}))
