import type { UserProgress } from '@/lib/scenarios/data'

const KEY = 'tq_local_progress'

export function readLocalProgress(): UserProgress[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as UserProgress[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeLocalProgress(entry: {
  scenarioId: string
  stepsCompleted: number
  totalScore: number
  completed: boolean
}) {
  if (typeof window === 'undefined') return
  const current = readLocalProgress()
  const existing = current.find(item => item.scenario_id === entry.scenarioId)
  const next: UserProgress = {
    id: existing?.id ?? `local-${entry.scenarioId}`,
    user_id: 'local-guest',
    scenario_id: entry.scenarioId,
    completed_at: entry.completed
      ? (existing?.completed_at ?? new Date().toISOString())
      : (existing?.completed_at ?? null),
    total_score: Math.max(existing?.total_score ?? 0, entry.totalScore),
    steps_completed: Math.max(existing?.steps_completed ?? 0, entry.stepsCompleted),
  }
  const rest = current.filter(item => item.scenario_id !== entry.scenarioId)
  localStorage.setItem(KEY, JSON.stringify([...rest, next]))
}
