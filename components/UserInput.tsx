'use client'

import { useState, useRef, useEffect } from 'react'

type Props = {
  hintTemplate: string | null
  onSubmit: (value: string) => void
  loading: boolean
  disabled: boolean
  characterName?: string
  avatarEmoji?: string
  easyKeywords?: string[]
  modelSentence?: string | null
  difficulty?: string
  onHintOpen?: () => void
}

// Web Speech API 타입 선언
interface ISpeechResult {
  transcript: string
  isFinal: boolean
}
interface ISpeechResultList {
  length: number
  [index: number]: { 0: ISpeechResult; isFinal: boolean }
}
interface ISpeechErrorEvent {
  error: string
}
interface ISpeechEvent {
  results: ISpeechResultList
  resultIndex: number
}
interface ISpeechRecognition extends EventTarget {
  lang: string
  continuous: boolean
  interimResults: boolean
  start(): void
  stop(): void
  abort(): void
  onstart: (() => void) | null
  onend: (() => void) | null
  onerror: ((e: ISpeechErrorEvent) => void) | null
  onresult: ((e: ISpeechEvent) => void) | null
}
declare global {
  interface Window {
    SpeechRecognition: new () => ISpeechRecognition
    webkitSpeechRecognition: new () => ISpeechRecognition
  }
}

type SttStatus = 'idle' | 'listening' | 'error-permission' | 'unsupported'

const IS_MOBILE_UA = /Mobi|Android|iPhone|iPad/i

// 60초 무음 자동 종료
const SILENCE_TIMEOUT_MS = 60_000

