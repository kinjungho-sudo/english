import { compareSpeech, speechTokens } from '@/lib/speak-feedback'

const NUMBER_WORDS = new Set([
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve',
])

function numberSignature(text: string) {
  return speechTokens(text)
    .filter(token => /^\d+$/.test(token) || NUMBER_WORDS.has(token))
    .sort()
    .join(' ')
}

export function acceptedReviewAlternatives(hintTemplate: string | null, target: string, limit = 2) {
  if (!hintTemplate || !target) return []
  const quotes = [...hintTemplate.matchAll(/"([^"]+)"/g)].map(match => match[1].trim()).filter(Boolean)
  const picked: string[] = []
  const targetNumbers = numberSignature(target)
  for (const line of quotes) {
    if (line.toLowerCase() === target.trim().toLowerCase()) continue
    if (numberSignature(line) !== targetNumbers) continue
    if (!compareSpeech(line, target).ok) continue
    if (picked.some(item => item.toLowerCase() === line.toLowerCase())) continue
    picked.push(line)
    if (picked.length >= limit) break
  }
  return picked
}
