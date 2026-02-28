'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useChat } from '@/hooks/useChat'
import ProfileSidebar from './ProfileSidebar'
import MessageList from './MessageList'
import InputBar from './InputBar'

export default function ChatShell() {
  const router = useRouter()
  const {
    messages,
    profile,
    isTyping,
    inputEnabled,
    chips,
    phase,
    handleAnswer,
    startChat,
  } = useChat()

  useEffect(() => {
    startChat()
  }, [startChat])

  useEffect(() => {
    if (phase === 'done') {
      const params = new URLSearchParams()
      Object.entries(profile).forEach(([k, v]) => {
        if (v) params.set(k, v)
      })
      setTimeout(() => {
        router.push(`/results?${params.toString()}`)
      }, 500)
    }
  }, [phase, profile, router])

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="hidden md:flex">
        <ProfileSidebar profile={profile} />
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
        {/* Topbar */}
        <div
          className="px-9 py-5 flex items-center gap-3.5 shrink-0"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-[15px]"
            style={{
              background: 'var(--gold-dim)',
              border: '1px solid var(--gold)',
              fontFamily: 'var(--font-display)',
              color: 'var(--gold)',
            }}
          >
            M
          </div>
          <div>
            <div className="text-[15px] font-medium" style={{ color: 'var(--text)' }}>
              Mara
            </div>
            <div className="text-[12px] flex items-center gap-1.5 mt-[1px]" style={{ color: 'var(--gold)' }}>
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: 'var(--gold)', animation: 'pulse 2s ease infinite' }}
              />
              Your travel concierge
            </div>
          </div>
        </div>

        <MessageList messages={messages} isTyping={isTyping} />
        <InputBar chips={chips} disabled={!inputEnabled} onSubmit={handleAnswer} />
      </div>
    </div>
  )
}
