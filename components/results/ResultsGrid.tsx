'use client'

import { Trip } from '@/types/trip'
import TripCard from './TripCard'

interface ResultsGridProps {
  trips: Trip[]
  onCardClick: (trip: Trip) => void
}

export default function ResultsGrid({ trips, onCardClick }: ResultsGridProps) {
  return (
    <div
      className="grid grid-cols-3 flex-1 overflow-hidden"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      {trips.map((trip, i) => (
        <TripCard
          key={trip.id}
          trip={trip}
          index={i}
          onClick={() => onCardClick(trip)}
        />
      ))}
    </div>
  )
}
