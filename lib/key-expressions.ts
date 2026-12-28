type StepLike = {
  natural_expression: string | null
  hint_template: string | null
}

function isThinAck(line: string) {
  const words = line.trim().split(/\s+/)
  return words.length < 4 && /^(okay|ok|thank you|thanks|yes|no)\b/i.test(line.trim())
}

export function pickKeyExpressions(steps: StepLike[], limit = 3) {
  const scored = steps
    .map((step, index) => {
      const line = (step.natural_expression ?? '').trim()
      if (!line || isThinAck(line)) return null
      const polite = /\b(please|could|excuse me|i would|i'd)\b/i.test(line) ? 2 : 0
      return { line, score: polite + (index < 6 ? 1 : 0), index }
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
