'use client'

interface MessageBubbleProps {
  role: 'concierge' | 'user'
  content: string
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === 'user'

  return (
    <div
      className={`flex gap-2.5 mb-4 ${isUser ? 'flex-row-reverse ml-auto max-w-[80%]' : 'max-w-[80%]'}`}
      style={{ animation: 'msgIn 0.3s ease forwards' }}
    >
      {!isUser && (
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
      )}
      <div
        className="px-[18px] py-[14px] text-[15px] leading-[1.65]"
        style={{
          background: isUser ? 'var(--gold)' : 'var(--bubble-ai)',
          color: isUser ? '#0c0b09' : 'var(--text)',
          fontWeight: isUser ? 400 : 300,
          border: isUser ? 'none' : '1px solid var(--border)',
          borderRadius: isUser ? '18px 18px 3px 18px' : '3px 18px 18px 18px',
        }}
      >
        {content}
      </div>
    </div>
  )
}
