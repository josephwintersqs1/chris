'use client'

import { Trip } from '@/types/trip'

interface TripDrawerProps {
  trip: Trip | null
  onClose: () => void
  onBook: (tripId: string) => void
}

export default function TripDrawer({ trip, onClose, onBook }: TripDrawerProps) {
  if (!trip) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 cursor-pointer"
        style={{
          background: 'rgba(8,7,6,0.8)',
          backdropFilter: 'blur(6px)',
          animation: 'fadeIn 0.25s ease',
        }}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 bottom-0 w-[520px] overflow-y-auto z-[51]"
        style={{
          background: 'var(--surface)',
          borderLeft: '1px solid var(--border)',
          animation: 'slideDrawerIn 0.32s cubic-bezier(0.4,0,0.2,1) forwards',
        }}
      >
        {/* Visual */}
        <div
          className="h-[220px] flex items-center justify-center text-[72px] relative shrink-0"
          style={{ background: trip.gradient }}
        >
          <span>{trip.emoji}</span>
          <button
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-[15px] cursor-pointer transition-colors duration-200 z-10"
            style={{
              background: 'rgba(0,0,0,0.5)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              borderRadius: '2px',
            }}
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-10 py-9 pb-14">
          <div
            className="text-[10px] tracking-[0.16em] uppercase mb-2.5"
            style={{ color: 'var(--gold)' }}
          >
            {trip.tag}
          </div>
          <div
            className="text-[38px] font-normal mb-1"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
          >
            {trip.title}
          </div>
          <div className="text-[13px] mb-8" style={{ color: 'var(--muted)' }}>
            {trip.location} · {trip.duration}
          </div>

          {/* Itinerary */}
          {trip.itinerary.map((day, i) => (
            <div
              key={i}
              className="flex gap-5 pb-5 mb-5"
              style={{
                borderBottom: i < trip.itinerary.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <div
                className="text-[10px] tracking-[0.12em] uppercase w-[72px] shrink-0 pt-[2px]"
                style={{ color: 'var(--muted)' }}
              >
                {day.label}
              </div>
              <div
                className="text-[14px] leading-[1.65] font-light"
                style={{ color: 'var(--text)' }}
              >
                {day.description}
              </div>
            </div>
          ))}

          {/* Actions */}
          <div
            className="flex flex-col gap-2.5 mt-8 pt-8"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <button
              className="flex items-center justify-between px-7 py-[18px] text-[14px] font-medium cursor-pointer transition-colors duration-200 hover:opacity-90"
              style={{
                background: 'var(--gold)',
                color: '#0c0b09',
                border: 'none',
                fontFamily: 'var(--font-body)',
              }}
              onClick={() => onBook(trip.id)}
            >
              <span>Reserve this trip</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400 }}>
                {trip.priceDisplay}{' '}
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 300 }}>
                  / person
                </span>
              </span>
            </button>
            <button
              className="px-7 py-3.5 text-[13px] font-light cursor-pointer transition-all duration-200 text-center hover:text-[var(--text)]"
              style={{
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--muted)',
                fontFamily: 'var(--font-body)',
              }}
              onClick={onClose}
            >
              I&apos;d like to change something
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDrawerIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  )
}
