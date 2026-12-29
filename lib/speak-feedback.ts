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
    .filter(token => !SENSITIVE_HEARD.has(token))
  const ok = saidTokens.join(' ') === targetTokens.join(' ')
    || (missing.length === 0 && extra.length === 0 && saidTokens.length > 0)

  if (ok) {
    return { ok: true, missing: [], extra: [], message: '잘 따라 말했어요.' }
  }

  const parts: string[] = []
  if (missing.length) parts.push(`빠진 단어: ${missing.join(', ')}`)
  if (extra.length) parts.push(`다른 단어: ${extra.join(', ')}`)
  const tip = pronunciationTip(said, target)
  if (tip) parts.push(tip)
  parts.push(`이렇게 말해 보세요: ${target}`)
  return { ok: false, missing, extra, message: parts.join(' · ') }
}

const HEARD_AS: Record<string, string[]> = {
  coffee: ['copy', 'kopi'],
  rice: ['lice'],
  very: ['berry', 'bery'],
  zip: ['jip'],
  zero: ['jero'],
}

const SENSITIVE_HEARD = new Set([
  'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'cunt', 'dick', 'cock', 'piss',
  'sex', 'porn', 'nude', 'penis', 'vagina', 'boob', 'rape',
  'jew', 'jewish', 'nazi', 'slut', 'whore', 'hell', 'damn',
])

function swapLetters(word: string, left: string, right: string) {
  return word.replaceAll(left, '#').replaceAll(right, left).replaceAll('#', right)
}

function confusionKind(target: string, heard: string) {
  if (target === heard) return null
  if ((HEARD_AS[target] ?? []).includes(heard)) {
    if (target === 'coffee') return 'f'
    if (target === 'rice') return 'rl'
    if (target === 'very') return 'bv'
    if (target === 'zip' || target === 'zero') return 'zj'
  }
  if (swapLetters(target, 'r', 'l') === heard) return 'rl'
  if (swapLetters(target, 'f', 'p') === heard) return 'f'
  if (swapLetters(target, 'b', 'v') === heard) return 'bv'
  if (target.includes('th') && (target.replaceAll('th', 's') === heard || target.replaceAll('th', 'd') === heard || target.replaceAll('th', 't') === heard)) return 'th'
  if (swapLetters(target, 'z', 'j') === heard) return 'zj'
  if (target.length > 2 && /[bcdfghjklmnpqrstvwxyz]$/.test(target) && target.slice(0, -1) === heard) return 'final'
  return null
}

const CONFUSION_TIP: Record<string, string> = {
  rl: 'r은 혀를 대지 말고, l은 혀끝을 윗니 뒤에 대 보세요.',
  f: 'f는 윗니를 아랫입술에 대고 바람을 내보내 보세요.',
  bv: 'v는 윗니를 아랫입술에 대고 소리를 내 보세요.',
  th: 'th는 혀끝을 이 사이에 살짝 두고 말해 보세요.',
  zj: 'z는 이를 다물고 울리게, j는 입을 조금 더 열어 보세요.',
  final: '마지막 자음을 짧게 닫아 보세요.',
}

function tipWords(text: string) {
  return text.toLowerCase().replace(/[^a-z'\s]/g, ' ').split(/\s+/).filter(Boolean)
}

export function pronunciationTip(said: string, target: string) {
  const heardWords = tipWords(said)
  const targetWords = tipWords(target)
  for (const word of targetWords) {
    for (const heard of heardWords) {
      const kind = confusionKind(word, heard)
      if (!kind) continue
      const particle = /[aeiouy]$/.test(word) ? '가' : '이'
      if (SENSITIVE_HEARD.has(heard)) {
        return `${word}${particle} 다른 소리처럼 들렸어요. ${CONFUSION_TIP[kind]}`
      }
      return `${word}${particle} ${heard}처럼 들렸어요. ${CONFUSION_TIP[kind]}`
    }
  }
  return ''
}

export function missingKeyWords(said: string, target: string) {
  return compareSpeech(said, target).missing
}

const PREPOSITIONS = ['to', 'for', 'of', 'on', 'in', 'at', 'with', 'from']

function wordsOf(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean)
}

export type MistakeType = 'article' | 'plural' | 'preposition' | 'polite'

export function classifyMistakeTypes(said: string, target: string): MistakeType[] {
  const saidWords = new Set(wordsOf(said))
  const targetWords = wordsOf(target)
  const types: MistakeType[] = []
  if (!targetWords.some(word => word.length > 2 && saidWords.has(word))) return types
  if (['a', 'an', 'the'].some(article => targetWords.includes(article) && !saidWords.has(article))) types.push('article')
  if (targetWords.some(word => word.endsWith('s') && word.length > 3 && saidWords.has(word.slice(0, -1)))) types.push('plural')
  if (PREPOSITIONS.some(prep => targetWords.includes(prep) && !saidWords.has(prep))) types.push('preposition')
  const wantsPlease = targetWords.includes('please') && !saidWords.has('please')
  const wantsCould = targetWords.includes('could') && !saidWords.has('could') && !saidWords.has('can')
  if (wantsPlease || wantsCould) types.push('polite')
  return types
}

function sharesContentWord(said: string, target: string) {
  const saidWords = new Set(wordsOf(said))
  return wordsOf(target).some(word => word.length > 2 && saidWords.has(word))
}

export function learnerMistakeHint(said: string, target: string) {
  const saidWords = new Set(wordsOf(said))
  const targetWords = wordsOf(target)
  const hints: string[] = []
  if (!sharesContentWord(said, target)) return ''

  const wantsPlease = targetWords.includes('please') && !saidWords.has('please')
  const wantsCould = targetWords.includes('could') && !saidWords.has('could') && !saidWords.has('can')
  if (wantsPlease || wantsCould) hints.push('please나 Could I를 넣어 더 공손하게 말해 보세요.')

  const plural = targetWords.find(word => word.endsWith('s') && word.length > 3 && saidWords.has(word.slice(0, -1)))
  if (plural) hints.push(`${plural}처럼 여러 개면 끝에 s를 붙여 보세요.`)

  const missingArticle = ['a', 'an', 'the'].find(article => targetWords.includes(article) && !saidWords.has(article))
  if (missingArticle) hints.push(`관사 ${missingArticle}가 빠졌어요.`)

  const missingPrep = PREPOSITIONS.find(prep => targetWords.includes(prep) && !saidWords.has(prep))
  if (missingPrep) hints.push(`전치사 ${missingPrep}가 빠졌어요.`)

  return hints.slice(0, 3).join(' ')
}

export function keyShadowPhrase(sentence: string) {
  const clean = sentence.replace(/[.!?]+$/, '').trim()
  if (!clean) return sentence
  const please = /\bplease\b/i.test(clean)
  const body = clean.replace(/,?\s*please$/i, '').trim()
  const words = body.split(/\s+/).filter(Boolean)
  const tail = words.slice(-3).join(' ')
  if (!tail) return clean
  return please ? `${tail}, please` : tail
}
