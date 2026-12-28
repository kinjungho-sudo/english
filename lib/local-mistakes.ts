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
  created_at: string
  updated_at: string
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

export function readLocalMistakeStepIds(scenarioId: string) {
  return new Set(readLocalMistakes().filter(item => item.scenario_id === scenarioId).map(item => item.step_id))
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
        created_at: now,
        updated_at: now,
      }
  const rest = current.filter(item => !(item.step_id === entry.stepId && item.scenario_id === entry.scenarioId))
  localStorage.setItem(KEY, JSON.stringify([...rest, next]))
}

export function markLocalMistakeMastered(scenarioId: string, stepId: string) {
  if (typeof window === 'undefined') return
  const current = readAllLocalMistakes()
  const next = current.map(item => (
    item.scenario_id === scenarioId && item.step_id === stepId
      ? { ...item, mastered_at: new Date().toISOString(), updated_at: new Date().toISOString() }
      : item
  ))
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
