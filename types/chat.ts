export interface Message {
  id: string
  role: 'concierge' | 'user'
  content: string
  timestamp: Date
}

export interface UserProfile {
  mood: string
  who: string
  duration: string
  budget: string
  vibe: string
  rawAnswers?: string[]
}

export interface ConversationStep {
  id: keyof Omit<UserProfile, 'rawAnswers'>
  label: string
  question: string
  chips: string[]
  lines?: string[]
  followups?: Record<string, string>
}
