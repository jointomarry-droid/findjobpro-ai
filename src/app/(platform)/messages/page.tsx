'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useConversations, useMessages, useSendMessage } from '@/hooks'
import { MessageSkeleton } from '@/components/skeletons'

export default function MessagesPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')

  const { data: conversations, isLoading: convsLoading } = useConversations()
  const { data: messages, isLoading: msgsLoading } = useMessages(selectedConversationId || '')
  const sendMessageMutation = useSendMessage()

  const selectedConversation = conversations?.find(c => c.id === selectedConversationId)

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversationId) return
    
    sendMessageMutation.mutate(
      { conversationId: selectedConversationId, content: newMessage.trim() },
      {
        onSuccess: () => {
          setNewMessage('')
        },
      }
    )
  }

  if (convsLoading) {
    return (
      <div className="h-[calc(100vh-12rem)] flex rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="w-80 border-r border-border p-4 space-y-4">
          <MessageSkeleton />
          <MessageSkeleton />
          <MessageSkeleton />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-text-secondary">Select a conversation</div>
        </div>
      </div>
    )
  }

  const conversationList = conversations || []

  return (
    <div className="h-[calc(100vh-12rem)] flex rounded-2xl bg-surface border border-border overflow-hidden">
      {/* Conversations List */}
      <div className="w-80 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-lg font-bold text-text">Messages 💬</h2>
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full mt-3 px-4 py-2.5 rounded-xl border border-border bg-background text-text 
                       focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
          />
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversationList.map((conv) => (
            <motion.button
              key={conv.id}
              whileHover={{ backgroundColor: 'rgba(var(--primary) / 0.05)' }}
              onClick={() => setSelectedConversationId(conv.id)}
              className={`w-full p-4 text-left border-b border-border transition-all ${
                selectedConversationId === conv.id ? 'bg-primary/5' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 
                                  flex items-center justify-center text-xl">
                    {conv.participantAvatar}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-text truncate">{conv.participantName}</span>
                    <span className="text-xs text-text-secondary">{conv.lastMessageTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary truncate">{conv.lastMessage}</span>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 w-5 h-5 rounded-full bg-primary text-white text-xs 
                                       flex items-center justify-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}

          {conversationList.length === 0 && (
            <div className="p-8 text-center">
              <div className="text-4xl mb-4">💬</div>
              <p className="text-text-secondary">No conversations yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversationId ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 
                              flex items-center justify-center text-lg">
                {selectedConversation?.participantAvatar}
              </div>
              <div>
                <div className="font-medium text-text">{selectedConversation?.participantName}</div>
                <div className="text-xs text-text-secondary">Online</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {msgsLoading ? (
                <div className="space-y-4">
                  <MessageSkeleton />
                  <MessageSkeleton />
                  <MessageSkeleton />
                </div>
              ) : (
                (messages || []).map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${
                      msg.senderId === 'me'
                        ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-2xl rounded-br-md'
                        : 'bg-background border border-border text-text rounded-2xl rounded-bl-md'
                    } px-4 py-3`}>
                      <div className="text-sm">{msg.content}</div>
                      <div className={`text-xs mt-1 ${
                        msg.senderId === 'me' ? 'text-white/70' : 'text-text-secondary'
                      }`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}

              {(!messages || messages.length === 0) && !msgsLoading && (
                <div className="text-center py-8">
                  <p className="text-text-secondary">No messages yet. Start the conversation!</p>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || sendMessageMutation.isPending}
                  className="px-6 py-3 rounded-xl btn-gradient font-semibold disabled:opacity-50"
                >
                  {sendMessageMutation.isPending ? 'Sending...' : 'Send'}
                </motion.button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-lg font-semibold text-text">Select a conversation</h3>
              <p className="text-text-secondary">Choose from your existing conversations or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
