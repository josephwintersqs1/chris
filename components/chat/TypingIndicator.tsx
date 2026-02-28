'use client'

export default function TypingIndicator() {
  return (
    <div className="flex gap-2.5" style={{ animation: 'msgIn 0.25s ease forwards' }}>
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
      <div
        className="flex gap-[5px] items-center px-[22px] py-[18px]"
        style={{
          background: 'var(--bubble-ai)',
          border: '1px solid var(--border)',
          borderRadius: '3px 18px 18px 18px',
        }}
      >
        {[0, 0.2, 0.4].map((delay, i) => (
          <div
            key={i}
            className="w-[7px] h-[7px] rounded-full"
            style={{
              background: 'var(--muted)',
              animation: `bounce 1.2s ease infinite ${delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
