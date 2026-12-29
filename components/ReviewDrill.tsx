'use client'

import { useEffect, useState } from 'react'
import { compareSpeech, learnerMistakeHint } from '@/lib/speak-feedback'
import { lapseLocalMistakeReview, markLocalMistakeMastered } from '@/lib/local-mistakes'
import { acceptedReviewAlternatives } from '@/lib/review-alternatives'
import { getStaticStep } from '@/lib/scenarios/data'
import { speakEnglish } from '@/lib/speech'

export type ReviewDrillItem = {
  id: string
  scenario_id: string
  step_id: string
  correct_expression: string | null
  context: string | null
  wrong_input?: string | null
}

type Props = {
  items: ReviewDrillItem[]
  onClose: () => void
  onMastered?: (item: ReviewDrillItem) => void
}

type Phase = 'listen' | 'shadow' | 'recall' | 'done'

function speak(text: string, rate = 1) {
  void speakEnglish(text, { rate })
}

export default function ReviewDrill({ items, onClose, onMastered }: Props) {
  const [queue] = useState(() => items.filter(item => item.correct_expression))
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('listen')
  const [heard, setHeard] = useState(false)
  const [text, setText] = useState('')
  const [note, setNote] = useState<string | null>(null)
  const current = queue[index]

  useEffect(() => {
    // 듣기 기능이 없으면 버튼을 막지 않는다. 서버 HTML과 맞추려고 마운트 뒤에만 연다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!('speechSynthesis' in window)) setHeard(true)
  }, [current?.id, phase])

  if (!current) {
    return (
      <div className="absolute inset-0 z-50 flex items-end" style={{ background: 'rgba(0,0,0,0.62)' }} role="dialog" aria-modal="true" aria-label="복습">
        <div className="w-full rounded-t-3xl px-5 py-6" style={{ background: '#101218', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-white font-bold" role="status">복습할 표현이 없어요</p>
          <button type="button" onClick={onClose} className="mt-4 w-full py-3 rounded-xl font-black text-sm" style={{ background: '#f59e0b', color: '#000' }}>
            닫기
          </button>
        </div>
      </div>
    )
  }

  const target = current.correct_expression ?? ''
  const alternatives = acceptedReviewAlternatives(getStaticStep(current.step_id)?.hint_template ?? null, target)

  function resetForNext() {
    setPhase('listen')
    setHeard(false)
    setText('')
    setNote(null)
  }

  function checkShadow() {
    const result = compareSpeech(text, target)
    setNote(result.message)
    if (result.ok) {
      setPhase('recall')
      setText('')
      setNote(null)
    }
  }

  function checkRecall() {
    const result = compareSpeech(text, target)
    const hint = result.ok ? '' : learnerMistakeHint(text, target)
    setNote(result.ok ? '힌트 없이 말했어요. 복습 완료!' : `${result.message}${hint ? ` ${hint}` : ''}`)
    if (!result.ok) {
      lapseLocalMistakeReview(current.scenario_id, current.step_id)
      return
    }
    markLocalMistakeMastered(current.scenario_id, current.step_id)
    onMastered?.(current)
    if (index >= queue.length - 1) setPhase('done')
    else {
      setIndex(i => i + 1)
      resetForNext()
    }
  }

  return (
    <div className="absolute inset-0 z-50 flex items-end" style={{ background: 'rgba(0,0,0,0.62)' }} role="dialog" aria-modal="true" aria-label="복습">
      <div
        className="w-full rounded-t-3xl px-5 pt-4 pb-6 max-h-[88vh] overflow-y-auto"
        style={{ background: 'linear-gradient(to bottom, #141820, #0d1016)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'rgba(245,158,11,0.75)' }}>
            복습 {Math.min(index + 1, queue.length)} / {queue.length}
          </p>
          <button type="button" onClick={onClose} className="hit-44 text-white/80 text-sm">닫기</button>
        </div>

        {phase === 'done' ? (
          <div className="space-y-3">
            <p className="text-white font-black text-lg">복습을 마쳤어요</p>
            <p className="text-white/55 text-sm">
              힌트 없이 말한 문장은 내일부터 간격을 두고 다시 물어볼게요. 그때 다시 말해야 여행에서 입이 먼저 나와요.
            </p>
            <button type="button" onClick={onClose} className="w-full py-3 rounded-xl font-black text-sm" style={{ background: '#f59e0b', color: '#000' }}>
              확인
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {current.context && (
              <p className="text-white/45 text-[12px] leading-relaxed">{current.context}</p>
            )}
            {current.wrong_input && (
              <p className="text-white/70 text-xs line-through">{current.wrong_input}</p>
            )}

            {phase === 'listen' && (
              <>
                <p className="text-white font-bold">1. 듣고 따라 말하기</p>
                <p className="text-emerald-100 text-[15px] leading-relaxed" lang="en">{target}</p>
                {alternatives.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[11px] text-white/55">같은 뜻으로 이렇게도 말할 수 있어요</p>
                    {alternatives.map(line => (
                      <p key={line} className="text-[13px] text-emerald-100/80 leading-relaxed">{line}</p>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <button type="button" onClick={() => { speak(target, 0.75); setHeard(true) }} className="hit-44 px-3 py-2 rounded-lg border border-white/14 text-white/85 text-[12px]">
                    천천히 듣기
                  </button>
                  <button type="button" onClick={() => { speak(target, 1); setHeard(true) }} className="hit-44 px-3 py-2 rounded-lg border border-white/14 text-white/85 text-[12px]">
                    이 문장 듣기
                  </button>
                </div>
                <button
                  type="button"
                  disabled={!heard}
                  onClick={() => { setPhase('shadow'); setNote(null) }}
                  className="w-full py-3 rounded-xl font-black text-sm disabled:opacity-30"
                  style={{ background: '#f59e0b', color: '#000' }}
                >
                  따라 말하기
                </button>
              </>
            )}

            {phase === 'shadow' && (
              <>
                <p className="text-white font-bold">따라 말해 보세요</p>
                <p className="text-emerald-100 text-[15px] leading-relaxed" lang="en">{target}</p>
                <input
                  value={text}
                  lang="en"
                  aria-label="들은 문장을 따라 말해 보세요"
                  onChange={e => { setText(e.target.value); setNote(null) }}
                  placeholder="들은 문장을 따라 말해 보세요"
                  className="game-input w-full px-3 py-3 rounded-xl bg-white/5 text-[14px]"
                />
                {note && <p className="text-[12px] text-amber-200/80 leading-relaxed" role="status" aria-live="polite">{note}</p>}
                <button type="button" onClick={checkShadow} className="w-full py-3 rounded-xl font-black text-sm" style={{ background: '#f59e0b', color: '#000' }}>
                  {note && !note.startsWith('잘') ? '한 번 더 확인' : '확인'}
                </button>
              </>
            )}

            {phase === 'recall' && (
              <>
                <p className="text-white font-bold">2. 힌트 없이 말해 보기</p>
                <p className="text-white/50 text-sm">모범 문장은 숨겼어요. 기억해서 말해 보세요.</p>
                <input
                  value={text}
                  lang="en"
                  aria-label="힌트 없이 영어로 말해 보세요"
                  onChange={e => { setText(e.target.value); setNote(null) }}
                  placeholder="힌트 없이 영어로 말해 보세요"
                  className="game-input w-full px-3 py-3 rounded-xl bg-white/5 text-[14px]"
                />
                {note && <p className="text-[12px] text-amber-200/80 leading-relaxed" role="status" aria-live="polite">{note}</p>}
                <button type="button" onClick={checkRecall} className="w-full py-3 rounded-xl font-black text-sm" style={{ background: '#f59e0b', color: '#000' }}>
                  {note && !note.includes('복습 완료') ? '한 번 더 말하기' : '확인'}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
