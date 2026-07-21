'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

// Types
export interface Job {
  id: string
  title: string
  company: string
  companyLogo: string
  location: string
  type: string
  salary: string
  description: string
  requirements: string[]
  benefits: string[]
  postedAt: string
  matchScore?: number
  status: 'active' | 'closed' | 'draft'
}

export interface Application {
  id: string
  jobId: string
  userId: string
  resumeId?: string | null
  coverLetter?: string | null
  status: 'SUBMITTED' | 'REVIEWED' | 'SHORTLISTED' | 'INTERVIEW_SCHEDULED' | 'INTERVIEWED' | 'OFFERED' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
  aiMatchScore?: number | null
  aiAnalysis?: Record<string, unknown> | null
  notes?: string | null
  appliedAt: string
  updatedAt: string
  job?: {
    id: string
    title: string
    slug: string
    company?: {
      id: string
      name: string
      logoUrl?: string | null
      slug: string
    }
  }
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  senderName: string
  senderAvatar: string
  content: string
  timestamp: string
  read: boolean
}

export interface Conversation {
  id: string
  participantName: string
  participantAvatar: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

// Jobs hooks
export function useJobs(params?: { search?: string; location?: string; type?: string }) {
  return useQuery({
    queryKey: ['jobs', params],
    queryFn: async () => {
      const searchParams = new URLSearchParams()
      if (params?.search) searchParams.set('search', params.search)
      if (params?.location) searchParams.set('location', params.location)
      if (params?.type) searchParams.set('type', params.type)
      
      const response = await fetch(`/api/jobs?${searchParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch jobs')
      const data = await response.json()
      return data.jobs as Job[]
    },
  })
}

export function useJob(id: string) {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: async () => {
      const response = await fetch(`/api/jobs?id=${id}`)
      if (!response.ok) throw new Error('Failed to fetch job')
      const data = await response.json()
      return data.job as Job
    },
    enabled: !!id,
  })
}

export function useCreateJob() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (job: Partial<Job>) => {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job),
      })
      if (!response.ok) throw new Error('Failed to create job')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
}

// Applications hooks
export function useApplications(params?: { status?: string }) {
  return useQuery({
    queryKey: ['applications', params],
    queryFn: async () => {
      const searchParams = new URLSearchParams()
      if (params?.status) searchParams.set('status', params.status)
      
      const response = await fetch(`/api/applications?${searchParams.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch applications')
      const data = await response.json()
      return data.applications as Application[]
    },
  })
}

export function useApplyToJob() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { jobId: string; resumeId?: string }) => {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Failed to apply')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
    },
  })
}

// Messages hooks
export function useConversations() {
  return useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const response = await fetch('/api/messages?action=conversations')
      if (!response.ok) throw new Error('Failed to fetch conversations')
      const data = await response.json()
      return data.conversations as Conversation[]
    },
  })
}

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: async () => {
      const response = await fetch(`/api/messages?conversationId=${conversationId}`)
      if (!response.ok) throw new Error('Failed to fetch messages')
      const data = await response.json()
      return data.messages as Message[]
    },
    enabled: !!conversationId,
  })
}

export function useSendMessage() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { conversationId: string; content: string }) => {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Failed to send message')
      return response.json()
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.conversationId] })
      queryClient.invalidateQueries({ queryKey: ['conversations'] })
    },
  })
}

// AI hooks
export function useAIChat() {
  return useMutation({
    mutationFn: async (data: { prompt: string; feature?: string; provider?: string }) => {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Failed to get AI response')
      return response.json()
    },
  })
}

// Schedule hooks
export function useInterviews() {
  return useQuery({
    queryKey: ['interviews'],
    queryFn: async () => {
      const response = await fetch('/api/schedule')
      if (!response.ok) throw new Error('Failed to fetch interviews')
      const data = await response.json()
      return data.interviews
    },
  })
}

// Admin hooks
export function useAdminStats() {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: async () => {
      const response = await fetch('/api/admin?type=stats')
      if (!response.ok) throw new Error('Failed to fetch admin stats')
      const data = await response.json()
      return data.stats
    },
  })
}

export function useAdminActivity() {
  return useQuery({
    queryKey: ['admin', 'activity'],
    queryFn: async () => {
      const response = await fetch('/api/admin?type=recentActivity')
      if (!response.ok) throw new Error('Failed to fetch admin activity')
      const data = await response.json()
      return data.activities
    },
  })
}

export function useAdminAction() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { action: string; targetId: string; reason?: string }) => {
      const response = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Failed to perform action')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin'] })
    },
  })
}
