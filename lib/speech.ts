export type VoiceChoice = {
  name: string
  lang: string
  default?: boolean
}

const NPC_VOICE: Record<string, { gender: 'female' | 'male'; pitch: number }> = {
  SARAH: { gender: 'female', pitch: 1.08 },
  MIKE: { gender: 'male', pitch: 0.92 },
  EMMA: { gender: 'female', pitch: 1.0 },
  LUCY: { gender: 'female', pitch: 1.12 },
  JAMES: { gender: 'male', pitch: 0.96 },
  KATE: { gender: 'female', pitch: 1.06 },
  CHEN: { gender: 'male', pitch: 1.0 },
}

const FEMALE_HINT = /female|woman|samantha|victoria|karen|moira|tessa|fiona|zira|susan|salli|joanna|ivy|kendra|kimberly|nicole|amy|emma|nova|shimmer/i
const MALE_HINT = /male|man|david|daniel|alex|fred|tom|george|james|john|mark|matthew|justin|joey|russell|onyx|echo|guy/i

const DIGITS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']

export function spokenEnglish(text: string) {
  let out = text
  out = out.replace(/\b\d{2,4}(?:-\d{2,4}){1,3}\b/g, value => (
    value.split('-').map(part => part.split('').map(digit => DIGITS[Number(digit)]).join(' ')).join(', ')
  ))
  out = out.replace(/\$(\d+)(?:\.(\d{2}))?/g, (_match, dollars: string, cents?: string) => {
    const dollarCount = Number(dollars)
    const dollarWord = dollarCount === 1 ? 'dollar' : 'dollars'
    if (!cents || cents === '00') return `${dollarCount} ${dollarWord}`
    const centCount = Number(cents)
    const centWord = centCount === 1 ? 'cent' : 'cents'
    return `${dollarCount} ${dollarWord} and ${centCount} ${centWord}`
  })
  out = out.replace(/\b(\d{1,2}):(\d{2})\b/g, (_match, hour: string, minute: string) => (
    minute === '00' ? `${Number(hour)} o'clock` : `${Number(hour)} ${minute}`
  ))
  out = out.replace(/\b\d{1,3}(?:,\d{3})+\b/g, value => value.replace(/,/g, ''))
  out = out.replace(/\b(room(?: number)?(?: is)?)\s+(\d{3,4})\b/gi, (_match, label: string, room: string) => (
    `${label} ${room.split('').map(digit => DIGITS[Number(digit)]).join(' ')}`
  ))
  return out
}

export function isEnglishVoice(voice: VoiceChoice) {
  return /^en([-_]|$)/i.test(voice.lang.trim())
}

function voiceGender(voice: VoiceChoice): 'female' | 'male' | 'unknown' {
  if (FEMALE_HINT.test(voice.name)) return 'female'
  if (MALE_HINT.test(voice.name)) return 'male'
  return 'unknown'
}

export async function hasEnglishVoice() {
  const voices = await loadVoices()
  return Boolean(pickEnglishVoice(voices))
}

export function pickEnglishVoice(voices: VoiceChoice[], npcName?: string) {
  const english = voices.filter(isEnglishVoice)
  if (!english.length) return null
  const american = english.filter(voice => /^en-US$/i.test(voice.lang.trim()))
  const pool = american.length ? american : english
  const wanted = NPC_VOICE[npcName?.toUpperCase() ?? '']?.gender
  const gendered = wanted ? pool.filter(voice => voiceGender(voice) === wanted) : []
  const ranked = (gendered.length ? gendered : pool).slice().sort((a, b) => {
    const local = Number(/en-US/i.test(b.lang)) - Number(/en-US/i.test(a.lang))
    if (local) return local
    return Number(Boolean(b.default)) - Number(Boolean(a.default))
  })
  return ranked[0] ?? null
}

export function speechPitch(npcName?: string) {
  return NPC_VOICE[npcName?.toUpperCase() ?? '']?.pitch ?? 1
}

export function beginnerRate(rate: number) {
  if (!Number.isFinite(rate)) return 1
  return Math.min(1.5, Math.max(0.7, rate))
}

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve([])
  const current = window.speechSynthesis.getVoices()
  if (current.length) return Promise.resolve(current)
  return new Promise(resolve => {
    const finish = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', finish)
      resolve(window.speechSynthesis.getVoices())
    }
    window.speechSynthesis.addEventListener('voiceschanged', finish)
    window.setTimeout(finish, 700)
  })
}

export async function speakEnglish(text: string, options?: {
  rate?: number
  npcName?: string
  onstart?: () => void
  onboundary?: (event: SpeechSynthesisEvent) => void
  onend?: () => void
  onerror?: () => void
}) {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onend?.()
    return false
  }
  const voices = await loadVoices()
  const voice = pickEnglishVoice(voices, options?.npcName)
  if (!voice) {
    options?.onend?.()
    return false
  }
  const match = voices.find(item => item.name === voice.name && item.lang === voice.lang) ?? null
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(spokenEnglish(text))
  utter.lang = 'en-US'
  utter.rate = beginnerRate(options?.rate ?? 1)
  utter.pitch = speechPitch(options?.npcName)
  if (match) utter.voice = match
  utter.onstart = () => options?.onstart?.()
  utter.onboundary = event => options?.onboundary?.(event)
  utter.onend = () => options?.onend?.()
  utter.onerror = () => options?.onerror?.()
  window.speechSynthesis.speak(utter)
  return true
}
