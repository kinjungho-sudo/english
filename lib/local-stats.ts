export type LocalStats = {
  firstAttempts: number
  firstCorrect: number
  hints: number
}

const KEY = 'tq_local_stats'

export function emptyStats(): LocalStats {
  return { firstAttempts: 0, firstCorrect: 0, hints: 0 }
}

export function readLocalStats(): LocalStats {
  if (typeof window === 'undefined') return emptyStats()
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyStats()
    const parsed = JSON.parse(raw) as LocalStats
    return {
      firstAttempts: Number(parsed.firstAttempts) || 0,
      firstCorrect: Number(parsed.firstCorrect) || 0,
      hints: Number(parsed.hints) || 0,
    }
  } catch {
    return emptyStats()
  }
}

function write(next: LocalStats) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(next))
}

export function recordFirstAttempt(correct: boolean) {
  const current = readLocalStats()
  const next = {
    ...current,
    firstAttempts: current.firstAttempts + 1,
    firstCorrect: current.firstCorrect + (correct ? 1 : 0),
  }
  write(next)
  return next
}

export function recordHintUse() {
  const current = readLocalStats()
  const next = { ...current, hints: current.hints + 1 }
  write(next)
  return next
}

export function firstAttemptRate(stats = readLocalStats()) {
  if (!stats.firstAttempts) return 0
  return Math.round((stats.firstCorrect / stats.firstAttempts) * 100)
}
