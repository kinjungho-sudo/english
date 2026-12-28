export type LocalMistake = {
  id: string
  user_id: string
  scenario_id: string
  step_id: string
  wrong_input: string
  correct_expression: string
  context: string | null
  mistake_count: number
  mastered_at: string | null
  correct_count?: number
  next_review_at?: string | null
  created_at: string
  updated_at: string
}

const REVIEW_DAYS = [1, 3, 7, 14]

export function reviewIntervalDays(correctCount: number) {
  const index = Math.min(Math.max(correctCount, 1), REVIEW_DAYS.length) - 1
  return REVIEW_DAYS[index]
}

export function nextReviewIso(correctCount: number, now = new Date()) {
  const next = new Date(now.getTime())
  next.setUTCDate(next.getUTCDate() + reviewIntervalDays(correctCount))
  return next.toISOString()
}

const KEY = 'tq_local_mistakes'

export function readLocalMistakes(): LocalMistake[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as LocalMistake[]
    return Array.isArray(parsed) ? parsed.filter(item => !item.mastered_at) : []
  } catch {
    return []
  }
}

export function readDueReviews(now = new Date()): LocalMistake[] {
  return readAllLocalMistakes().filter(item => {
    if (!item.mastered_at || !item.next_review_at) return false
    return new Date(item.next_review_at).getTime() <= now.getTime()
  })
}

export function readReviewQueue(now = new Date()): LocalMistake[] {
  const active = readLocalMistakes()
  const due = readDueReviews(now).filter(item => !active.some(current => current.step_id === item.step_id && current.scenario_id === item.scenario_id))
  return [...active, ...due].sort((a, b) => {
    if (!a.mastered_at && b.mastered_at) return -1
    if (a.mastered_at && !b.mastered_at) return 1
    return (b.mistake_count ?? 0) - (a.mistake_count ?? 0)
  })
}

export function readLocalMistakeStepIds(scenarioId: string, now = new Date()) {
  const ids = readReviewQueue(now)
    .filter(item => item.scenario_id === scenarioId)
    .map(item => item.step_id)
  return new Set(ids)
}

export function saveLocalMistake(entry: {
  scenarioId: string
  stepId: string
  wrongInput: string
  correctExpression: string
  context: string | null
}) {
  if (typeof window === 'undefined') return
  const current = readAllLocalMistakes()
  const existing = current.find(item => item.step_id === entry.stepId && item.scenario_id === entry.scenarioId)
  const now = new Date().toISOString()
  const next: LocalMistake = existing
    ? {
        ...existing,
        wrong_input: entry.wrongInput,
        correct_expression: entry.correctExpression,
        context: entry.context,
        mistake_count: existing.mistake_count + 1,
        mastered_at: null,
        next_review_at: null,
        updated_at: now,
      }
    : {
        id: `local-${entry.stepId}`,
        user_id: 'local-guest',
        scenario_id: entry.scenarioId,
        step_id: entry.stepId,
        wrong_input: entry.wrongInput,
        correct_expression: entry.correctExpression,
        context: entry.context,
        mistake_count: 1,
        mastered_at: null,
        correct_count: 0,
        next_review_at: null,
        created_at: now,
        updated_at: now,
      }
  const rest = current.filter(item => !(item.step_id === entry.stepId && item.scenario_id === entry.scenarioId))
  localStorage.setItem(KEY, JSON.stringify([...rest, next]))
}

export function markLocalMistakeMastered(scenarioId: string, stepId: string) {
  if (typeof window === 'undefined') return
  const current = readAllLocalMistakes()
  const now = new Date()
  const next = current.map(item => {
    if (item.scenario_id !== scenarioId || item.step_id !== stepId) return item
    const correctCount = (item.correct_count ?? 0) + 1
    return {
      ...item,
      correct_count: correctCount,
      mastered_at: now.toISOString(),
      next_review_at: nextReviewIso(correctCount, now),
      updated_at: now.toISOString(),
    }
  })
  localStorage.setItem(KEY, JSON.stringify(next))
}

function readAllLocalMistakes(): LocalMistake[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as LocalMistake[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
