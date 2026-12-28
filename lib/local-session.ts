export type LocalSession = {
  scenarioId: string
  stepId: string
  score: number
  updatedAt: string
}

const KEY = 'tq_local_session'

export function readLocalSession(scenarioId: string): LocalSession | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as LocalSession
    if (!parsed || parsed.scenarioId !== scenarioId || !parsed.stepId) return null
    return parsed
  } catch {
    return null
  }
}

export function writeLocalSession(entry: { scenarioId: string; stepId: string; score: number }) {
  if (typeof window === 'undefined') return
  const next: LocalSession = { ...entry, updatedAt: new Date().toISOString() }
  localStorage.setItem(KEY, JSON.stringify(next))
}

export function clearLocalSession(scenarioId: string) {
  if (typeof window === 'undefined') return
  const current = readLocalSession(scenarioId)
  if (current) localStorage.removeItem(KEY)
}
