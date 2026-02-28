'use client'

import { Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { TRIPS } from '@/lib/trips'

function DashboardContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const tripId = searchParams.get('trip')
  const trip = TRIPS.find((t) => t.id === tripId) || TRIPS[0]

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <div
        className="px-14 py-6 flex items-center justify-between"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div
          className="text-[17px] tracking-[0.2em] uppercase cursor-pointer"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}
          onClick={() => router.push('/')}
        >
          Voie
        </div>
        <div className="text-[12px] tracking-[0.08em] uppercase" style={{ color: 'var(--muted)' }}>
          Your trip
        </div>
      </div>

      <div className="max-w-[720px] mx-auto px-8 py-16" style={{ animation: 'fadeUp 0.45s ease forwards' }}>
        {/* Confirmation */}
        <div className="text-center mb-16">
          <div className="text-[48px] mb-6">{trip.emoji}</div>
          <div
            className="text-[10px] tracking-[0.18em] uppercase mb-3"
            style={{ color: 'var(--gold)' }}
          >
            Booking confirmed
          </div>
          <h1
            className="text-[clamp(32px,4vw,48px)] font-normal mb-2"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
          >
            {trip.title}
          </h1>
          <p className="text-[14px]" style={{ color: 'var(--muted)' }}>
            {trip.location} · {trip.duration}
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h3
            className="text-[10px] tracking-[0.16em] uppercase mb-6"
            style={{ color: 'var(--gold)' }}
          >
            Your itinerary
          </h3>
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
        </div>

        {/* Contact */}
        <div
          className="p-8 rounded-sm text-center"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <p className="text-[14px] font-light mb-4" style={{ color: 'var(--muted)' }}>
            Questions? Mara&apos;s here.
          </p>
          <button
            className="px-6 py-3 text-[13px] cursor-pointer transition-all duration-200 hover:text-[var(--text)]"
            style={{
              border: '1px solid var(--border)',
              background: 'transparent',
              color: 'var(--muted)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Message your concierge
          </button>
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense>
      <DashboardContent />
    </Suspense>
  )
}
