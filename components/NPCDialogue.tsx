'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { hasEnglishVoice, speakEnglish } from '@/lib/speech'
import { readTranslation } from '@/lib/translate-response'
import { fetchWithTimeout } from '@/lib/fetch-timeout'

type Props = {
  npcName: string
  line: string
  ttsText: string | null
  onTTSEnd?: () => void
  autoTranslate?: boolean
  muted?: boolean
  autoSpeak?: boolean   // false이면 타이프라이터 완료 후 자동 발화 안 함
  difficulty?: string
  showControls?: boolean
  reactionLabel?: string
  hideEnglish?: boolean
}

type TranslateState = 'idle' | 'loading' | 'done' | 'error'

const NPC_NAMEPLATE: Record<string, string> = {
  SARAH: 'dialogue-nameplate-SARAH',
  MIKE:  'dialogue-nameplate-MIKE',
  EMMA:  'dialogue-nameplate-EMMA',
  LUCY:  'dialogue-nameplate-LUCY',
  JAMES: 'dialogue-nameplate-JAMES',
  KATE:  'dialogue-nameplate-KATE',
  CHEN:  'dialogue-nameplate-CHEN',
}

const NPC_BORDER: Record<string, string> = {
  SARAH: 'dialogue-box-SARAH',
  MIKE:  'dialogue-box-MIKE',
  EMMA:  'dialogue-box-EMMA',
  LUCY:  'dialogue-box-LUCY',
  JAMES: 'dialogue-box-JAMES',
  KATE:  'dialogue-box-KATE',
  CHEN:  'dialogue-box-CHEN',
}

const SPEEDS = [0.7, 0.75, 1.0, 1.25, 1.5, 2.0]
const RATE_KEY = 'tq_tts_rate'

const MAX_AUDIO_CACHE = 60
// In-memory audio cache: cacheKey → object URL (insertion-order LRU via Map)
const audioCache = new Map<string, string>()

function cacheKey(text: string, npcName: string) {
  return `${npcName}::${text}`
}

function setCached(key: string, url: string) {
  if (audioCache.size >= MAX_AUDIO_CACHE) {
    // Map preserves insertion order — first key is oldest
    const oldest = audioCache.keys().next().value
    if (oldest) {
      URL.revokeObjectURL(audioCache.get(oldest)!)
      audioCache.delete(oldest)
    }
  }
  audioCache.set(key, url)
}

