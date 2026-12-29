'use client'

import { useEffect, useRef, useState } from 'react'
import type { ChatMessage } from '@/app/api/chat/route'
import { speakEnglish } from '@/lib/speech'
import { readTranslation } from '@/lib/translate-response'
import { fetchWithTimeout } from '@/lib/fetch-timeout'

export type HistoryEntry = ChatMessage & { translation?: string; translating?: boolean }

export default function HistoryPanel({
  history,
  npcName,
  onClose,
}: {
  history: HistoryEntry[]
  npcName: string
  onClose: () => void
}) {
  const [entries, setEntries] = useState<HistoryEntry[]>(history)
  const bottomRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setEntries(history)
  }, [history])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries.length])

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  async function translate(idx: number) {
    const entry = entries[idx]
    if (entry.translation || entry.translating) return
    setEntries(prev => prev.map((e, i) => i === idx ? { ...e, translating: true } : e))
    try {
      const res = await fetchWithTimeout('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: entry.content }),
      }, 5000)
      const translation = await readTranslation(res)
      setEntries(prev => prev.map((e, i) => i === idx ? { ...e, translation: translation || e.translation, translating: false } : e))
    } catch {
      setEntries(prev => prev.map((e, i) => i === idx ? { ...e, translating: false } : e))
    }
  }

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col animate-fade-in-up"
      style={{ background: 'rgba(5,8,20,0.98)', backdropFilter: 'blur(16px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="대화 기록"
    >
      <div
        className="shrink-0 flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
            style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)' }}
          >
            💬
          </div>
          <div>
            <p className="text-white/90 font-black text-sm tracking-wide">대화 기록</p>
            <p className="text-white/80 text-[11px] mt-0.5">말풍선을 탭하면 한국어 번역</p>
          </div>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="대화 기록 닫기"
          className="hit-44 w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:bg-white/8"
          style={{ color: 'rgba(255,255,255,0.82)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <span className="text-4xl opacity-20">💬</span>
            <p className="text-white/80 text-sm">아직 대화 기록이 없어요</p>
          </div>
        ) : (
          entries.map((entry, idx) => {
            const isUser = entry.role === 'user'
            return (
              <div key={idx} className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                <div
                  className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black mt-0.5"
                  style={isUser ? {
                    background: 'rgba(245,158,11,0.2)',
                    border: '1px solid rgba(245,158,11,0.35)',
                    color: '#fbbf24',
                  } : {
                    background: 'rgba(148,163,184,0.12)',
                    border: '1px solid rgba(148,163,184,0.2)',
                    color: 'rgba(148,163,184,0.8)',
                  }}
                >
                  {isUser ? 'ME' : npcName.slice(0, 1)}
                </div>

                <div className={`flex flex-col gap-1 max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
                  <span
                    className="text-[10px] font-bold tracking-wider px-1"
                    style={{ color: isUser ? 'rgba(251,191,36,0.45)' : 'rgba(148,163,184,0.45)' }}
                  >
                    {isUser ? '나' : npcName}
                  </span>

                  <button
                    onClick={() => translate(idx)}
                    className={`text-left rounded-2xl px-4 py-3 transition-all active:scale-[0.98] ${
                      isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'
                    }`}
                    style={isUser ? {
                      background: 'linear-gradient(135deg, rgba(245,158,11,0.18), rgba(245,158,11,0.1))',
                      border: '1px solid rgba(245,158,11,0.28)',
                    } : {
                      background: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.9)' }}>
                      {entry.content}
                    </p>

                    {entry.translating && (
                      <p className="text-[11px] mt-2 flex items-center gap-1.5"
                        style={{ color: isUser ? 'rgba(251,191,36,0.5)' : 'rgba(148,163,184,0.5)' }}>
                        <span className="inline-flex gap-0.5">
                          <span className="animate-bounce" style={{ animationDelay: '0ms' }}>·</span>
                          <span className="animate-bounce" style={{ animationDelay: '120ms' }}>·</span>
                          <span className="animate-bounce" style={{ animationDelay: '240ms' }}>·</span>
                        </span>
                        번역 중
                      </p>
                    )}

                    {entry.translation && (
                      <p
                        className="text-[12px] mt-2 pt-2 border-t leading-relaxed"
                        style={{
                          color: isUser ? 'rgba(251,191,36,0.75)' : 'rgba(148,163,184,0.75)',
                          borderColor: isUser ? 'rgba(245,158,11,0.18)' : 'rgba(255,255,255,0.08)',
                        }}
                      >
                        🇰🇷 {entry.translation}
                      </p>
                    )}

                    {!entry.translation && !entry.translating && (
                      <p
                        className="text-[10px] mt-1.5"
                        style={{ color: isUser ? 'rgba(251,191,36,0.22)' : 'rgba(148,163,184,0.22)' }}
                      >
                        탭하여 번역
                      </p>
                    )}
                  </button>
                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => {
                        void speakEnglish(entry.content, { npcName })
                      }}
                      className="hit-44 text-[10px] text-white/80 hover:text-white px-1"
                    >
                      다시 듣기
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
