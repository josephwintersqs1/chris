'use client'

import { Trip } from '@/types/trip'

interface TripCardProps {
  trip: Trip
  index: number
  onClick: () => void
}

export default function TripCard({ trip, index, onClick }: TripCardProps) {
  return (
    <div
      className="flex flex-col cursor-pointer transition-colors duration-200 overflow-hidden group"
      style={{
        borderRight: index < 2 ? '1px solid var(--border)' : 'none',
        animation: `fadeUp 0.4s ease both ${60 + index * 100}ms`,
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--surface)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = ''
      }}
    >
      {/* Visual */}
      <div
        className="h-[180px] flex items-center justify-center text-[56px] relative overflow-hidden shrink-0"
        style={{
          background: trip.gradient,
          borderBottom: '1px solid var(--border)',
        }}
      >
        {trip.emoji}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(201,169,110,0.1) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Body */}
      <div className="px-8 py-7 flex flex-col flex-1 overflow-hidden">
        <div
          className="text-[10px] tracking-[0.16em] uppercase mb-2.5"
          style={{ color: 'var(--gold)' }}
        >
          {trip.tag}
        </div>
        <div
          className="text-[26px] font-normal leading-[1.1] mb-1"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          {trip.title}
        </div>
        <div className="text-[12px] mb-[18px]" style={{ color: 'var(--muted)' }}>
          {trip.location} · {trip.duration}
        </div>
        <div
          className="text-[13px] font-light leading-[1.7] italic flex-1 pl-3.5 mb-5"
          style={{
            color: 'var(--muted)',
            borderLeft: '2px solid var(--border)',
          }}
        >
          &ldquo;{trip.why}&rdquo;
        </div>
        <div
          className="flex items-center justify-between pt-4 shrink-0"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
            <span className="text-[22px] font-normal">{trip.priceDisplay}</span>{' '}
            <span
              className="text-[11px] font-light"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--muted)' }}
            >
              / person
            </span>
          </div>
          <div
            className="text-[11px] tracking-[0.1em] uppercase flex items-center gap-[5px] transition-[gap] duration-200 group-hover:gap-[9px]"
            style={{ color: 'var(--gold)' }}
          >
            View trip →
          </div>
        </div>
      </div>
    </div>
  )
}
