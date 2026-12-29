'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'
import Link from 'next/link'
import { calculateXP, getLevelInfo, type LevelInfo } from '@/lib/levels'
import { useCountUp } from '@/hooks/useCountUp'
import { localReviewStillOpen, readMasteredLocalMistakes, readReviewQueue } from '@/lib/local-mistakes'
import { readLocalProgress } from '@/lib/local-progress'
import { SCENARIO_CULTURE_TIPS } from '@/lib/culture-tips'
import type { ReviewDrillItem } from '@/components/ReviewDrill'

type ReviewDrillProps = {
  items: ReviewDrillItem[]
  onClose: () => void
}

type Mistake = {
  id: string
  scenario_id?: string
  step_id?: string
  wrong_input: string | null
  correct_expression: string | null
  context: string | null
}

type Props = {
  scenarioId: string
  scenarioName: string
  score: number
  maxScore: number
  percentage: number
  grade: { label: string; emoji: string; color: string; bg: string }
  levelBefore: LevelInfo
  levelAfter: LevelInfo
  xpGained: number
  mistakes: Mistake[]
  localPlay?: boolean
}

function mergeResultReviews(server: Mistake[], scenarioId: string) {
  const merged = new Map<string, Mistake>()
  for (const item of server) {
    const stepId = item.step_id ?? item.id
    if (localReviewStillOpen(scenarioId, stepId) === false) continue
    merged.set(stepId, item)
  }
  for (const item of readReviewQueue().filter(entry => entry.scenario_id === scenarioId)) {
    merged.set(item.step_id, item)
  }
  return [...merged.values()].slice(0, 5)
}


