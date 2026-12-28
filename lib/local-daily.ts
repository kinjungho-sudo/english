export type LocalDaily = {
  date: string
  sentences: number
  completedScenarioIds: string[]
  streak: number
  lastActiveDate: string
}

const KEY = 'tq_local_daily'

export function todayKey(now = new Date()) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function yesterdayKey(now = new Date()) {
  const prev = new Date(now.getTime())
  prev.setDate(prev.getDate() - 1)
  return todayKey(prev)
}

export function emptyDaily(now = new Date()): LocalDaily {
  return {
    date: todayKey(now),
    sentences: 0,
    completedScenarioIds: [],
    streak: 0,
    lastActiveDate: '',
  }
}

export function readLocalDaily(now = new Date()): LocalDaily {
  if (typeof window === 'undefined') return emptyDaily(now)
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyDaily(now)
    const parsed = JSON.parse(raw) as LocalDaily
    if (parsed.date !== todayKey(now)) {
      return {
        ...emptyDaily(now),
        streak: parsed.lastActiveDate === yesterdayKey(now) || parsed.lastActiveDate === todayKey(now) ? parsed.streak : 0,
        lastActiveDate: parsed.lastActiveDate ?? '',
      }
    }
    return parsed
  } catch {
    return emptyDaily(now)
  }
}

function write(next: LocalDaily) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(next))
}

function touch(current: LocalDaily, now = new Date()): LocalDaily {
  const today = todayKey(now)
  if (current.lastActiveDate === today) return { ...current, date: today }
  const streak = current.lastActiveDate === yesterdayKey(now) ? current.streak + 1 : 1
  return { ...current, date: today, streak, lastActiveDate: today }
}

export function recordSpokenSentence(now = new Date()) {
  const current = touch(readLocalDaily(now), now)
  const next = { ...current, sentences: current.sentences + 1 }
  write(next)
  return next
}

export function recordCompletedScenario(scenarioId: string, now = new Date()) {
  const current = touch(readLocalDaily(now), now)
  const completedScenarioIds = current.completedScenarioIds.includes(scenarioId)
    ? current.completedScenarioIds
    : [...current.completedScenarioIds, scenarioId]
  const next = { ...current, completedScenarioIds }
  write(next)
  return next
}

export function pickTodayScenario(
  scenarios: Array<{ id: string; name: string }>,
  completedIds: Set<string>,
  reviewScenarioIds: Set<string>,
) {
  return scenarios.find(scenario => reviewScenarioIds.has(scenario.id))
    ?? scenarios.find(scenario => !completedIds.has(scenario.id))
    ?? scenarios[0]
    ?? null
}
