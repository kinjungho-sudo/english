import { compareSpeech } from '@/lib/speak-feedback'

export function acceptedReviewAlternatives(hintTemplate: string | null, target: string, limit = 2) {
  if (!hintTemplate || !target) return []
  const quotes = [...hintTemplate.matchAll(/"([^"]+)"/g)].map(match => match[1].trim()).filter(Boolean)
  const picked: string[] = []
  for (const line of quotes) {
    if (line.toLowerCase() === target.trim().toLowerCase()) continue
    if (!compareSpeech(line, target).ok) continue
    if (picked.some(item => item.toLowerCase() === line.toLowerCase())) continue
    picked.push(line)
    if (picked.length >= limit) break
  }
  return picked
}