export default function UserInput({ hintTemplate, onSubmit, loading, disabled, characterName, avatarEmoji: _avatarEmoji, easyKeywords, modelSentence, difficulty, onHintOpen }: Props) {
  void _avatarEmoji
  void easyKeywords
  const [value, setValue] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [focused, setFocused] = useState(false)
  const [sttStatus, setSttStatus] = useState<SttStatus>('idle')
  const [isMobile, setIsMobile] = useState(false)
  // 남은 무음 시간 (초)
  const [silenceLeft, setSilenceLeft] = useState(0)
  const [emptySpeech, setEmptySpeech] = useState(false)
  const [sttNote, setSttNote] = useState<string | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<ISpeechRecognition | null>(null)
  // 재시작 여부를 ref로 관리 — onend 클로저에서 stale state 참조 방지
  const isListeningRef = useRef(false)
  // 확정된 텍스트 (isFinal 결과만 누적)
  const confirmedRef = useRef('')
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const silenceTickRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const suppressEmptyRef = useRef(false)
  // 입력창에 보이는 초안. 중간 인식 결과도 여기에 남겨 멈춘 뒤 고칠 수 있게 한다.
  const draftRef = useRef('')
  const heardRef = useRef(false)
  const noSpeechRef = useRef(false)
  const permissionDeniedRef = useRef(false)
  const sessionStartedAtRef = useRef(0)
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const slowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [silenceHint, setSilenceHint] = useState(false)
  const [slowListen, setSlowListen] = useState(false)
  const rapidEndRef = useRef(0)
  const sessionHeardRef = useRef(false)

  const listening = sttStatus === 'listening'

  useEffect(() => {
    // 음성 인식 지원 여부와 모바일 여부는 서버 HTML과 달라질 수 있어 마운트 뒤에만 반영한다.
    const supported = !!(window.SpeechRecognition || window.webkitSpeechRecognition)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!supported) setSttStatus('unsupported')
    setIsMobile(IS_MOBILE_UA.test(navigator.userAgent))
  }, [])


  function clearSilenceTimers() {
    if (silenceTimerRef.current) { clearTimeout(silenceTimerRef.current); silenceTimerRef.current = null }
    if (silenceTickRef.current) { clearInterval(silenceTickRef.current); silenceTickRef.current = null }
    if (restartTimerRef.current) { clearTimeout(restartTimerRef.current); restartTimerRef.current = null }
    if (slowTimerRef.current) { clearTimeout(slowTimerRef.current); slowTimerRef.current = null }
    setSilenceLeft(0)
    setSlowListen(false)
  }

  function commitDraft() {
    const kept = (confirmedRef.current || draftRef.current).trim()
    confirmedRef.current = kept
    draftRef.current = kept
    setValue(kept)
    return kept
  }

  function armSlowHint() {
    if (slowTimerRef.current) clearTimeout(slowTimerRef.current)
    slowTimerRef.current = setTimeout(() => {
      slowTimerRef.current = null
      if (isListeningRef.current && !heardRef.current) setSlowListen(true)
    }, 4000)
  }

  // 언마운트 시 정리
  useEffect(() => {
    return () => {
      if (silenceTimerRef.current) { clearTimeout(silenceTimerRef.current); silenceTimerRef.current = null }
      if (silenceTickRef.current) { clearInterval(silenceTickRef.current); silenceTickRef.current = null }
      if (restartTimerRef.current) { clearTimeout(restartTimerRef.current); restartTimerRef.current = null }
      if (slowTimerRef.current) { clearTimeout(slowTimerRef.current); slowTimerRef.current = null }
      if (recognitionRef.current) {
        try { recognitionRef.current.abort() } catch { /* ignore */ }
      }
    }
  }, [])

  function resetSilenceTimer() {
    clearSilenceTimers()
    setSilenceLeft(Math.floor(SILENCE_TIMEOUT_MS / 1000))
    // 1초마다 카운트다운
    silenceTickRef.current = setInterval(() => {
      setSilenceLeft(prev => Math.max(0, prev - 1))
    }, 1000)
    // 60초 후 자동 종료
    silenceTimerRef.current = setTimeout(() => {
      stopListening()
    }, SILENCE_TIMEOUT_MS)
  }

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    if (!value.trim() || loading || disabled) return
    onSubmit(value.trim())
    setValue('')
    confirmedRef.current = ''
    draftRef.current = ''
    setShowHint(false)
    setEmptySpeech(false)
    suppressEmptyRef.current = true
    stopListening(true)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  function createRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return null

    const recognition = new SR()
    recognition.lang = 'en-US'
    recognition.continuous = false
    recognition.interimResults = true

    // 세션 시작 시점의 확정 텍스트 스냅샷 — replay 감지에 사용
    const snapshotAtStart = confirmedRef.current
    let firstFinalHandled = false

    recognition.onstart = () => {
      sessionStartedAtRef.current = Date.now()
      sessionHeardRef.current = false
      resetSilenceTimer()
      armSlowHint()
    }

    recognition.onresult = (event: ISpeechEvent) => {
      heardRef.current = true
      sessionHeardRef.current = true
      noSpeechRef.current = false
      setSilenceHint(false)
      setSlowListen(false)
      if (slowTimerRef.current) { clearTimeout(slowTimerRef.current); slowTimerRef.current = null }
      resetSilenceTimer()

      let finalText = ''
      let interimText = ''
      for (let i = 0; i < event.results.length; i++) {
        const t = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalText += (finalText && !finalText.endsWith(' ') ? ' ' : '') + t.trim()
        } else {
          interimText += t
        }
      }

      // 브라우저 replay 제거: 새 세션의 첫 final이 직전 세션 텍스트와 같으면 중복
      if (finalText && !firstFinalHandled) {
        firstFinalHandled = true
        if (finalText.trim().toLowerCase() === snapshotAtStart.trim().toLowerCase()) {
          finalText = ''
        }
      } else if (finalText) {
        firstFinalHandled = true
      }

      const base = confirmedRef.current
      const combined = base
        ? finalText ? base + ' ' + finalText : base
        : finalText

      if (finalText) confirmedRef.current = combined

      const shown = interimText
        ? combined + (combined ? ' ' : '') + interimText
        : combined || base
      draftRef.current = shown
      setValue(shown)
    }

    recognition.onend = () => {
      if (permissionDeniedRef.current) {
        permissionDeniedRef.current = false
        isListeningRef.current = false
        recognitionRef.current = null
        clearSilenceTimers()
        setSilenceHint(false)
        setSttStatus('error-permission')
        return
      }

      // 무음이 바로 돌아오면 재시작이 멈추지 않으므로, 안내를 보여 주고 끝낸다.
      if (isListeningRef.current && noSpeechRef.current) {
        const elapsed = Date.now() - sessionStartedAtRef.current
        noSpeechRef.current = false
        if (elapsed < 800) {
          isListeningRef.current = false
          recognitionRef.current = null
          const kept = commitDraft()
          setSttStatus('idle')
          setSilenceHint(false)
          clearSilenceTimers()
          if (!suppressEmptyRef.current && !kept) setEmptySpeech(true)
          suppressEmptyRef.current = false
          inputRef.current?.focus()
          return
        }
        setSilenceHint(true)
        const kept = commitDraft()
        if (kept) confirmedRef.current = kept
        restartTimerRef.current = setTimeout(() => {
          restartTimerRef.current = null
          if (!isListeningRef.current) return
          const next = createRecognition()
          if (!next) {
            isListeningRef.current = false
            recognitionRef.current = null
            setSttStatus('idle')
            clearSilenceTimers()
            return
          }
          recognitionRef.current = next
          try { next.start() } catch {
            isListeningRef.current = false
            recognitionRef.current = null
            setSttStatus('idle')
            clearSilenceTimers()
            setSttNote('마이크를 다시 켜지 못했어요. 마이크 버튼을 한 번 더 누르거나, 아래 입력창에 영어로 적어 주세요.')
          }
        }, 280)
        return
      }

      // 시작 직후 바로 끝나면 재시작이 반복되므로, 들은 문장은 남기고 멈춘다.
      if (isListeningRef.current && !sessionHeardRef.current && Date.now() - sessionStartedAtRef.current < 500) {
        rapidEndRef.current += 1
        if (rapidEndRef.current >= 2) {
          isListeningRef.current = false
          recognitionRef.current = null
          const kept = commitDraft()
          setSttStatus('idle')
          setSilenceHint(false)
          clearSilenceTimers()
          if (!suppressEmptyRef.current && !kept) setEmptySpeech(true)
          suppressEmptyRef.current = false
          inputRef.current?.focus()
          return
        }
      } else {
        rapidEndRef.current = 0
      }

      // isListeningRef가 true면 사용자가 아직 듣는 중 → 새 인스턴스로 재시작
      if (isListeningRef.current) {
        commitDraft()
        const next = createRecognition()
        if (next) {
          recognitionRef.current = next
          try { next.start(); return } catch { /* fall through to cleanup */ }
        }
      }
      // 정상 종료 또는 재시작 실패
      isListeningRef.current = false
      recognitionRef.current = null
      const kept = commitDraft()
      setSttStatus(prev => prev === 'error-permission' ? prev : 'idle')
      setSilenceHint(false)
      clearSilenceTimers()
      if (!suppressEmptyRef.current && !kept) setEmptySpeech(true)
      suppressEmptyRef.current = false
      inputRef.current?.focus()
    }

    recognition.onerror = (e: ISpeechErrorEvent) => {
      if (e.error === 'not-allowed' || e.error === 'permission-denied' || e.error === 'service-not-allowed') {
        permissionDeniedRef.current = true
        isListeningRef.current = false
        recognitionRef.current = null
        setSttStatus('error-permission')
        setSttNote(null)
        setEmptySpeech(false)
        setSilenceHint(false)
        clearSilenceTimers()
        return
      }
      if (e.error === 'aborted') return
      if (e.error === 'no-speech') {
        noSpeechRef.current = true
        setSttNote(null)
        return
      }
      isListeningRef.current = false
      recognitionRef.current = null
      clearSilenceTimers()
      setSilenceHint(false)
      setSttStatus('idle')
      commitDraft()
      if (e.error === 'audio-capture') {
        setSttNote('마이크를 찾지 못했어요. 마이크 연결을 확인한 뒤 버튼을 다시 누르거나, 아래 입력창에 영어로 적어 주세요.')
      } else if (e.error === 'network') {
        setSttNote('인터넷이 느리거나 끊겨 음성을 인식하지 못했어요. 연결을 확인한 뒤 마이크 버튼을 다시 눌러 말하거나, 아래 입력창에 영어로 적어 주세요.')
      } else if (e.error === 'language-not-supported') {
        setSttNote('이 브라우저는 영어 음성 인식을 지원하지 않아요. 아래 입력창에 영어로 적어 주세요.')
      } else {
        setSttNote('음성을 알아듣지 못했어요. 마이크 버튼을 다시 눌러 말하거나, 아래 입력창에 영어로 적어 주세요.')
      }
    }

    return recognition
  }

  function startListening() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { setSttStatus('unsupported'); return }

    // 이미 실행 중이면 무시
    if (isListeningRef.current) return

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSttStatus('idle')
      setSttNote('인터넷에 연결되어 있지 않아요. 연결한 뒤 마이크 버튼을 다시 눌러 말하거나, 아래 입력창에 영어로 적어 주세요.')
      return
    }

    // 시작 시점의 입력 보존, 직전 interim 제거
    confirmedRef.current = value.trim()
    draftRef.current = confirmedRef.current
    heardRef.current = false
    noSpeechRef.current = false
    permissionDeniedRef.current = false
    rapidEndRef.current = 0
    setSilenceHint(false)
    setSlowListen(false)

    const recognition = createRecognition()
    if (!recognition) { setSttStatus('unsupported'); return }

    isListeningRef.current = true
    recognitionRef.current = recognition
    setEmptySpeech(false)
    setSttNote(null)
    setSttStatus('listening')

    try {
      recognition.start()
    } catch {
      isListeningRef.current = false
      recognitionRef.current = null
      setSttStatus('idle')
      setSttNote('마이크를 켜지 못했어요. 마이크 버튼을 다시 누르거나, 아래 입력창에 영어로 적어 주세요.')
    }
  }

  function stopListening(quiet = false) {
    isListeningRef.current = false  // onend에서 재시작하지 않도록 먼저 끔
    clearSilenceTimers()
    setSilenceHint(false)
    if (recognitionRef.current) {
      const r = recognitionRef.current
      recognitionRef.current = null
      try { r.stop() } catch { /* ignore */ }
    }
    const kept = commitDraft()
    setSttStatus('idle')
    if (!quiet && !kept) setEmptySpeech(true)
    inputRef.current?.focus()
  }

  function toggleMic() {
    if (listening) stopListening()
    else startListening()
  }

  // 무음 타이머 경고색 (10초 이하)
  const silenceWarning = listening && silenceLeft <= 10 && silenceLeft > 0

  return (
    <div
      className="dialogue-box dialogue-box-player transition-all duration-200"
      role="region"
      aria-label="영어 답변"
      style={focused || listening
        ? { borderColor: listening ? 'rgba(239,68,68,0.35)' : 'rgba(251,191,36,0.28)',
            boxShadow: listening ? '0 0 0 1px rgba(239,68,68,0.1), 0 8px 32px rgba(0,0,0,0.4)' : '0 0 0 1px rgba(251,191,36,0.08), 0 8px 32px rgba(0,0,0,0.4)' }
        : undefined}
    >
      {/* 플레이어 네임플레이트 */}
      <div className="px-4 py-1.5 bg-white/5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-black leading-none text-white/70">{(characterName || 'T').trim().slice(0, 1).toUpperCase()}</span>
          <span className="text-[11px] font-black tracking-[0.18em] uppercase text-white/50">
            {characterName || 'YOU'}
          </span>
        </div>

        {hintTemplate && !showHint && difficulty !== 'hard' && (
          <button
            type="button"
            onClick={() => {
              setShowHint(true)
              onHintOpen?.()
            }}
            aria-label={difficulty !== 'easy' ? '힌트 −5점' : '힌트'}
            className="hit-44 relative z-10 flex items-center gap-1 text-[12px] text-amber-200 hover:text-amber-100 transition-colors"
          >
            <span>💡</span>
            <span>힌트</span>
            {difficulty !== 'easy' && <span className="text-white/75 ml-0.5">−5점</span>}
          </button>
        )}
      </div>

      {/* 쉬운 모드: 따라 말할 문장 */}
      {difficulty === 'easy' && modelSentence && (
        <div className="px-4 py-2 bg-emerald-950/20 border-b border-emerald-800/15">
          <p className="text-emerald-100/80 text-[11px] tracking-wide mb-1">따라 말할 문장</p>
          <p className="text-emerald-50 text-[13px] leading-relaxed break-words" lang="en">{modelSentence}</p>
          <button
            type="button"
            onClick={() => {
              setValue(modelSentence)
              confirmedRef.current = modelSentence
              draftRef.current = modelSentence
              inputRef.current?.focus()
            }}
            className="mt-1.5 text-[11px] font-bold text-emerald-200/80 hover:text-emerald-100"
          >
            문장 넣기
          </button>
        </div>
      )}

      {/* 힌트 */}
      {showHint && hintTemplate && (
        <div className="px-4 py-2 bg-amber-950/20 border-b border-amber-800/15" role="status" aria-live="polite">
          <p className="text-amber-100 text-[13px] leading-relaxed break-words">💡 {hintTemplate}</p>
        </div>
      )}

      {/* 듣는 중 — 타이머 포함 */}
      {listening && (
        <div
          className={`px-4 py-2 border-b flex items-center justify-between gap-2 transition-colors ${
            silenceWarning ? 'bg-orange-950/25 border-orange-800/20' : 'bg-red-950/20 border-red-800/15'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${silenceWarning ? 'bg-orange-400' : 'bg-red-400'}`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${silenceWarning ? 'bg-orange-500' : 'bg-red-500'}`} />
            </span>
            <span className={`text-[12px] ${silenceWarning ? 'text-orange-300/80' : 'text-red-300/70'}`}>
              {silenceHint
                ? '아직 말이 들리지 않아요. 영어로 말하거나, 버튼을 눌러 끄고 적어 주세요.'
                : slowListen
                  ? '인식이 늦어지고 있어요. 기다리거나, 버튼을 눌러 끄고 입력창에 적어 주세요.'
                  : '영어로 말해 주세요. 끝나면 버튼을 다시 눌러 주세요.'}
            </span>
          </div>
          {/* 무음 카운트다운 */}
          {silenceLeft > 0 && (
            <span className={`text-[11px] font-mono tabular-nums shrink-0 ${silenceWarning ? 'text-orange-400/90 font-bold' : 'text-white/25'}`}>
              {silenceLeft}s
            </span>
          )}
        </div>
      )}

      {/* 마이크 권한 거부 안내 */}
      {sttStatus === 'error-permission' && (
        <div className="px-4 py-2 bg-orange-950/20 border-b border-orange-800/15 space-y-1" role="alert">
          <p className="text-orange-200/80 text-[12px] leading-relaxed">마이크 권한이 꺼져 있어요. 브라우저 설정에서 마이크를 허용한 뒤 마이크 버튼을 다시 누르거나, 아래 입력창에 영어로 적어 주세요.</p>
          <button type="button" onClick={() => inputRef.current?.focus()} className="text-[11px] font-bold text-amber-200">글자로 입력하기</button>
        </div>
      )}

      {/* STT 미지원 안내 */}
      {sttStatus === 'unsupported' && (
        <div className="px-4 py-2 bg-white/4 border-b border-white/8 space-y-1" role="status">
          <p className="text-white/55 text-[12px] leading-relaxed">이 브라우저는 음성 인식을 지원하지 않아요. 입력창에 영어로 적으면 같은 연습을 할 수 있어요.</p>
          <button type="button" onClick={() => inputRef.current?.focus()} className="text-[11px] font-bold text-amber-200">글자로 입력하기</button>
        </div>
      )}

      {sttNote && !listening && (
        <div className="px-4 py-2 bg-white/4 border-b border-white/8 space-y-1" role="alert">
          <p className="text-white/60 text-[12px] leading-relaxed break-words">{sttNote}</p>
          <button type="button" onClick={() => { setSttNote(null); inputRef.current?.focus() }} className="text-[11px] font-bold text-amber-200">글자로 입력하기</button>
        </div>
      )}

      {emptySpeech && !listening && !sttNote && (
        <div className="px-4 py-2 bg-white/4 border-b border-white/8 space-y-1" role="alert">
          <p className="text-white/60 text-[12px] leading-relaxed">말이 들리지 않았어요. 마이크 버튼을 다시 눌러 말하거나, 아래 입력창에 영어로 적어 주세요.</p>
          <button type="button" onClick={() => { setEmptySpeech(false); inputRef.current?.focus() }} className="text-[11px] font-bold text-amber-200">글자로 입력하기</button>
        </div>
      )}

      {/* 입력 폼 */}
      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="pl-4 text-white/18 text-sm select-none shrink-0">▶</span>
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            lang="en"
            aria-label="영어로 답해 보세요"
            value={value}
            onChange={e => {
              setValue(e.target.value)
              confirmedRef.current = e.target.value
              draftRef.current = e.target.value
              if (e.target.value.trim()) setEmptySpeech(false)
            }}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              setFocused(true)
              window.setTimeout(() => inputRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 280)
            }}
            onBlur={() => setFocused(false)}
            disabled={loading || disabled}
            placeholder={listening ? '말하는 중...' : '영어로 답해 보세요'}
            className="game-input w-full min-w-0 px-3 py-3.5 disabled:opacity-25 bg-transparent"
            autoFocus={!isMobile}
          />
        </div>

        {/* 마이크 버튼 */}
        <button
          type="button"
          onClick={sttStatus !== 'unsupported' ? toggleMic : undefined}
          disabled={(loading || disabled) && sttStatus !== 'unsupported'}
          title={
            sttStatus === 'unsupported'      ? '음성 입력 미지원' :
            sttStatus === 'error-permission' ? '마이크 권한 필요' :
            listening                        ? '마이크 끄기' : '음성으로 말하기'
          }
          aria-label={
            sttStatus === 'unsupported'      ? '음성 입력 미지원' :
            sttStatus === 'error-permission' ? '마이크 권한 필요' :
            listening                        ? '마이크 끄기' : '음성으로 말하기'
          }
          aria-pressed={listening}
          className={`hit-44 shrink-0 m-1.5 w-9 h-9 rounded-xl flex items-center justify-center transition-all
            ${sttStatus === 'unsupported'
              ? 'bg-white/4 text-white/15 cursor-default'
              : sttStatus === 'error-permission'
                ? 'bg-orange-900/30 text-orange-400/60 hover:bg-orange-900/50'
                : listening
                  ? `text-white animate-pulse ${silenceWarning ? 'bg-orange-500 hover:bg-orange-400' : 'bg-red-500 hover:bg-red-400'}`
                  : 'bg-white/8 hover:bg-white/15 text-white/45 hover:text-white/80 disabled:opacity-20 disabled:cursor-not-allowed'
            }`}
        >
          {listening ? (
            // 중지 아이콘
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="6" width="12" height="12" rx="2"/>
            </svg>
          ) : sttStatus === 'unsupported' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" opacity="0.3"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z" opacity="0.3"/>
              <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>
            </svg>
          )}
        </button>

        {/* 전송 버튼 */}
        <button
          type="submit"
          disabled={!value.trim() || loading || disabled}
          aria-label={loading ? '채점 중' : '보내기'}
          className="hit-44 hit-44-down shrink-0 m-2 px-4 py-2.5 rounded-xl text-[11px] font-black tracking-widest uppercase transition-all
            bg-amber-500 hover:bg-amber-400 text-black
            disabled:bg-white/8 disabled:text-white/70 disabled:cursor-not-allowed
            hover:scale-[1.04] active:scale-[0.96]"
        >
          {loading ? (
            <span className="inline-flex gap-0.5" aria-hidden="true">
              <span className="animate-bounce" style={{ animationDelay: '0ms' }}>·</span>
              <span className="animate-bounce" style={{ animationDelay: '150ms' }}>·</span>
              <span className="animate-bounce" style={{ animationDelay: '300ms' }}>·</span>
            </span>
          ) : '보내기'}
        </button>
      </form>
    </div>
  )
}
