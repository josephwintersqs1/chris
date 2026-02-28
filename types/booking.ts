export interface Booking {
  id: string
  tripId: string
  userId?: string
  email: string
  leadTravelerName: string
  numberOfTravelers: number
  travelDates: { start: Date; end: Date }
  totalAmount: number
  status: 'pending' | 'confirmed' | 'cancelled'
  stripePaymentIntentId: string
  specialNotes?: string
  createdAt: Date
}
