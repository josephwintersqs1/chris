import { NextRequest } from 'next/server'

export async function GET() {
  return Response.json({ profile: null })
}

export async function PUT(req: NextRequest) {
  try {
    const profile = await req.json()
    return Response.json({ profile, updated: true })
  } catch (error) {
    console.error('Profile API error:', error)
    return Response.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}
