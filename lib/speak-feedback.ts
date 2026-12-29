import { canonicalForMatch } from '@/lib/learner-text'

const FILLER = new Set([
  'a', 'an', 'the', 'please',
])

const KEY_PHRASES = ["I'd like to", 'I would like to', 'Could I', 'Excuse me', 'please']

export type SpeechCompare = {
  ok: boolean
  missing: string[]
  extra: string[]
  message: string
}

const HOMOPHONES: Array<{ target: string; heard: string[] }> = [
  { target: '2', heard: ['to', 'too'] },
  { target: '4', heard: ['for'] },
  { target: '8', heard: ['ate'] },
  { target: '1', heard: ['won'] },
]

const OPTIONAL_OPENERS = new Set(['yes', 'yeah', 'yep', 'okay', 'ok', 'sure'])

export function speechTokens(text: string) {
  return canonicalForMatch(text).split(' ').filter(Boolean)
}

export function speechTokensAgainst(said: string, target: string) {
  const targetTokens = new Set(speechTokens(target))
  return speechTokens(said).map(token => {
    const swap = HOMOPHONES.find(item => targetTokens.has(item.target) && item.heard.includes(token))
    return swap ? swap.target : token
  })
}

export type WordMark = {
  word: string
  status: 'match' | 'missing' | 'extra'
}

function digitCount(text: string) {
  return (text.match(/\d/g) ?? []).length
}

function samePhoneSlot(said: string, target: string) {
  return digitCount(said) >= 7 && digitCount(target) >= 7
}

function isNumberWord(word: string) {
  return /^\d+$/.test(word)
}

export function markWords(said: string, target: string): WordMark[] {
  const saidTokens = speechTokensAgainst(said, target)
  const saidSet = new Set(saidTokens)
  const phoneSlot = samePhoneSlot(said, target)
  const targetWords = target.replace(/[^A-Za-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean)
  const marks: WordMark[] = targetWords.map(word => {
    const parts = speechTokens(word)
    const matched = parts.length > 0 && parts.every(part => saidSet.has(part) || (phoneSlot && isNumberWord(part)))
    return { word, status: matched ? 'match' : 'missing' }
  })
  const targetSet = new Set(speechTokens(target))
  const auxiliaries = new Set(['am', 'is', 'are', 'was', 'were', 'be'])
  for (const word of said.replace(/[^A-Za-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean)) {
    const parts = speechTokensAgainst(word, target).map(part => (
      part === 'checking' ? 'check' : part === 'checkout' ? 'check' : part
    ))
    if (phoneSlot && parts.length > 0 && parts.every(part => isNumberWord(part))) continue
    if (parts.some(part => !targetSet.has(part) && !FILLER.has(part) && !auxiliaries.has(part))) {
      marks.push({ word, status: 'extra' })
    }
  }
  return marks
}

export function keyPhrasesIn(text: string) {
  const lower = text.toLowerCase()
  return KEY_PHRASES.filter(phrase => lower.includes(phrase.toLowerCase()))
}

export function contentSpeechTokens(text: string) {
  return speechTokens(text).filter(token => !FILLER.has(token.replace(/'/g, '')) && token.length > 1)
}

export function compareSpeech(said: string, target: string): SpeechCompare {
  const saidTokens = speechTokensAgainst(said, target)
  const targetTokens = speechTokens(target)
  if (!saidTokens.length) {
    return {
      ok: false,
      missing: contentSpeechTokens(target),
      extra: [],
      message: '말이 들리지 않았어요. 다시 말하거나 글자로 입력해 주세요.',
    }
  }
  const saidSet = new Set(saidTokens)
  const targetSet = new Set(targetTokens)
  const phoneSlot = samePhoneSlot(said, target)
  const content = contentSpeechTokens(target)
  const required = content.filter(token => !OPTIONAL_OPENERS.has(token))
  const missingRequired = required.filter(token => !saidSet.has(token) && !(phoneSlot && isNumberWord(token)))
  const missingOptional = content.filter(token => OPTIONAL_OPENERS.has(token) && !saidSet.has(token))
  const missing = required.length > 0 && missingRequired.length === 0 ? [] : [...missingRequired, ...missingOptional]
  const optionalExtra = new Set(['thank', 'thanks', 'you', 'okay', 'ok', 'sure'])
  const extra = speechTokensAgainst(said, target)
    .filter(token => !FILLER.has(token.replace(/'/g, '')) && token.length > 1)
    .filter(token => !targetSet.has(token) && !optionalExtra.has(token) && !(phoneSlot && isNumberWord(token)))
  const ok = saidTokens.join(' ') === targetTokens.join(' ')
    || (missing.length === 0 && extra.length === 0 && saidTokens.length > 0)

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
