export interface Trip {
  id: string
  tag: string
  title: string
  location: string
  duration: string
  pricePerPerson: number
  priceDisplay: string
  emoji: string
  gradient: string
  why?: string
  itinerary: ItineraryDay[]
}

export interface ItineraryDay {
  label: string
  description: string
}