export default function ResultClient({
  scenarioId,
  scenarioName,
  score,
  maxScore,
  percentage,
  grade,
  levelBefore,
  levelAfter,
  xpGained,
  mistakes,
  localPlay = false,
}: Props) {
  const [localLevelBefore, setLocalLevelBefore] = useState(levelBefore)
  const [localLevelAfter, setLocalLevelAfter] = useState(levelAfter)

  useEffect(() => {
    if (!localPlay) return
    const progress = readLocalProgress()
    const totalScore = progress.reduce((sum, item) => sum + (item.total_score ?? 0), 0)
    const completedCount = progress.filter(item => item.completed_at).length
    const xpAfter = calculateXP(totalScore, readMasteredLocalMistakes().length, completedCount)
    const xpBefore = Math.max(0, xpAfter - xpGained)
    setLocalLevelBefore(getLevelInfo(xpBefore))
    setLocalLevelAfter(getLevelInfo(xpAfter))
  }, [localPlay, xpGained])
  const shownBefore = localPlay ? localLevelBefore : levelBefore
  const shownAfter = localPlay ? localLevelAfter : levelAfter
  const didLevelUp = shownAfter.level > shownBefore.level
  const [reviewMistakes, setReviewMistakes] = useState(mistakes)
  const [drillOpen, setDrillOpen] = useState(false)
  const [ReviewDrill, setReviewDrill] = useState<ComponentType<ReviewDrillProps> | null>(null)

  useEffect(() => {
    if (!drillOpen || ReviewDrill) return
    let cancelled = false
    void import('@/components/ReviewDrill').then(mod => {
      if (!cancelled) setReviewDrill(() => mod.default)
    })
    return () => { cancelled = true }
  }, [drillOpen, ReviewDrill])
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [barWidth, setBarWidth] = useState(0)
  const [xpBarWidth, setXpBarWidth] = useState(0)
  const [xpBarLevelUp, setXpBarLevelUp] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const headingRef = useRef<HTMLHeadingElement>(null)

  const displayScore = useCountUp(score, 1400, 600)
  const displayXP    = useCountUp(xpGained, 1000, 800)

  function after(ms: number, fn: () => void) {
    const id = setTimeout(fn, ms)
    timersRef.current.push(id)
  }

  useEffect(() => {
    setReviewMistakes(mergeResultReviews(mistakes, scenarioId))
  }, [mistakes, scenarioId])

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  useEffect(() => {
    after(100,  () => setShowContent(true))
    after(700,  () => setBarWidth(percentage))

    if (didLevelUp) {
      after(900,  () => setXpBarWidth(100))
      after(1700, () => {
        setXpBarLevelUp(true)
        after(600, () => {
          setXpBarLevelUp(false)
          setXpBarWidth(shownAfter.progress)
          setShowLevelUp(true)
          after(3200, () => setShowLevelUp(false))
        })
      })
    } else {
      after(900, () => setXpBarWidth(shownAfter.progress))
    }

    return () => { timersRef.current.forEach(clearTimeout); timersRef.current = [] }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="game-wrap" style={{ background: '#050508' }}>
      <div className="game-card" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a0a00 0%, #0a0a0f 60%, #000 100%)' }}>

        {/* Level-up overlay */}
        {showLevelUp && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center pointer-events-none" role="status" aria-live="polite">
            <div className="animate-levelup-burst text-center">
              <div className="text-6xl mb-3">{shownAfter.emoji}</div>
              <div className="text-amber-400 font-black text-3xl tracking-widest uppercase mb-1"
                style={{ textShadow: '0 0 40px rgba(245,158,11,0.8)' }}>
                레벨 업!
              </div>
              <div className="text-white/60 text-base font-bold">{shownAfter.title}</div>
            </div>
          </div>
        )}

        <main className={`flex-1 overflow-y-auto px-5 py-10 space-y-4 transition-opacity duration-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`${scenarioName} 완료. ${grade.label}. 점수 ${score} / ${maxScore}. ${percentage}% 달성.`}
          </p>

          {/* ── Grade header ── */}
          <div className="text-center animate-result-item" style={{ animationDelay: '0ms' }}>
            <div className="text-7xl mb-3 animate-grade-pop" aria-hidden="true">{grade.emoji}</div>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className={`text-3xl font-black mb-1 outline-none ${grade.color}`}
              style={{ letterSpacing: '-0.03em', textShadow: `0 0 32px currentColor` }}
            >
              {grade.label}
            </h1>
            <p className="text-white/75 text-sm tracking-widest uppercase">
              {scenarioName} 완료
              {SCENARIO_CULTURE_TIPS[scenarioId] ? ` · ${SCENARIO_CULTURE_TIPS[scenarioId]}` : ''}
            </p>
          </div>

          {/* ── Score card ── */}
          <div className="rounded-2xl p-5 animate-result-item" role="group" aria-label={`점수 ${score} / ${maxScore}`} style={{
            animationDelay: '150ms',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}>
            <div className="flex items-end justify-between mb-3">
              <span className="text-white/75 text-xs tracking-widest uppercase">점수</span>
              <div className="flex items-baseline gap-1">
                <span className="text-amber-400 font-black tabular-nums"
                  style={{ fontSize: '2.4rem', lineHeight: 1, textShadow: '0 0 24px rgba(245,158,11,0.5)' }}>
                  {displayScore}
                </span>
                <span className="text-white/20 text-sm">/ {maxScore}</span>
              </div>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full transition-all duration-[1400ms] ease-out"
                style={{
                  width: `${barWidth}%`,
                  background: 'linear-gradient(90deg, #d97706, #f59e0b, #fbbf24)',
                  boxShadow: '0 0 12px rgba(245,158,11,0.5)',
                }}
              />
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-white/70 text-xs">{percentage}% 달성</span>
              <span className="text-white/70 text-xs">{xpGained > 0 && `+${displayXP}점`}</span>
            </div>
          </div>

          {/* ── XP / Level card ── */}
          <div className="rounded-2xl p-5 animate-result-item" style={{
            animationDelay: '250ms',
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${didLevelUp ? 'rgba(245,158,11,0.25)' : 'rgba(255,255,255,0.07)'}`,
          }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{shownAfter.emoji}</span>
                <div>
                  <p className="text-white/80 text-sm font-bold">{shownAfter.title}</p>
                  <p className="text-white/25 text-xs">Lv.{shownAfter.level}</p>
                </div>
              </div>
              {didLevelUp && (
                <span className="bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[11px] font-black tracking-widest uppercase rounded-full px-3 py-1">
                  레벨 업 ↑
                </span>
              )}
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className={`h-full rounded-full transition-all duration-[1200ms] ease-out ${xpBarLevelUp ? 'animate-xp-flash' : ''}`}
                style={{
                  width: `${xpBarWidth}%`,
                  background: didLevelUp
                    ? 'linear-gradient(90deg, #d97706, #f59e0b)'
                    : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                }}
              />
            </div>
            {shownAfter.nextLevel && (
              <div className="flex justify-between mt-1.5">
                <span className="text-white/70 text-[11px]">{shownAfter.xp.toLocaleString()}점</span>
                <span className="text-white/70 text-[11px]">다음 레벨 {shownAfter.nextLevel.level} · {shownAfter.nextLevel.minXP.toLocaleString()}점</span>
              </div>
            )}
          </div>

          {/* ── Mistakes ── */}
          {reviewMistakes.length > 0 && (
            <div className="rounded-2xl p-5 animate-result-item" style={{
              animationDelay: '350ms',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <h2 className="text-white/70 font-bold text-sm mb-0.5">복습 표현 {reviewMistakes.length}개</h2>
              <p className="text-white/20 text-xs mb-3">모범 문장을 보고 맞춘 뒤에도, 힌트 없이 다시 말해야 복습이 끝나요</p>
              <button
                type="button"
                onClick={() => setDrillOpen(true)}
                className="mb-4 w-full py-2.5 rounded-xl font-black text-[13px]"
                style={{ background: 'rgba(245,158,11,0.16)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.28)' }}
              >
                복습 시작
              </button>
              <div className="space-y-3">
                {reviewMistakes.map(m => (
                  <div key={m.id} className="flex items-start gap-3">
                    <span className="text-red-400/50 text-xs mt-0.5 shrink-0" aria-hidden="true">✗</span>
                    <div>
                      {m.wrong_input && (
                        <p className="text-white/20 text-xs line-through mb-0.5">{m.wrong_input}</p>
                      )}
                      <p className="text-green-400/80 text-sm font-medium" lang="en">{`"${m.correct_expression}"`}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Actions ── */}
          <div className="flex flex-col gap-3 animate-result-item pt-2" style={{ animationDelay: '450ms' }}>
            <Link
              href={`/scenario/${scenarioId}`}
              className="block text-center font-black text-sm tracking-widest uppercase rounded-xl py-4 transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: '#000',
                boxShadow: '0 0 24px rgba(245,158,11,0.3)',
              }}
            >
              ▶ 다시 플레이
            </Link>
            <Link
              href="/dashboard"
              className="block text-center text-white/80 hover:text-white text-sm font-bold tracking-widest uppercase py-3 transition-colors"
            >
              스테이지 선택 →
            </Link>
          </div>

        </main>
        {drillOpen && ReviewDrill && (
          <ReviewDrill
            items={reviewMistakes.map(item => ({
              id: item.id,
              scenario_id: item.scenario_id ?? scenarioId,
              step_id: item.step_id ?? item.id,
              correct_expression: item.correct_expression,
              context: item.context,
              wrong_input: item.wrong_input,
            }))}
            onClose={() => {
              setDrillOpen(false)
              setReviewMistakes(mergeResultReviews(mistakes, scenarioId))
            }}
          />
        )}
      </div>
    </div>
  )
}
