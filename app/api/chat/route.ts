import { anthropic, MARA_SYSTEM } from '@/lib/claude'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { messages, currentAnswer } = await req.json()

    const formattedMessages = [
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'concierge' ? 'assistant' as const : 'user' as const,
        content: m.content,
      })),
      { role: 'user' as const, content: currentAnswer },
    ]

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 150,
      system: MARA_SYSTEM,
      messages: formattedMessages,
    })

    const text = response.content[0].type === 'text' ? response.content[0].text : ''

    return Response.json({ response: text })
  } catch (error) {
    console.error('Chat API error:', error)
    return Response.json({ error: 'Failed to get response' }, { status: 500 })
  }
}
