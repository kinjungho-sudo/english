import { classifyMistakeTypes, type MistakeType } from '@/lib/speak-feedback'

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
  mistake_types?: MistakeType[]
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
const BACKUP_KEY = 'tq_local_mistakes_backup'

export function topMistakeType(items: LocalMistake[]): MistakeType | null {
  const counts = new Map<MistakeType, number>()
  for (const item of items) {
    if (item.mastered_at) continue
    for (const type of item.mistake_types ?? []) {
      counts.set(type, (counts.get(type) ?? 0) + (item.mistake_count ?? 1))
    }
  }
  let best: MistakeType | null = null
  let bestCount = 0
  for (const [type, count] of counts) {
    if (count > bestCount) {
      best = type
      bestCount = count
    }
  }
  return best
}

export function selectReviewQueue(items: LocalMistake[], now = new Date()): LocalMistake[] {
  const active = items.filter(item => !item.mastered_at)
  const due = items.filter(item => {
    if (!item.mastered_at || !item.next_review_at) return false
    if (active.some(current => current.step_id === item.step_id && current.scenario_id === item.scenario_id)) return false
    return new Date(item.next_review_at).getTime() <= now.getTime()
  })
  const weakType = topMistakeType(active)
  return [...active, ...due].sort((a, b) => {
    if (!a.mastered_at && b.mastered_at) return -1
    if (a.mastered_at && !b.mastered_at) return 1
    const aScore = (a.mistake_count ?? 0) * 2 + (weakType && a.mistake_types?.includes(weakType) ? 1 : 0)
    const bScore = (b.mistake_count ?? 0) * 2 + (weakType && b.mistake_types?.includes(weakType) ? 1 : 0)
    return bScore - aScore
  })
}

export function readLocalMistakes(): LocalMistake[] {
  return readAllLocalMistakes().filter(item => !item.mastered_at)
}

export function readMasteredLocalMistakes(): LocalMistake[] {
  return readAllLocalMistakes().filter(item => Boolean(item.mastered_at))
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
  const types = classifyMistakeTypes(entry.wrongInput, entry.correctExpression)
  const next: LocalMistake = existing
    ? {
        ...existing,
        wrong_input: entry.wrongInput,
        correct_expression: entry.correctExpression,
        context: entry.context,
        mistake_count: existing.mistake_count + 1,
        mistake_types: [...new Set([...(existing.mistake_types ?? []), ...types])],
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
        mistake_types: types,
        mastered_at: null,
        correct_count: 0,
        next_review_at: null,
        created_at: now,
        updated_at: now,
      }
  const rest = current.filter(item => !(item.step_id === entry.stepId && item.scenario_id === entry.scenarioId))
  writeLocalMistakes([...rest, next])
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
  writeLocalMistakes(next)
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
  writeLocalMistakes(next)
}

function isMistake(value: unknown): value is LocalMistake {
  if (!value || typeof value !== 'object') return false
  const item = value as LocalMistake
  return Boolean(item.scenario_id && item.step_id && item.correct_expression)
}

function parseMistakes(raw: string | null): LocalMistake[] | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return null
    return parsed.filter(isMistake)
  } catch {
    return null
  }
}

function writeLocalMistakes(items: LocalMistake[]) {
  if (typeof window === 'undefined') return
  try {
    const current = localStorage.getItem(KEY)
    if (current && parseMistakes(current) !== null) localStorage.setItem(BACKUP_KEY, current)
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // 저장 공간이 없어도 학습은 계속한다.
  }
}

function readAllLocalMistakes(): LocalMistake[] {
  if (typeof window === 'undefined') return []
  const primary = parseMistakes(localStorage.getItem(KEY))
  if (primary !== null) return primary
  const backup = parseMistakes(localStorage.getItem(BACKUP_KEY))
  if (!backup) return []
  try {
    localStorage.setItem(KEY, JSON.stringify(backup))
  } catch {
    // 복구본을 다시 쓰지 못해도 읽은 기록은 돌려준다.
  }
  return backup
}
