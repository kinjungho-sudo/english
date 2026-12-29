import type { DialogueStep } from './scenarios/data'

const WORD_NUM: Record<string, string> = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17',
  eighteen: '18', nineteen: '19', twenty: '20', thirty: '30', forty: '40', fifty: '50', hundred: '100',
}

function digitsIn(text: string) {
  const found = new Set<string>()
  for (const match of text.matchAll(/\d[\d,]*(?:\.\d+)?/g)) found.add(match[0].replace(/,/g, ''))
  return found
}

function englishFigures(text: string) {
  const found = digitsIn(text)
  const words = text.toLowerCase().match(/[a-z]+(?:-[a-z]+)?/g) ?? []
  for (let i = 0; i < words.length; i++) {
    const word = words[i]
    if (word === 'twenty-five') found.add('25')
    else if (word in WORD_NUM) found.add(WORD_NUM[word])
  }
  if (/\b100\s*ml\b/i.test(text) || /100 milliliters/i.test(text)) found.add('100')
  return found
}

function repeatedWord(text: string) {
  const words = text.toLowerCase().match(/[a-z']+/g) ?? []
  for (let i = 1; i < words.length; i++) {
    if (words[i] === words[i - 1]) return words[i]
  }
  return ''
}

function missingPunctuation(text: string) {
  const trimmed = text.trim()
  if (!trimmed || trimmed.includes('___') || trimmed.includes('[')) return false
  return !/[.?!]$/.test(trimmed)
}

export function contentAccuracyIssues(steps: DialogueStep[]) {
  const issues: string[] = []
  for (const step of steps) {
    const label = `${step.scenario_id.slice(0, 8)} #${step.step_order}`
    const englishLines = [step.npc_line, ...step.npc_line_variants, step.natural_expression ?? '']
    for (const line of englishLines) {
      if (!line) continue
      if (missingPunctuation(line)) issues.push(`${label} missing punctuation: ${line}`)
      const repeat = repeatedWord(line)
      if (repeat && repeat !== 'you' && repeat !== 'is') issues.push(`${label} repeated word ${repeat}: ${line}`)
    }
    const hint = step.hint_template ?? ''
    for (const quote of [...hint.matchAll(/"([^"]+)"/g)].map(match => match[1])) {
      if (/[A-Za-z]/.test(quote) && missingPunctuation(quote)) issues.push(`${label} hint punctuation: ${quote}`)
    }
    const prices = [...[step.npc_line, ...step.npc_line_variants].join(' ').matchAll(/\$\d+(?:\.\d+)?/g)].map(match => match[0])
    if (new Set(prices).size > 1) issues.push(`${label} price mismatch: ${[...new Set(prices)].join(', ')}`)

    const needsFigure = /\$\d|\b\d{1,2}:\d{2}\b|\b\d{1,2}\s*(?:AM|PM)\b|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|forty|fifty|hundred)(?:-five)?\s+(?:dollars?|minutes?|milliliters)\b|\b100\s*ml\b/i.test(step.npc_line)
    if (needsFigure) {
      const npcFigures = englishFigures(step.npc_line)
      const hintFigures = digitsIn(hint)
      for (const figure of npcFigures) {
        if (!hintFigures.has(figure)) issues.push(`${label} Korean hint missing ${figure}: ${hint}`)
      }
    }
  }
  return issues
}
