'use client'

import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { TRIPS } from '@/lib/trips'
import { Trip } from '@/types/trip'
import ResultsGrid from '@/components/results/ResultsGrid'
import TripDrawer from '@/components/results/TripDrawer'

function ResultsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [drawerTrip, setDrawerTrip] = useState<Trip | null>(null)

  const who = searchParams.get('who') || 'you'
  const profileParts = ['mood', 'who', 'duration', 'budget', 'vibe']
    .map((k) => searchParams.get(k))
    .filter(Boolean)

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ animation: 'fadeUp 0.45s ease forwards' }}>
      {/* Top */}
      <div
        className="px-14 pt-13 pb-10 flex items-end justify-between shrink-0"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div>
          <div
            className="text-[10px] tracking-[0.18em] uppercase mb-3"
            style={{ color: 'var(--gold)' }}
          >
            Three options, curated for you
          </div>
          <h2
            className="text-[clamp(36px,3.5vw,56px)] font-normal leading-[1.1]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Here&apos;s what I&apos;d
            <br />
            send{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>
              {who.toLowerCase()}.
            </em>
          </h2>
          {profileParts.length > 0 && (
            <div className="text-[13px] mt-3 leading-[1.6]" style={{ color: 'var(--muted)' }}>
              Based on: {profileParts.join(' · ')}
            </div>
          )}
        </div>
        <button
          className="px-5 py-3 text-[12px] tracking-[0.06em] cursor-pointer transition-all duration-[180ms] whitespace-nowrap self-end hover:text-[var(--text)]"
          style={{
            border: '1px solid var(--border)',
            background: 'transparent',
            color: 'var(--muted)',
            fontFamily: 'var(--font-body)',
          }}
          onClick={() => router.push('/chat')}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--muted)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >
          ← Start over
        </button>
      </div>

      <ResultsGrid trips={TRIPS} onCardClick={setDrawerTrip} />

      <TripDrawer
        trip={drawerTrip}
        onClose={() => setDrawerTrip(null)}
        onBook={(tripId) => router.push(`/book/${tripId}`)}
      />
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense>
      <ResultsContent />
    </Suspense>
  )
}
