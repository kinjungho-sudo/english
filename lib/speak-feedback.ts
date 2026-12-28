const FILLER = new Set([
  'a', 'an', 'the', 'please',
])

export type SpeechCompare = {
  ok: boolean
  missing: string[]
  extra: string[]
  message: string
}

export function speechTokens(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
}

export function contentSpeechTokens(text: string) {
  return speechTokens(text).filter(token => !FILLER.has(token.replace(/'/g, '')) && token.length > 1)
}

export function compareSpeech(said: string, target: string): SpeechCompare {
  const saidTokens = speechTokens(said)
  const targetTokens = speechTokens(target)
  const saidSet = new Set(saidTokens)
  const targetSet = new Set(targetTokens)
  const missing = contentSpeechTokens(target).filter(token => !saidSet.has(token))
  const extra = contentSpeechTokens(said).filter(token => !targetSet.has(token))
  const ok = saidTokens.join(' ') === targetTokens.join(' ') || (missing.length === 0 && extra.length === 0 && saidTokens.length > 0)

  if (ok) {
    return { ok: true, missing: [], extra: [], message: '잘 따라 말했어요.' }
  }

  const parts: string[] = []
  if (missing.length) parts.push(`빠진 단어: ${missing.join(', ')}`)
  if (extra.length) parts.push(`다른 단어: ${extra.join(', ')}`)
  parts.push(`이렇게 말해 보세요: ${target}`)
  return { ok: false, missing, extra, message: parts.join(' · ') }
}

export function missingKeyWords(said: string, target: string) {
  return compareSpeech(said, target).missing
}
