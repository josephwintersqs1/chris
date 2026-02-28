'use client'

import { useState, useCallback, useRef } from 'react'
import { Message, UserProfile } from '@/types/chat'
import { SCRIPT, GENERIC_FOLLOWUPS } from '@/lib/conversation'
import { v4 as uuid } from 'uuid'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export type ChatPhase = 'conversation' | 'generating' | 'done'

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [profile, setProfile] = useState<Partial<UserProfile>>({})
  const [step, setStep] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [inputEnabled, setInputEnabled] = useState(false)
  const [chips, setChips] = useState<string[]>([])
  const [phase, setPhase] = useState<ChatPhase>('conversation')
  const busyRef = useRef(false)

  const addMessage = useCallback((role: 'concierge' | 'user', content: string) => {
    setMessages((prev) => [
      ...prev,
      { id: uuid(), role, content, timestamp: new Date() },
    ])
  }, [])

  const runStep = useCallback(
    async (idx: number) => {
      const s = SCRIPT[idx]
      setInputEnabled(false)
      setChips([])

      if (s.lines) {
        for (const line of s.lines) {
          setIsTyping(true)
          await sleep(600 + line.length * 16)
          setIsTyping(false)
          addMessage('concierge', line)
          await sleep(260)
        }
      }

      setIsTyping(true)
      await sleep(600 + s.question.length * 14)
      setIsTyping(false)
      addMessage('concierge', s.question)
      setChips(s.chips)
      setInputEnabled(true)
    },
    [addMessage]
  )

  const handleAnswer = useCallback(
    async (answer: string) => {
      if (busyRef.current) return
      busyRef.current = true
      setInputEnabled(false)

      const s = SCRIPT[step]
      addMessage('user', answer)

      setProfile((prev) => ({ ...prev, [s.id]: answer }))

      const fu =
        s.followups?.[answer] ||
        GENERIC_FOLLOWUPS[Math.floor(Math.random() * GENERIC_FOLLOWUPS.length)]

      await sleep(200)
      setIsTyping(true)
      await sleep(500 + fu.length * 13)
      setIsTyping(false)
      addMessage('concierge', fu)
      await sleep(260)

      const nextStep = step + 1
      setStep(nextStep)

      if (nextStep < SCRIPT.length) {
        busyRef.current = false
        await runStep(nextStep)
      } else {
        setPhase('generating')
        setIsTyping(true)
        await sleep(800)
        setIsTyping(false)
        addMessage('concierge', 'Perfect. I have everything I need.')
        await sleep(350)
        setIsTyping(true)
        await sleep(1400)
        setIsTyping(false)
        addMessage(
          'concierge',
          "Give me a moment — putting together three options that actually fit you."
        )
        await sleep(400)
        setIsTyping(true)
        await sleep(2000)
        setIsTyping(false)
        busyRef.current = false
        setPhase('done')
      }
    },
    [step, addMessage, runStep]
  )

  const startChat = useCallback(async () => {
    setMessages([])
    setProfile({})
    setStep(0)
    setPhase('conversation')
    setChips([])
    busyRef.current = false
    await sleep(300)
    runStep(0)
  }, [runStep])

  return {
    messages,
    profile,
    step,
    isTyping,
    inputEnabled,
    chips,
    phase,
    handleAnswer,
    startChat,
  }
}
