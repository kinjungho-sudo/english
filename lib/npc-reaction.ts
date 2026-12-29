import type { Expression } from '@/lib/assets'

export type NpcGesture = 'smile' | 'nod' | 'guide' | 'praise' | 'puzzled' | 'listen'

export type NpcReaction = {
  expression: Expression
  gesture: NpcGesture
  label: string
}

const LABELS: Record<NpcGesture, string> = {
  smile: '정중하게 미소 지어요',
  nod: '고개를 끄덕여요',
  guide: '방향을 가리켜요',
  praise: '밝게 칭찬해요',
  puzzled: '고개를 갸웃해요',
  listen: '귀 기울여 들어요',
}

export function reactionForLine(line: string): NpcReaction {
  const text = line.toLowerCase()
  if (/welcome|good morning|good afternoon|hello|hi there|hi!/.test(text)) {
    return { expression: 'happy', gesture: 'smile', label: LABELS.smile }
  }
  if (/follow|left|right|this way|behind|gate|signs|exit|down the hall/.test(text)) {
    return { expression: 'neutral', gesture: 'guide', label: LABELS.guide }
  }
  if (/have a|enjoy|thank you for|safe travels|feel better/.test(text)) {
    return { expression: 'happy', gesture: 'smile', label: LABELS.smile }
  }
  if (/\?$/.test(line.trim())) {
    return { expression: 'neutral', gesture: 'listen', label: LABELS.listen }
  }
  return { expression: 'neutral', gesture: 'nod', label: LABELS.nod }
}

export function reactionForHint(): NpcReaction {
  return { expression: 'neutral', gesture: 'guide', label: '힌트를 가리켜요' }
}

export function reactionForWaiting(): NpcReaction {
  return { expression: 'neutral', gesture: 'listen', label: '답을 기다려요' }
}

export function reactionForAnswer(input: {
  goalAchieved: boolean
  score: number
  feedback?: string | null
  userInput: string
}): NpcReaction {
  if (!input.goalAchieved) {
    return { expression: 'thinking', gesture: 'puzzled', label: LABELS.puzzled }
  }
  const polite = /\b(please|could|excuse me|i would|i'd)\b/i.test(input.userInput)
  if (input.score >= 88 && polite) {
    return { expression: 'happy', gesture: 'praise', label: LABELS.praise }
  }
  if (input.feedback?.includes('뜻은 통해요')) {
    return { expression: 'okay', gesture: 'smile', label: '알아듣고 부드럽게 미소 지어요' }
  }
  return { expression: 'okay', gesture: 'nod', label: LABELS.nod }
}
