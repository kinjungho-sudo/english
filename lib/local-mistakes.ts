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
  next.setDate(next.getDate() + reviewIntervalDays(correctCount))
  return next.toISOString()
}

export function nextReviewLabel(correctCount: number) {
  const days = reviewIntervalDays(correctCount)
  if (days === 1) return '내일'
  return `${days}일 뒤`
}

const KEY = 'tq_local_mistakes'

export function selectReviewQueue(items: LocalMistake[], now = new Date()): LocalMistake[] {
  const active = items.filter(item => !item.mastered_at)
  const due = items.filter(item => {
    if (!item.mastered_at || !item.next_review_at) return false
    if (active.some(current => current.step_id === item.step_id && current.scenario_id === item.scenario_id)) return false
    return new Date(item.next_review_at).getTime() <= now.getTime()
  })
  return [...active, ...due].sort((a, b) => {
    if (!a.mastered_at && b.mastered_at) return -1
    if (a.mastered_at && !b.mastered_at) return 1
    return (b.mistake_count ?? 0) - (a.mistake_count ?? 0)
  })
}

export function readLocalMistakes(): LocalMistake[] {
  return readAllLocalMistakes().filter(item => !item.mastered_at)
}

export function readDueReviews(now = new Date()): LocalMistake[] {
  return selectReviewQueue(readAllLocalMistakes(), now).filter(item => Boolean(item.mastered_at))
}

export function readReviewQueue(now = new Date()): LocalMistake[] {
  return selectReviewQueue(readAllLocalMistakes(), now)
}

export function localReviewStillOpen(scenarioId: string, stepId: string, now = new Date()) {
  const item = readAllLocalMistakes().find(entry => entry.scenario_id === scenarioId && entry.step_id === stepId)
  if (!item) return null
  return selectReviewQueue([item], now).length > 0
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
        correct_count: 0,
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
  if (typeof window === 'undefined') return null
  const current = readAllLocalMistakes()
  const now = new Date()
  let scheduled: LocalMistake | null = null
  const next = current.map(item => {
    if (item.scenario_id !== scenarioId || item.step_id !== stepId) return item
    const correctCount = (item.correct_count ?? 0) + 1
    scheduled = {
      ...item,
      correct_count: correctCount,
      mastered_at: now.toISOString(),
      next_review_at: nextReviewIso(correctCount, now),
      updated_at: now.toISOString(),
    }
    return scheduled
  })
  localStorage.setItem(KEY, JSON.stringify(next))
  return scheduled
}

export function lapseLocalMistakeReview(scenarioId: string, stepId: string) {
  if (typeof window === 'undefined') return
  const current = readAllLocalMistakes()
  const now = new Date().toISOString()
  const next = current.map(item => {
    if (item.scenario_id !== scenarioId || item.step_id !== stepId) return item
    return {
      ...item,
      mastered_at: null,
      correct_count: 0,
      next_review_at: null,
      updated_at: now,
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
