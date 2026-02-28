'use client'

import { useState, useRef, useEffect } from 'react'

interface InputBarProps {
  chips: string[]
  disabled: boolean
  onSubmit: (value: string) => void
}

export default function InputBar({ chips, disabled, onSubmit }: InputBarProps) {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!disabled) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [disabled])

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    setValue('')
    onSubmit(trimmed)
  }

  const handleChip = (chip: string) => {
    if (disabled) return
    setValue('')
    onSubmit(chip)
  }

  return (
    <div
      className="px-9 pt-4 pb-6 shrink-0"
      style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}
    >
      <div className="flex gap-2 mb-3">
        <input
          ref={inputRef}
          type="text"
          className="flex-1 text-[15px] font-light px-5 py-[13px] outline-none transition-[border-color] duration-[180ms] rounded-full"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            fontFamily: 'var(--font-body)',
          }}
          placeholder="Type your answer…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          disabled={disabled}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--gold)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        />
        <button
          className="w-[46px] h-[46px] rounded-full flex items-center justify-center text-[18px] shrink-0 transition-all duration-[180ms] cursor-pointer leading-none disabled:opacity-25 disabled:cursor-not-allowed hover:enabled:scale-[1.06]"
          style={{ background: 'var(--gold)', color: '#0c0b09' }}
          onClick={handleSend}
          disabled={disabled || !value.trim()}
        >
          ↑
        </button>
      </div>

      {chips.length > 0 && (
        <>
          <div
            className="text-[10px] tracking-[0.14em] uppercase mb-2"
            style={{ color: 'var(--muted)' }}
          >
            Or choose one
          </div>
          <div className="flex flex-wrap gap-[7px]">
            {chips.map((chip) => (
              <button
                key={chip}
                className="px-[18px] py-[9px] text-[13px] font-light cursor-pointer transition-all duration-[180ms] rounded-full disabled:opacity-30 disabled:cursor-not-allowed disabled:pointer-events-none"
                style={{
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,0.03)',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-body)',
                }}
                onClick={() => handleChip(chip)}
                disabled={disabled}
                onMouseEnter={(e) => {
                  if (!disabled) {
                    e.currentTarget.style.borderColor = 'var(--gold)'
                    e.currentTarget.style.background = 'var(--gold-dim)'
                    e.currentTarget.style.color = 'var(--gold)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                  e.currentTarget.style.color = 'var(--text)'
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
