import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const sig = req.headers.get('stripe-signature')

    if (!sig) {
      return Response.json({ error: 'Missing signature' }, { status: 400 })
    }

    // Placeholder: verify Stripe signature and handle events
    console.log('Webhook received, body length:', body.length)

    return Response.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return Response.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}
