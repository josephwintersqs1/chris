'use client'

import { UserProfile } from '@/types/chat'
import { SCRIPT } from '@/lib/conversation'

interface ProfileSidebarProps {
  profile: Partial<UserProfile>
}

export default function ProfileSidebar({ profile }: ProfileSidebarProps) {
  const entries = SCRIPT.filter((s) => profile[s.id]).map((s) => ({
    key: s.id,
    label: s.label,
    value: profile[s.id]!,
  }))

  return (
    <aside
      className="w-[280px] flex flex-col shrink-0 h-screen px-7 py-9"
      style={{
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
      }}
    >
      <div
        className="text-[17px] tracking-[0.2em] uppercase mb-13"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}
      >
        Voie
      </div>

      <div
        className="text-[10px] tracking-[0.16em] uppercase mb-[22px]"
        style={{ color: 'var(--muted)' }}
      >
        Your profile
      </div>

      <div className="flex flex-col gap-[18px] flex-1">
        {entries.length === 0 ? (
          <div
            className="text-[13px] font-light leading-[1.7] italic"
            style={{ color: 'var(--muted)' }}
          >
            Your answers will build up here as we talk.
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.key} style={{ animation: 'slideIn 0.35s ease forwards' }}>
              <div
                className="text-[10px] tracking-[0.12em] uppercase mb-1"
                style={{ color: 'var(--muted)' }}
              >
                {entry.label}
              </div>
              <div
                className="text-[17px] leading-[1.2]"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
              >
                {entry.value}
              </div>
            </div>
          ))
        )}
      </div>

      <div
        className="text-[11px] leading-[1.65] pt-6"
        style={{ color: 'var(--muted)', borderTop: '1px solid var(--border)' }}
      >
        Every trip makes the next recommendation sharper.
      </div>
    </aside>
  )
}
