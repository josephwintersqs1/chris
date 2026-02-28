import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { tripId, travelers, email, name } = body

    // Placeholder: in production, create Stripe PaymentIntent + DB booking record
    const bookingId = `bk_${Date.now()}`

    return Response.json({
      bookingId,
      tripId,
      travelers,
      email,
      name,
      status: 'pending',
    })
  } catch (error) {
    console.error('Book API error:', error)
    return Response.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}