export default function NPCDialogue({ npcName, line, ttsText, onTTSEnd, autoTranslate = false, muted = false, autoSpeak = true, difficulty, showControls = true, reactionLabel, hideEnglish = false }: Props) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const [rate, setRate] = useState(1.0)
  const rateRef = useRef(1.0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [showKorean, setShowKorean] = useState(false)
  const [korean, setKorean] = useState('')
  const [translateState, setTranslateState] = useState<TranslateState>('idle')
  const [ttsLoading, setTtsLoading] = useState(false)
  const [speedOpen, setSpeedOpen] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [englishVoice, setEnglishVoice] = useState(false)
  const [heardEnglish, setHeardEnglish] = useState(false)
  const [subtitleOpen, setSubtitleOpen] = useState(false)
  const hideSubtitle = hideEnglish && englishVoice && !muted && !subtitleOpen
  const [activeWord, setActiveWord] = useState<number | null>(null)
  const highlightTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const highlightStopRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const nameplateClass = NPC_NAMEPLATE[npcName] ?? 'bg-amber-600'
  const borderClass    = NPC_BORDER[npcName] ?? ''
  const spokenText     = ttsText ?? line

  useEffect(() => {
    const saved = Number(sessionStorage.getItem(RATE_KEY))
    const next = saved === 0.5 ? 0.75 : saved
    if (SPEEDS.includes(next)) {
      setRate(next)
      rateRef.current = next
    }
  }, [])

  // Reset translation cache on line change
  useEffect(() => {
    setShowKorean(false)
    setKorean('')
    setTranslateState('idle')
  }, [line])

  async function fetchTranslation(silent = false) {
    if (korean) { setShowKorean(true); return }
    setTranslateState('loading')
    try {
      const res = await fetchWithTimeout('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: line }),
      }, 5000)
      const translation = await readTranslation(res)
      if (!res.ok || !translation) {
        setTranslateState('error')
        if (silent) return
        setKorean('번역을 불러오지 못했어요. 대화는 그대로 이어갈 수 있어요.')
        setShowKorean(true)
        return
      }
      setKorean(translation)
      setTranslateState('done')
      setShowKorean(true)
    } catch {
      setTranslateState('error')
      if (silent) return
      setKorean('번역을 불러오지 못했어요. 대화는 그대로 이어갈 수 있어요.')
      setShowKorean(true)
    }
  }

  async function handleToggleKorean() {
    if (showKorean) { setShowKorean(false); return }
    await fetchTranslation()
  }

  // 초급 모드: 타이프라이터 완료 시 자동 번역
  useEffect(() => {
    if (done && autoTranslate) fetchTranslation(true)
  }, [done, autoTranslate]) // eslint-disable-line react-hooks/exhaustive-deps

  // Pre-fetch TTS in background so audio is ready when typewriter finishes
  const prefetchDoneRef = useRef(false)
  useEffect(() => {
    prefetchDoneRef.current = false
    if (muted) return
    const key = cacheKey(spokenText, npcName)
    if (audioCache.has(key)) { prefetchDoneRef.current = true; return }
    setTtsLoading(true)
    fetchWithTimeout('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: spokenText, npcName }),
    }, 4000)
      .then(r => {
        if (r.status === 204 || !r.ok) throw new Error('TTS fallback')
        return r.blob()
      })
      .then(blob => {
        setCached(key, URL.createObjectURL(blob))
        prefetchDoneRef.current = true
      })
      .catch(() => { prefetchDoneRef.current = true })
      .finally(() => setTtsLoading(false))
  }, [spokenText, npcName, muted])

  const stopHighlight = useCallback(() => {
    if (highlightTimerRef.current) { clearInterval(highlightTimerRef.current); highlightTimerRef.current = null }
    if (highlightStopRef.current) { clearTimeout(highlightStopRef.current); highlightStopRef.current = null }
    setSpeaking(false)
    setActiveWord(null)
  }, [])

  const startHighlight = useCallback((speedMult: number) => {
    stopHighlight()
    const words = spokenText.split(/\s+/).filter(Boolean)
    setSpeaking(true)
    setActiveWord(0)
    const msPerWord = Math.max(160, Math.round(380 / Math.max(speedMult, 0.5)))
    highlightTimerRef.current = setInterval(() => {
      setActiveWord(prev => {
        const next = (prev ?? 0) + 1
        return next >= words.length ? prev : next
      })
    }, msPerWord)
    highlightStopRef.current = setTimeout(() => stopHighlight(), Math.max(900, words.length * msPerWord + 250))
  }, [spokenText, stopHighlight])

  // Typewriter effect
  useEffect(() => {
    setDisplayed('')
    setDone(false)
    stopHighlight()
    // Stop any playing audio when line changes
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    let i = 0
    const timer = setInterval(() => {
      setDisplayed(line.slice(0, i + 1))
      i++
      if (i >= line.length) { clearInterval(timer); setDone(true) }
    }, 26)
    return () => clearInterval(timer)
  }, [line, stopHighlight])

  // ── OpenAI TTS (server) with Web Speech fallback ──────────────────────────
  const speakOpenAI = useCallback(async (speedMult: number) => {
    const key = cacheKey(spokenText, npcName)

    let blobUrl = audioCache.get(key)

    if (!blobUrl) {
      // Cache miss after prefetch (prefetch may have failed) — fetch synchronously
      setTtsLoading(true)
      try {
        const res = await fetchWithTimeout('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: spokenText, npcName }),
        }, 4000)
        if (res.status === 204 || !res.ok) throw new Error('TTS fallback')
        const blob = await res.blob()
        blobUrl = URL.createObjectURL(blob)
        setCached(key, blobUrl)
      } catch {
        return false // signal fallback needed
      } finally {
        setTtsLoading(false)
      }
    }

    if (!blobUrl) return false

    if (audioRef.current) {
      audioRef.current.pause()
    }
    const audio = new Audio(blobUrl)
    audio.playbackRate = speedMult
    const words = spokenText.split(/\s+/).filter(Boolean)
    audio.ontimeupdate = () => {
      if (!audio.duration || !words.length) return
      const idx = Math.min(words.length - 1, Math.floor((audio.currentTime / audio.duration) * words.length))
      setActiveWord(idx)
    }
    audio.onended = () => {
      stopHighlight()
      setHeardEnglish(true)
      onTTSEnd?.()
    }
    audio.onerror = () => {
      stopHighlight()
      onTTSEnd?.()
    }
    audioRef.current = audio
    try {
      startHighlight(speedMult)
      await audio.play()
    } catch {
      stopHighlight()
      return false
    }
    return true
  }, [spokenText, npcName, onTTSEnd, startHighlight, stopHighlight])

  const speakWebSpeech = useCallback((speedMult: number) => {
    startHighlight(speedMult)
    void speakEnglish(spokenText, {
      rate: speedMult,
      npcName,
      onstart: () => setSpeaking(true),
      onboundary: event => {
        if (event.name && event.name !== 'word') return
        const before = spokenText.slice(0, event.charIndex)
        setActiveWord(before.trim() ? before.trim().split(/\s+/).length : 0)
      },
      onend: () => {
        stopHighlight()
        setHeardEnglish(true)
        onTTSEnd?.()
      },
      onerror: () => {
        // 영어 음성이 없어도 문장 강조는 startHighlight가 유지한다.
      },
    })
  }, [spokenText, npcName, onTTSEnd, startHighlight, stopHighlight])

  const speak = useCallback(async (speedMult?: number) => {
    if (muted) { onTTSEnd?.(); return }
    const mult = speedMult ?? rateRef.current
    try {
      const ok = await speakOpenAI(mult)
      if (!ok) speakWebSpeech(mult)
    } catch {
      speakWebSpeech(mult)
    }
  }, [muted, speakOpenAI, speakWebSpeech, onTTSEnd])

  // Auto-play: 타이프라이터 완료 후 autoSpeak가 true가 되는 순간 발화
  // done이 true인 상태에서 autoSpeak가 false→true로 바뀌는 경우도 커버
  const speakRef = useRef(speak)
  useEffect(() => { speakRef.current = speak }, [speak])

  useEffect(() => {
    if (done && autoSpeak) speakRef.current()
  }, [done, autoSpeak])

  useEffect(() => {
    let alive = true
    void hasEnglishVoice().then(ok => { if (alive) setEnglishVoice(ok) })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    setHeardEnglish(false)
    setSubtitleOpen(false)
  }, [line])

  // 음소거 상태가 켜지면 재생 중인 오디오 즉시 정지
  useEffect(() => {
    if (muted && audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
  }, [muted])

  function changeSpeed(s: number) {
    setRate(s)
    rateRef.current = s
    sessionStorage.setItem(RATE_KEY, String(s))
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.playbackRate = s
      startHighlight(s)
      return
    }
    if (speaking) {
      if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
      speakWebSpeech(s)
    }
  }

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause()
      stopHighlight()
    }
  }, [stopHighlight])

  const announcedLine = hideSubtitle
    ? `${npcName}: 먼저 들어 보세요`
    : done ? `${npcName}: ${spokenText}` : ''

  return (
    <div
      className={`dialogue-box ${borderClass} animate-fade-in-up ${speaking ? 'dialogue-speaking' : ''}`}
      role="region"
      aria-label={`${npcName} 대사`}
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">{announcedLine}</p>

      {/* 네임플레이트 */}
      <div className={`${nameplateClass} px-4 py-1.5 flex items-center gap-2`}>
        <span className="text-white text-[11px] font-black tracking-[0.18em] uppercase shrink-0">{npcName}</span>
        {reactionLabel && (
          <span className="ml-auto min-w-0 text-right text-[10px] font-bold tracking-normal normal-case text-white/80 leading-snug break-words">
            {reactionLabel}
          </span>
        )}
        {ttsLoading && (
          <span className="ml-auto flex gap-0.5" aria-hidden="true">
            {[0,1,2].map(i => (
              <span key={i} className="w-1 h-1 rounded-full bg-white/40 animate-bounce"
                style={{ animationDelay: `${i * 120}ms` }} />
            ))}
          </span>
        )}
      </div>

      {/* 대사 텍스트 */}
      <div className="px-4 pt-3 pb-1">
        <p
          className="text-white/92 text-[15px] leading-[1.7] min-h-[2.8rem]"
          lang={hideSubtitle ? 'ko' : 'en'}
          aria-hidden={!done && !hideSubtitle}
          onClick={() => {
            if (hideEnglish && englishVoice && !muted && heardEnglish) setSubtitleOpen(true)
          }}
        >
          {hideSubtitle
            ? '먼저 들어 보세요'
            : done && speaking
            ? spokenText.split(/(\s+)/).map((part, i, all) => {
                if (!part.trim()) return <span key={i}>{part}</span>
                const wordIndex = all.slice(0, i).filter(token => token.trim()).length
                return (
                  <span key={i} className={activeWord === wordIndex ? 'spoken-word-active' : undefined}>
                    {part}
                  </span>
                )
              })
            : displayed}
          {!done && !hideSubtitle && (
            <span className="animate-cursor inline-block w-[2px] h-4 bg-white/70 ml-0.5 align-middle" aria-hidden="true" />
          )}
        </p>

        {/* 한국어 번역 */}
        {showKorean && korean && (
          <p className="mt-2 text-[13px] text-white/38 leading-relaxed pl-3 border-l border-white/12" aria-live="polite">
            {korean}
          </p>
        )}
      </div>

      {/* 컨트롤 바: 다시 듣기 · 한국어 · 속도 */}
      {done && showControls && (
        <div className="px-3 pb-3 pt-1 space-y-1.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => speak()}
              className="hit-44 flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/14 text-white/85 hover:text-white hover:border-white/28 transition-colors text-[11px] font-semibold whitespace-nowrap shrink-0"
              title="다시 듣기"
              aria-label="다시 듣기"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
              </svg>
              <span>다시 듣기</span>
            </button>

            {difficulty !== 'hard' && (
              <button
                type="button"
                onClick={handleToggleKorean}
                disabled={translateState === 'loading'}
                aria-pressed={showKorean}
                aria-label={translateState === 'loading' ? '...' : showKorean ? '한국어 번역 숨기기' : '한국어 번역 보기'}
                className={`hit-44 text-[11px] px-2.5 py-1 rounded-lg border transition-colors disabled:opacity-40 whitespace-nowrap ${
                  showKorean
                    ? 'bg-white/10 border-white/18 text-white/80'
                    : 'border-white/14 text-white/70 hover:text-white hover:border-white/28'
                }`}
              >
                {translateState === 'loading' ? '...' : '한국어'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setSpeedOpen(open => !open)}
              className="hit-44 ml-auto text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/85 hover:text-white hover:border-white/28 transition-colors whitespace-nowrap"
              aria-expanded={speedOpen}
              aria-label={`속도 ${rate === 0.75 ? '0.75' : rate}x`}
            >
              속도 {rate === 0.75 ? '0.75' : rate}x
            </button>
          </div>

          {speedOpen && (
            <div className="flex items-center gap-1 flex-wrap">
              {SPEEDS.map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    changeSpeed(s)
                    setSpeedOpen(false)
                  }}
                  aria-pressed={rate === s}
                  aria-label={`${s}x`}
                  className={`text-[11px] px-2 py-0.5 rounded-md transition-colors ${
                    rate === s
                      ? 'bg-white/14 text-white/90 font-bold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
