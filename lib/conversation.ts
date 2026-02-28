import { ConversationStep } from '@/types/chat'

export const SCRIPT: ConversationStep[] = [
  {
    id: 'mood',
    label: 'Feeling',
    lines: [
      "Hey — I'm Mara, your travel concierge here at Voie.",
      "I don't search the internet for deals. I find what actually fits you.",
      'So let me ask —',
    ],
    question: 'How are you feeling about your next trip?',
    chips: ['I need to escape', 'I want an adventure', 'Something romantic', 'I just want to explore'],
    followups: {
      "I need to escape": "Got it. Life's been a lot. We'll find somewhere you can actually exhale.",
      'I want an adventure': "Love that. Let's find something that'll make a good story.",
      'Something romantic': 'Perfect. I know some places that are quietly spectacular.',
      'I just want to explore': 'Good instinct. The best trips usually have no real agenda.',
    },
  },
  {
    id: 'who',
    label: 'Traveling as',
    question: "Who's coming with you?",
    chips: ['Just me', 'Me and my partner', 'Family with kids', 'A group of friends'],
    followups: {
      'Just me': 'Solo is underrated. You move exactly how you want.',
      'Me and my partner': 'Nice. A proper trip for two.',
      'Family with kids': "Got it — I'll think through logistics so you can actually enjoy it.",
      'A group of friends': 'Groups are fun to plan. Everyone ends up surprised.',
    },
  },
  {
    id: 'duration',
    label: 'How long',
    question: 'How long can you actually get away?',
    chips: ['A long weekend', 'About a week', 'Two weeks or more', "I'm flexible"],
    followups: {
      'A long weekend': 'A long weekend done right beats a mediocre two weeks.',
      'About a week': "One week is plenty if we're thoughtful about it.",
      'Two weeks or more': 'Plenty of room. We can go somewhere that takes time to unfold.',
      "I'm flexible": 'Flexibility is a real advantage when it comes to travel.',
    },
  },
  {
    id: 'budget',
    label: 'Budget',
    question: "What's your honest budget per person?",
    chips: ['Under $2k', '$2k – $5k', '$5k – $10k', 'Not a constraint'],
    followups: {
      'Under $2k': "More than enough for something genuinely good if we're smart.",
      '$2k – $5k': 'That range opens up a lot of really interesting options.',
      '$5k – $10k': 'That gives us real room to move.',
      'Not a constraint': "Then we focus purely on the experience. My favorite kind of brief.",
    },
  },
  {
    id: 'vibe',
    label: 'Daily pace',
    question: 'Last one — what does the perfect day look like?',
    chips: ['Slow mornings, no schedule', 'Active — hiking and moving', 'Culture, food, markets', 'Mix of everything'],
    followups: {
      'Slow mornings, no schedule': "Perfect. We'll build in real breathing room.",
      'Active — hiking and moving': "Good. I'll make sure there's real terrain.",
      'Culture, food, markets': 'The best way to actually understand a place.',
      'Mix of everything': 'Honestly the ideal. Balance makes a trip.',
    },
  },
]

export const GENERIC_FOLLOWUPS = [
  "Got it — that's helpful.",
  'Noted, good to know.',
  "Makes sense. I'll keep that in mind.",
  'Perfect, that narrows things down nicely.',
  'Good. That gives me a clearer picture.',
]
