import { SCENARIO_KEY_EXPRESSIONS } from '@/lib/scenario-goals'

type StepLike = {
  scenario_id?: string
  natural_expression: string | null
  hint_template: string | null
}

function isThinAck(line: string) {
  const words = line.trim().split(/\s+/)
  return words.length < 4 && /^(okay|ok|thank you|thanks|yes|no)\b/i.test(line.trim())
}

export function pickKeyExpressions(steps: StepLike[], limit = 3) {
  const scenarioId = steps.find(step => step.scenario_id)?.scenario_id
  const stored = scenarioId ? SCENARIO_KEY_EXPRESSIONS[scenarioId] : undefined
  if (stored?.length) return stored.slice(0, limit)

  const scored = steps
    .map((step, index) => {
      const line = (step.natural_expression ?? '').trim()
      if (!line || isThinAck(line)) return null
      const polite = /\b(please|could|excuse me|i would|i'd)\b/i.test(line) ? 1 : 0
      // 결제·봉투처럼 뒤쪽의 짧은 부탁보다, 그 상황에서 먼저 말해야 하는 문장을 고른다.
      return { line, score: polite + (index < 6 ? 4 : 0), index }
    })
    .filter((item): item is { line: string; score: number; index: number } => Boolean(item))
    .sort((a, b) => b.score - a.score || a.index - b.index)

  const picked: string[] = []
  for (const item of scored) {
    if (picked.some(line => line.toLowerCase() === item.line.toLowerCase())) continue
    picked.push(item.line)
    if (picked.length >= limit) break
  }
  return picked
}
