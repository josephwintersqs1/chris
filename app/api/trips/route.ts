import { TRIPS } from '@/lib/trips'

export async function POST() {
  return Response.json({ trips: TRIPS })
}

export async function GET() {
  return Response.json({ trips: TRIPS })
}
