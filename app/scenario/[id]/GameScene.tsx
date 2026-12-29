'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import NPCDialogue from '@/components/NPCDialogue'
import NpcPresence from '@/components/NpcPresence'
import UserInput from '@/components/UserInput'
import GameTutorial from '@/components/GameTutorial'
import { getSceneUrl, getCharacterUrl } from '@/lib/assets'
import { SCENARIO_KO, type Scenario, type DialogueStep } from '@/lib/scenarios/data'
import type { Expression } from '@/lib/assets'
import type { ChatMessage } from '@/app/api/chat/route'
import { sfxForScore, sfxAdvance, sfxWarmup } from '@/lib/sfx'
import { useMute } from '@/lib/useMute'
import { readLocalProgress, writeLocalProgress } from '@/lib/local-progress'
import { hasSupabaseConfig } from '@/lib/config'
import { markLocalMistakeMastered, readReviewQueue, saveLocalMistake } from '@/lib/local-mistakes'
import { compareSpeech, keyShadowPhrase } from '@/lib/speak-feedback'
import { speakEnglish } from '@/lib/speech'
import { pickKeyExpressions } from '@/lib/key-expressions'
import { clearLocalSession, readLocalSession, writeLocalSession } from '@/lib/local-session'
import { recordCompletedScenario, recordSpokenSentence } from '@/lib/local-daily'
import { recordFirstAttempt, recordHintUse } from '@/lib/local-stats'
import SpeakCompare from '@/components/SpeakCompare'
import { reactionForAnswer, reactionForHint, reactionForLine, reactionForWaiting, type NpcReaction } from '@/lib/npc-reaction'
import { readTranslation } from '@/lib/translate-response'
import { fetchWithTimeout } from '@/lib/fetch-timeout'
import { evaluateLocally } from '@/lib/local-eval'

/* ─── 대화 히스토리 패널 ─── */
type HistoryEntry = ChatMessage & { translation?: string; translating?: boolean }

function HistoryPanel({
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

  // 외부 history 변경 시 동기화
  useEffect(() => {
    setEntries(history)
  }, [history])

  // 새 메시지 추가 시 스크롤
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
      {/* 헤더 */}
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

      {/* 메시지 목록 */}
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
                {/* 아바타 */}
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
                  {/* 발화자 이름 */}
                  <span
                    className="text-[10px] font-bold tracking-wider px-1"
                    style={{ color: isUser ? 'rgba(251,191,36,0.45)' : 'rgba(148,163,184,0.45)' }}
                  >
                    {isUser ? '나' : npcName}
                  </span>

                  {/* 말풍선 */}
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

                    {/* 번역 로딩 */}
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

                    {/* 번역 결과 */}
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

                    {/* 탭 유도 — 번역 전 */}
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

type Props = {
  scenario: Scenario
  steps: DialogueStep[]
  userId: string
  mistakeStepIds: Set<string>
  characterName?: string
  avatarEmoji?: string
  difficulty?: string
}


const SCENE_FALLBACK_GRADIENT: Record<string, string> = {
  '11111111-1111-1111-1111-111111111111': 'from-orange-950 via-amber-950 to-black',
  '22222222-2222-2222-2222-222222222222': 'from-blue-950 via-sky-950 to-black',
  '33333333-3333-3333-3333-333333333333': 'from-purple-950 via-violet-950 to-black',
  '44444444-4444-4444-4444-444444444444': 'from-yellow-950 via-amber-950 to-black',
  '55555555-5555-5555-5555-555555555555': 'from-yellow-900 via-zinc-950 to-black',
  '66666666-6666-6666-6666-666666666666': 'from-pink-950 via-rose-950 to-black',
  '77777777-7777-7777-7777-777777777777': 'from-teal-950 via-cyan-950 to-black',
  '88888888-8888-8888-8888-888888888888': 'from-orange-950 via-amber-950 to-black',
  '99999999-9999-9999-9999-999999999999': 'from-blue-950 via-sky-950 to-black',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa': 'from-blue-950 via-sky-950 to-black',
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb': 'from-purple-950 via-violet-950 to-black',
  'cccccccc-cccc-cccc-cccc-cccccccccccc': 'from-blue-950 via-sky-950 to-black',
  'dddddddd-dddd-dddd-dddd-dddddddddddd': 'from-purple-950 via-violet-950 to-black',
  'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee': 'from-blue-950 via-sky-950 to-black',
  'ffffffff-ffff-ffff-ffff-ffffffffffff': 'from-pink-950 via-rose-950 to-black',
  '12121212-1212-1212-1212-121212121212': 'from-orange-950 via-amber-950 to-black',
  '13131313-1313-1313-1313-131313131313': 'from-yellow-950 via-amber-950 to-black',
  '14141414-1414-1414-1414-141414141414': 'from-yellow-900 via-zinc-950 to-black',
  '15151515-1515-1515-1515-151515151515': 'from-purple-950 via-violet-950 to-black',
  '16161616-1616-1616-1616-161616161616': 'from-blue-950 via-sky-950 to-black',
  '17171717-1717-1717-1717-171717171717': 'from-blue-950 via-sky-950 to-black',
  '18181818-1818-1818-1818-181818181818': 'from-purple-950 via-violet-950 to-black',
  '19191919-1919-1919-1919-191919191919': 'from-yellow-950 via-amber-950 to-black',
  '20202020-2020-2020-2020-202020202020': 'from-yellow-900 via-zinc-950 to-black',
  '21212121-2121-2121-2121-212121212121': 'from-blue-950 via-sky-950 to-black',
  '23232323-2323-2323-2323-232323232323': 'from-purple-950 via-violet-950 to-black',
  '24242424-2424-2424-2424-242424242424': 'from-pink-950 via-rose-950 to-black',
  '25252525-2525-2525-2525-252525252525': 'from-orange-950 via-amber-950 to-black',
  '26262626-2626-2626-2626-262626262626': 'from-blue-950 via-sky-950 to-black',
  '27272727-2727-2727-2727-272727272727': 'from-purple-950 via-violet-950 to-black',
  '28282828-2828-2828-2828-282828282828': 'from-purple-950 via-violet-950 to-black',
  '29292929-2929-2929-2929-292929292929': 'from-blue-950 via-sky-950 to-black',
  '30303030-3030-3030-3030-303030303030': 'from-yellow-900 via-zinc-950 to-black',
  '31313131-3131-3131-3131-313131313131': 'from-purple-950 via-violet-950 to-black',
  '32323232-3232-3232-3232-323232323232': 'from-orange-950 via-amber-950 to-black',
  '34343434-3434-3434-3434-343434343434': 'from-purple-950 via-violet-950 to-black',
  '35353535-3535-3535-3535-353535353535': 'from-yellow-950 via-amber-950 to-black',
  '36363636-3636-3636-3636-363636363636': 'from-yellow-900 via-zinc-950 to-black',
  '37373737-3737-3737-3737-373737373737': 'from-blue-950 via-sky-950 to-black',
  '38383838-3838-3838-3838-383838383838': 'from-orange-950 via-amber-950 to-black',
  '39393939-3939-3939-3939-393939393939': 'from-teal-950 via-cyan-950 to-black',
  '40404040-4040-4040-4040-404040404040': 'from-purple-950 via-violet-950 to-black',
  '41414141-4141-4141-4141-414141414141': 'from-purple-950 via-violet-950 to-black',
  '42424242-4242-4242-4242-424242424242': 'from-teal-950 via-cyan-950 to-black',
  '43434343-4343-4343-4343-434343434343': 'from-orange-950 via-amber-950 to-black',
  '45454545-4545-4545-4545-454545454545': 'from-blue-950 via-sky-950 to-black',
  '46464646-4646-4646-4646-464646464646': 'from-pink-950 via-rose-950 to-black',
  '47474747-4747-4747-4747-474747474747': 'from-yellow-950 via-amber-950 to-black',
  '48484848-4848-4848-4848-484848484848': 'from-purple-950 via-violet-950 to-black',
  '49494949-4949-4949-4949-494949494949': 'from-teal-950 via-cyan-950 to-black',
  '50505050-5050-5050-5050-505050505050': 'from-orange-950 via-amber-950 to-black',
  '51515151-5151-5151-5151-515151515151': 'from-purple-950 via-violet-950 to-black',
  '52525252-5252-5252-5252-525252525252': 'from-blue-950 via-sky-950 to-black',
  '53535353-5353-5353-5353-535353535353': 'from-teal-950 via-cyan-950 to-black',
}

const NPC_EMOJI: Record<string, string> = {
  SARAH: '👩‍🍳',
  MIKE:  '👨‍✈️',
  EMMA:  '👩‍💼',
  LUCY:  '☕',
  JAMES: '🚕',
  KATE:  '🛍️',
  CHEN:  '💊',
}

const NPC_PERSONALITY_KO: Record<string, string> = {
  SARAH: '친절하고 활기찬 레스토랑 웨이트리스',
  MIKE:  '전문적이고 능숙한 항공사 직원',
  EMMA:  '우아하고 세심한 호텔 컨시어지',
  LUCY:  '손님을 반기는 밝은 바리스타',
  JAMES: '수다스럽고 친근한 택시 기사',
  KATE:  '도움을 잘 주는 쇼핑몰 직원',
  CHEN:  '지식이 풍부하고 친절한 약사',
}

const MAX_ATTEMPTS = 2

// AI 점수(0~100) → 게임 획득 점수
function aiScoreToGamePts(aiScore: number, goalAchieved: boolean): number {
  if (goalAchieved && aiScore >= 90) return 50  // Perfect
  if (goalAchieved)                  return 40  // Good
  if (aiScore >= 30)                 return 10  // Nice try
  return 0                                      // Wrong
}

function resultJudgment(goalAchieved: boolean, aiScore: number | null): string {
  if (goalAchieved && (aiScore ?? 0) >= 90) return '완벽하게 통했어요'
  if (goalAchieved) return '통했어요'
  return '아직 잘 안 통했어요'
}

export default function GameScene({ scenario, steps, userId, mistakeStepIds, characterName, avatarEmoji, difficulty: initialDifficulty = 'normal' }: Props) {
  void userId
  const router = useRouter()
  const { muted, toggle: toggleMute } = useMute()
  const [difficulty, setDifficulty] = useState(initialDifficulty)

  useEffect(() => {
    // 로그인 없이 처음 들어온 사람은 따라 말할 문장이 보이는 쉬운 기본값으로 시작한다.
    if (hasSupabaseConfig() || initialDifficulty !== 'normal') return
    const saved = localStorage.getItem('tq_difficulty')
    if (saved === 'easy' || saved === 'normal' || saved === 'hard') {
      // 저장된 난이도는 브라우저에서만 읽는다.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDifficulty(saved)
      return
    }
    // 첫 대화를 마치기 전에는 이어하기에서도 쉬운 기본값을 유지한다.
    const finishedAny = readLocalProgress().some(item => Boolean(item.completed_at))
    if (!finishedAny) {
      localStorage.setItem('tq_difficulty', 'easy')
      setDifficulty('easy')
    }
  }, [initialDifficulty])

  const [reviewIds, setReviewIds] = useState(mistakeStepIds)
  const [reviewOrder, setReviewOrder] = useState<string[]>([])
  const [resumeStepId, setResumeStepId] = useState<string | null>(null)
  const [resumeScore, setResumeScore] = useState(0)
  useEffect(() => {
    const local = readReviewQueue().filter(item => item.scenario_id === scenario.id)
    if (!local.length && !mistakeStepIds.size) return
    // 로컬 복습 목록은 브라우저에서만 읽는다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReviewOrder(local.map(item => item.step_id))
    setReviewIds(new Set([...mistakeStepIds, ...local.map(item => item.step_id)]))
  }, [mistakeStepIds, scenario.id])

  useEffect(() => {
    const saved = readLocalSession(scenario.id)
    if (!saved || saved.stepId.endsWith('-step-1')) return
    // 이어서 할 단계는 브라우저 저장소에서만 읽는다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResumeStepId(saved.stepId)
    setResumeScore(saved.score)
  }, [scenario.id])

  const orderedSteps = [
    ...reviewOrder.map(id => steps.find(step => step.id === id)).filter((step): step is typeof steps[number] => Boolean(step)),
    ...steps.filter(s => reviewIds.has(s.id) && !reviewOrder.includes(s.id)),
    ...steps.filter(s => !reviewIds.has(s.id)),
  ]

  const [showIntro, setShowIntro] = useState(true)
  const keyLines = pickKeyExpressions(steps)
  const [showHistory, setShowHistory] = useState(false)
  // 게임 시작 2초 후 NPC 첫 발화 트리거
  const [npcReady, setNpcReady] = useState(false)
  const npcReadyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // 첫 게임 여부: localStorage 'sq_tutorial_done' 없으면 튜토리얼 표시
  const [showTutorial, setShowTutorial] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(false)
  const [expression, setExpression] = useState<Expression>('neutral')
  const [reaction, setReaction] = useState<NpcReaction>(() => reactionForLine(''))
  const [sceneError, setSceneError] = useState(false)
  const [charError, setCharError] = useState(false)

  // Hybrid multi-turn state
  const [convHistory, setConvHistory] = useState<ChatMessage[]>([])
  const [attempt, setAttempt] = useState(0)
  const [npcResponse, setNpcResponse] = useState<string | null>(null)
  const pendingAdvanceRef = useRef(false)   // ref로 관리 — onTTSEnd 클로저에서 최신값 보장
  const [lastFeedback, setLastFeedback] = useState<string | null>(null)
  const [lastCorrection, setLastCorrection] = useState<string | null>(null)
  const [lastGoalAchieved, setLastGoalAchieved] = useState(false)
  const [lastScore, setLastScore] = useState<number | null>(null)
  const [lastNaturalExpression, setLastNaturalExpression] = useState<string | null>(null)
  const [, setLastPartialPass] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [lastUserLine, setLastUserLine] = useState('')
  const [lastPts, setLastPts] = useState(0)
  const [resultAdvances, setResultAdvances] = useState(false)
  const [shadowOpen, setShadowOpen] = useState(false)
  const [shadowText, setShadowText] = useState('')
  const [shadowNote, setShadowNote] = useState<string | null>(null)
  const [shadowDone, setShadowDone] = useState(false)
  const resultScrollRef = useRef<HTMLDivElement>(null)
  const resultCardRef = useRef<HTMLDivElement>(null)
  const [reviewPhase, setReviewPhase] = useState<'listen' | 'shadow' | 'speak'>('speak')
  const [reviewHeard, setReviewHeard] = useState(false)
  const [reviewText, setReviewText] = useState('')
  const [reviewNote, setReviewNote] = useState<string | null>(null)

  const pendingScoreRef = useRef(0)
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const advancedRef = useRef(false)

  const currentStep = orderedSteps[currentIndex]
  const isLastStep = currentIndex === orderedSteps.length - 1

  useEffect(() => {
    if (showIntro || !currentStep) return
    writeLocalSession({ scenarioId: scenario.id, stepId: currentStep.id, score })
  }, [showIntro, currentStep, scenario.id, score])
  const isReviewStep = Boolean(currentStep && reviewIds.has(currentStep.id))
  const reviewTarget = currentStep?.natural_expression ?? currentStep?.hint_template ?? ''
  const easierShadow = Boolean(lastNaturalExpression) && !lastGoalAchieved && attempt >= MAX_ATTEMPTS
  const shadowTarget = easierShadow && lastNaturalExpression ? keyShadowPhrase(lastNaturalExpression) : lastNaturalExpression

  // SSR과 첫 클라이언트 렌더는 기본 대사로 맞추고, 변형은 마운트 뒤에만 고른다.
  const [pickedLine, setPickedLine] = useState<{ stepId: string; line: string } | null>(null)
  useEffect(() => {
    if (!currentStep) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPickedLine(null)
      return
    }
    // 학습 중에는 힌트와 질문이 맞도록 기본 대사를 쓴다.
    setPickedLine({ stepId: currentStep.id, line: currentStep.npc_line })
    setReviewPhase(reviewIds.has(currentStep.id) ? 'listen' : 'speak')
    setReviewHeard(!('speechSynthesis' in window))
    setReviewText('')
    setReviewNote(null)
  }, [currentStep, reviewIds])
  useEffect(() => {
    if (!showResult) return
    // 결과 카드는 맨 위(결과, 내가 한 말)부터 보여 준다. 따라 말하기 칸으로 끌어내리지 않는다.
    if (resultScrollRef.current) resultScrollRef.current.scrollTop = 0
    resultCardRef.current?.focus()
  }, [showResult, lastUserLine])
  useEffect(() => {
    if (!currentStep || showResult) return
    const lineReaction = reactionForLine(currentStep.npc_line)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReaction(lineReaction)
    setExpression(lineReaction.expression)
  }, [currentStep, showResult])
  const currentNpcLine = pickedLine?.stepId === currentStep?.id
    ? pickedLine.line
    : (currentStep?.npc_line ?? '')
  const lineReady = pickedLine?.stepId === currentStep?.id
  const fallbackGradient = SCENE_FALLBACK_GRADIENT[scenario.id] ?? 'from-gray-900 to-black'

  const sceneUrl = getSceneUrl(scenario.id, currentStep?.step_order ?? 1, expression)
  const charUrl = !sceneUrl ? getCharacterUrl(scenario.id, scenario.npc_name, expression) : null

  const saveProgress = useCallback(async (stepsCompleted: number, totalScore: number, completed: boolean) => {
    writeLocalProgress({ scenarioId: scenario.id, stepsCompleted, totalScore, completed })
    try {
      await fetchWithTimeout('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenarioId: scenario.id, stepsCompleted, totalScore, completed }),
      }, 5000)
    } catch {
      // 서버 저장이 늦거나 끊겨도 기기 기록은 이미 남아 있다.
    }
  }, [scenario.id])

  function beginPlay(resume: boolean) {
    if (resume && resumeStepId) {
      const index = orderedSteps.findIndex(step => step.id === resumeStepId)
      if (index > 0) {
        setCurrentIndex(index)
        setScore(resumeScore)
      }
    } else {
      setCurrentIndex(0)
      setScore(0)
      clearLocalSession(scenario.id)
    }
    sfxWarmup()
    setShowIntro(false)
    npcReadyTimerRef.current = setTimeout(() => setNpcReady(true), 300)
    if (typeof window !== 'undefined' && !localStorage.getItem('sq_tutorial_done')) {
      setShowTutorial(true)
    }
  }

  function resetStepState(triggerSpeak = false) {
    setConvHistory([])
    setAttempt(0)
    setNpcResponse(null)
    pendingAdvanceRef.current = false
    setLastFeedback(null)
    setLastCorrection(null)
    setLastGoalAchieved(false)
    setLastScore(null)
    setLastNaturalExpression(null)
    setLastPartialPass(false)
    setShowResult(false)
    setLastUserLine('')
    setLastPts(0)
    setResultAdvances(false)
    setShadowOpen(false)
    setShadowText('')
    setShadowNote(null)
    setShadowDone(false)
    setReviewHeard(false)
    setReviewText('')
    setReviewNote(null)
    setExpression('neutral')
    setSceneError(false)
    setCharError(false)
    // 다음 스텝 이동 시 NPC 즉시 발화 (false → true 토글로 useEffect 트리거)
    if (triggerSpeak) {
      setNpcReady(false)
      setTimeout(() => setNpcReady(true), 0)
    }
  }

  function handleNPCResponseEnd() {
    if (advancedRef.current) return
    advancedRef.current = true
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current)
      fallbackTimerRef.current = null
    }
    setNpcResponse(null)

    if (pendingAdvanceRef.current) {
      goNext(pendingScoreRef.current)
    } else {
      // Stay on same step — reset to main image and re-enable input
      setExpression('neutral')
      if (currentStep) setReaction(reactionForLine(currentStep.npc_line))
      advancedRef.current = false
    }
  }

  function goNext(newScore: number) {
    if (!isLastStep) sfxAdvance()
    // 마지막 스텝이 아니면 다음 스텝 NPC 발화 트리거
    resetStepState(!isLastStep)
    if (isLastStep) {
      recordCompletedScenario(scenario.id)
      clearLocalSession(scenario.id)
      saveProgress(orderedSteps.length, newScore, true)
      router.push(`/result/${scenario.id}?score=${newScore}&steps=${orderedSteps.length}`)
    } else {
      const nextIndex = currentIndex + 1
      setCurrentIndex(nextIndex)
      saveProgress(nextIndex, newScore, false)
    }
  }

  async function handleSubmit(userInput: string) {
    recordSpokenSentence()
    setLoading(true)
    const waiting = reactionForWaiting()
    setReaction(waiting)
    setExpression(waiting.expression)
    advancedRef.current = false
    const nextAttempt = attempt + 1

    try {
      let data: {
        goalAchieved?: boolean
        score?: number
        feedback?: string | null
        correction?: string | null
        naturalExpression?: string | null
        npcResponse?: string | null
        advanceToNext?: boolean
        partialPass?: boolean
        isKoreanInput?: boolean
      } | null = null
      let usedLocalScore = false
      try {
        const res = await fetchWithTimeout('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userInput,
            conversationHistory: convHistory,
            stepId: currentStep.id,
            scenarioId: scenario.id,
            expectedKeywords: currentStep.expected_keywords,
            hintTemplate: currentStep.hint_template,
            naturalExpression: currentStep.natural_expression,
            npcName: scenario.npc_name,
            scenarioLocation: scenario.location,
            attempt: nextAttempt,
            maxAttempts: MAX_ATTEMPTS,
            difficulty,
            reviewTarget: isReviewStep && reviewPhase === 'speak' ? reviewTarget : null,
          }),
        }, 8000)
        if (res.ok) data = await res.json()
      } catch {
        data = null
      }
      if (!data) {
        const local = evaluateLocally({
          userInput,
          expectedKeywords: currentStep.expected_keywords,
          hintTemplate: currentStep.hint_template,
          npcName: scenario.npc_name,
          attempt: nextAttempt,
          maxAttempts: MAX_ATTEMPTS,
          difficulty,
          preferredNatural: currentStep.natural_expression,
          npcLine: currentNpcLine,
        })
        data = local
        usedLocalScore = true
      }
      const reviewSpeak = isReviewStep && reviewPhase === 'speak'
      const recall = reviewSpeak && reviewTarget ? compareSpeech(userInput, reviewTarget) : null
      const recalled = !recall || recall.ok
      const achieved = Boolean(data.goalAchieved) && recalled
      const aiScore = achieved ? (data.score ?? 0) : Math.min(data.score ?? 0, 20)
      const pts = aiScoreToGamePts(aiScore, achieved)

      // Korean input: don't count as attempt, don't add to score
      if (data.isKoreanInput) {
        setLastFeedback(data.feedback ?? null)
        setLastCorrection(data.correction ?? null)
        setLastGoalAchieved(false)
        setLastScore(0)
        setReaction(reactionForAnswer({ goalAchieved: false, score: 0, userInput }))
        setExpression('thinking')
        if (data.npcResponse) {
          pendingAdvanceRef.current = false
          setNpcResponse(data.npcResponse)
          fallbackTimerRef.current = setTimeout(() => {
            fallbackTimerRef.current = null
            if (!advancedRef.current) {
              advancedRef.current = true
              setNpcResponse(null)
              advancedRef.current = false
            }
          }, 6000)
        }
        setLoading(false)
        return
      }

      if (attempt === 0 && !isReviewStep) recordFirstAttempt(achieved)
      const newScore = score + pts
      setScore(newScore)
      pendingScoreRef.current = newScore
      const nextReaction = reactionForAnswer({
        goalAchieved: achieved,
        score: aiScore,
        feedback: recalled ? (data.feedback ?? null) : (recall?.message ?? data.feedback ?? null),
        userInput,
      })
      setReaction(nextReaction)
      setExpression(nextReaction.expression)
      const scoredFeedback = recalled ? (data.feedback ?? null) : (recall?.message ?? data.feedback ?? null)
      setLastFeedback(usedLocalScore
        ? `${scoredFeedback ? `${scoredFeedback} ` : ''}연결이 불안정해서 기기에서 채점했어요. 대화는 이어서 할 수 있어요.`
        : scoredFeedback)
      setLastCorrection(recalled ? (data.correction ?? null) : (recall?.message ?? data.correction ?? null))
      setLastGoalAchieved(achieved)
      setLastPartialPass(data.partialPass ?? false)
      setLastScore(aiScore)
      setLastNaturalExpression(reviewSpeak && reviewTarget ? reviewTarget : (data.naturalExpression ?? null))
      setAttempt(nextAttempt)
      setLastUserLine(userInput)
      setLastPts(pts)
      const advances = achieved || (Boolean(data.advanceToNext) && !reviewSpeak)
      setResultAdvances(advances)
      setShowResult(true)
      setShadowOpen(!achieved)
      setShadowText('')
      setShadowNote(null)
      setShadowDone(achieved)
      pendingAdvanceRef.current = advances
      if (achieved) {
        // 모범 문장을 본 직후 다시 말한 성공은 아직 기억했다고 보지 않는다.
        // 힌트 없이 말하는 복습 단계에서만 간격을 두고 다음 복습을 잡는다.
        if (isReviewStep) markLocalMistakeMastered(scenario.id, currentStep.id)
      } else {
        saveLocalMistake({
          scenarioId: scenario.id,
          stepId: currentStep.id,
          wrongInput: userInput,
          correctExpression: (reviewSpeak && reviewTarget) ? reviewTarget : (data.naturalExpression ?? currentStep.natural_expression ?? ''),
          context: currentNpcLine,
        })
      }

      // Update conversation history
      setConvHistory(prev => [
        ...prev,
        { role: 'user', content: userInput },
        ...(data.npcResponse ? [{ role: 'npc' as const, content: data.npcResponse }] : []),
      ])

      sfxForScore(aiScore)
    } catch {
      setLastFeedback('채점을 마치지 못했어요. 같은 문장을 다시 보내 주세요.')
      if (currentStep) {
        const lineReaction = reactionForLine(currentStep.npc_line)
        setReaction(lineReaction)
        setExpression(lineReaction.expression)
      }
    }
    setLoading(false)
  }

  return (
    <div className="game-wrap">
      <div className="game-card">

        {/* ── 시나리오 인트로 화면 ── */}
        {showIntro && (
          <div className="absolute inset-0 z-50 flex flex-col">
            {/* 배경: 첫 번째 씬 이미지 */}
            <div className="absolute inset-0">
              {getSceneUrl(scenario.id, 1, 'neutral') && !sceneError ? (
                <>
                  <Image
                    src={getSceneUrl(scenario.id, 1, 'neutral')!}
                    alt={scenario.name}
                    fill
                    className="object-cover object-top"
                    onError={() => setSceneError(true)}
                    sizes="100vw"
                    preload
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.75) 65%, rgba(0,0,0,0.97) 100%)' }} />
                </>
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-b ${fallbackGradient}`} />
              )}
            </div>

            {/* 상단 EXIT */}
            <div className="relative shrink-0 px-5 pt-5">
              <button
                onClick={() => router.push('/dashboard')}
                className="hit-44 flex items-center gap-1.5 text-white/80 hover:text-white transition-colors group"
              >
                <span className="text-sm group-hover:-translate-x-0.5 transition-transform">←</span>
                <span className="text-[11px] font-bold tracking-widest">나가기</span>
              </button>
            </div>

            {/* 여백 (이미지가 보이도록) */}
            <div className="flex-1" />

            {/* 인트로 정보 카드 */}
            <div className="relative shrink-0 px-5 pb-8 space-y-4 animate-fade-in-up" style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}>
              {/* 위치 레이블 */}
              <p className="text-[12px] font-bold tracking-wide" style={{ color: 'rgba(245,158,11,0.78)' }}>
                {SCENARIO_KO[scenario.id]?.location ?? scenario.location}
              </p>

              {/* 시나리오 이름 */}
              <div>
                <h1 className="text-3xl font-black text-white leading-tight" style={{ letterSpacing: '-0.03em' }}>
                  {scenario.thumbnail} {SCENARIO_KO[scenario.id]?.name ?? scenario.name}
                </h1>
                <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>{scenario.name}</p>
                <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,0.78)', lineHeight: '1.6' }}>
                  {NPC_PERSONALITY_KO[scenario.npc_name] ?? scenario.npc_personality}
                </p>
              </div>

              {/* NPC 이름 배지 */}
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span className="text-sm">{NPC_EMOJI[scenario.npc_name] ?? '🧑'}</span>
                <span className="text-xs font-bold text-white/60 tracking-wider uppercase">{scenario.npc_name}</span>
              </div>

              {/* 스텝 수 */}
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.78)' }}>
                총 {orderedSteps.length}단계 대화
                {reviewIds.size > 0 && (
                  <span className="ml-2 text-amber-400/60">🔄 복습 {reviewIds.size}개 포함</span>
                )}
              </p>

              {keyLines.length > 0 && (
                <div className="rounded-2xl px-3 py-2.5 space-y-1.5" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="text-[11px] font-bold" style={{ color: 'rgba(167,243,208,0.9)' }}>이번 상황 핵심 표현</p>
                  {keyLines.map(line => (
                    <div key={line} className="flex items-start gap-2">
                      <p className="flex-1 text-[12px] text-white/85 leading-snug">{line}</p>
                      <button
                        type="button"
                        onClick={() => {
                          void speakEnglish(line, { rate: 0.9, npcName: scenario.npc_name })
                        }}
                        className="hit-44 shrink-0 text-[11px] px-2 py-1 rounded-lg border border-white/15 text-white/85"
                      >
                        듣기
                      </button>
                    </div>
                  ))}
                  <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.78)' }}>듣고 싶지 않으면 바로 시작해도 돼요.</p>
                </div>
              )}

              {resumeStepId && (
                <button
                  type="button"
                  onClick={() => beginPlay(true)}
                  className="w-full py-3 rounded-2xl font-black text-sm"
                  style={{ background: 'rgba(245,158,11,0.16)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.35)' }}
                >
                  이어서 하기
                </button>
              )}

              {/* 시작 버튼 */}
              <button
                onClick={() => beginPlay(false)}
                className="w-full py-4 rounded-2xl font-black text-sm tracking-widest uppercase transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #d97706, #f59e0b)',
                  color: '#000',
                  boxShadow: '0 0 32px rgba(245,158,11,0.35)',
                }}
              >
                {resumeStepId ? '처음부터' : '▶ 시작하기'}
              </button>
            </div>
          </div>
        )}

        {/* ── 배경: 씬 이미지 전체 채움 ── */}
        <div className="absolute inset-0 z-0">
          {showIntro ? (
            <div className="absolute inset-0 bg-black" />
          ) : sceneUrl && !sceneError ? (
            <>
              <Image
                key={sceneUrl}
                src={sceneUrl}
                alt={scenario.npc_name}
                fill
                className="object-cover object-top"
                onError={() => setSceneError(true)}
                sizes="100vw"
                preload
              />
              <div className="absolute inset-x-0 top-0 h-32"
                style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.65), transparent)' }} />
              <div className="absolute inset-x-0 bottom-0 h-2/3"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.97) 30%, rgba(0,0,0,0.6) 65%, transparent 100%)' }} />
            </>
          ) : charUrl && !charError ? (
            <>
              <div className={`absolute inset-0 bg-gradient-to-b ${fallbackGradient}`} />
              <div className="absolute bottom-48 right-0 left-0 flex justify-center">
                <Image
                  src={charUrl}
                  alt={scenario.npc_name}
                  width={200}
                  height={320}
                  className="object-contain drop-shadow-2xl opacity-70"
                  onError={() => setCharError(true)}
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-2/3"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.98) 40%, rgba(0,0,0,0.5) 70%, transparent 100%)' }} />
            </>
          ) : (
            <>
              <div className={`absolute inset-0 bg-gradient-to-b ${fallbackGradient}`} />
              <div className="absolute inset-0 flex items-center justify-center pb-56">
                <span className="text-8xl opacity-15 select-none">{NPC_EMOJI[scenario.npc_name] ?? '🧑'}</span>
              </div>
            </>
          )}
        </div>

        {!showIntro && (
          <NpcPresence
            npcName={scenario.npc_name}
            gesture={reaction.gesture}
            label={reaction.label}
            compact={showResult}
            waiting={loading}
          />
        )}

        {/* ── 상단 HUD ── */}
        {!showIntro && <div className="relative z-10 shrink-0 px-5 pt-5 pb-2">
          <div className="flex items-center justify-between gap-3">

            <button
              onClick={() => router.push('/dashboard')}
              className="hit-44 flex items-center gap-1.5 text-white/80 hover:text-white transition-colors group"
            >
              <span className="text-sm group-hover:-translate-x-0.5 transition-transform">←</span>
              <span className="text-[11px] font-bold tracking-widest">나가기</span>
            </button>

            <div
              className="flex items-center gap-[3px] flex-1 min-w-0 overflow-hidden"
              role="progressbar"
              aria-label="대화 진행"
              aria-valuemin={1}
              aria-valuemax={orderedSteps.length}
              aria-valuenow={currentIndex + 1}
              aria-valuetext={`${currentIndex + 1} / ${orderedSteps.length} 단계`}
            >
              {orderedSteps.map((_, i) => (
                <div
                  key={i}
                  className={`progress-seg ${i < currentIndex ? 'done' : i === currentIndex ? 'active' : ''}`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* 음소거 토글 */}
              <button
                type="button"
                onClick={toggleMute}
                className="hit-44 flex items-center justify-center w-7 h-7 rounded-lg transition-all hover:bg-white/10 active:scale-95"
                style={{ color: muted ? 'rgba(252,165,165,0.95)' : 'rgba(255,255,255,0.82)' }}
                aria-label={muted ? '음소거 해제' : '음소거'}
                aria-pressed={muted}
              >
                {muted ? (
                  // 음소거 아이콘
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                ) : (
                  // 스피커 아이콘
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                  </svg>
                )}
              </button>
              {/* 대화 기록 버튼 */}
              <button
                type="button"
                onClick={() => setShowHistory(true)}
                className="hit-44 relative flex items-center justify-center w-7 h-7 rounded-lg transition-all hover:bg-white/10 active:scale-95"
                style={{ color: convHistory.length > 0 ? 'rgba(251,191,36,0.95)' : 'rgba(255,255,255,0.78)' }}
                aria-label={convHistory.length > 0 ? `대화 기록 ${convHistory.length}` : '대화 기록'}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                {convHistory.length > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-black"
                    style={{ background: 'rgba(245,158,11,0.9)', color: '#000' }}
                    aria-hidden="true"
                  >
                    {convHistory.length}
                  </span>
                )}
              </button>
              {/* 점수 */}
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5" aria-label={`점수 ${score}`}>
                <span className="text-amber-400 text-[11px] leading-none" aria-hidden="true">★</span>
                <span className="text-white/85 text-[11px] font-bold tabular-nums leading-none">{score}</span>
              </div>
            </div>
          </div>

          {reviewIds.has(currentStep?.id) && (
            <div className="mt-3 inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full px-3 py-1">
              <span className="text-amber-400 text-[11px]">🔄</span>
              <span className="text-amber-300/70 text-[11px] font-medium tracking-wide">
                복습 — {reviewPhase === 'listen' ? '먼저 듣기' : reviewPhase === 'shadow' ? '따라 말하기' : '힌트 없이 말하기'}
              </span>
            </div>
          )}
        </div>}

        {/* ── 씬 중앙 공백 ── */}
        {!showIntro && <div className={`flex-1 min-h-0 ${showResult ? 'npc-result-gap' : ''}`} />}

        {/* ── 하단 대화 영역 ── */}
        {!showIntro && <div className="relative z-10 shrink-0 px-4 pb-5 space-y-2" style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}>

          {/* 시도 횟수 도트 — wrong(0~20)이고 아직 retry 가능할 때만 표시 */}
          {attempt > 0 && !npcResponse && !lastGoalAchieved && !showResult && (
            <div className="flex items-center justify-center gap-2" role="status" aria-live="polite">
              {Array.from({ length: MAX_ATTEMPTS }, (_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i < attempt   ? 'bg-red-400/50' :
                    i === attempt ? 'bg-amber-400 animate-pulse scale-110' :
                                    'bg-white/10'
                  }`}
                />
              ))}
              <span className="text-white/80 text-[10px] ml-1 tracking-wide">
                {attempt >= MAX_ATTEMPTS ? '마지막 시도' : `다시 시도 (${MAX_ATTEMPTS - attempt}번 남음)`}
              </span>
            </div>
          )}

          {/* 피드백 패널 — wrong(0~20)일 때만 표시 */}
          {lastFeedback && !npcResponse && !lastGoalAchieved && !showResult && (
            <div className="rounded-xl px-4 py-2.5 space-y-2 animate-fade-in-up" role="alert" style={{
              background: 'rgba(239,68,68,0.07)',
              border: '1px solid rgba(239,68,68,0.2)',
            }}>
              <p className="text-[12px] leading-relaxed text-red-50">
                {lastFeedback}
              </p>
              {lastCorrection && (
                <p className="text-[11px] font-medium text-amber-100">
                  {lastCorrection}
                </p>
              )}
            </div>
          )}

          {/* 힌트 + 넘어가기 — 시도 모두 소진 & 완전 오답일 때 */}
          {attempt >= MAX_ATTEMPTS && !npcResponse && !lastGoalAchieved && !showResult && lastScore === 0 && currentStep.hint_template && (
            <div className="rounded-xl px-4 py-3 space-y-2.5 animate-fade-in-up"
              style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.12)' }}>
              <div className="flex items-start gap-2">
                <span className="text-[13px] opacity-40 shrink-0 mt-0.5">💡</span>
                <p className="text-white/85 text-[13px] leading-relaxed tracking-wide select-none">
                  {currentStep.hint_template}
                </p>
              </div>
              <button
                onClick={() => goNext(score)}
                className="w-full py-2 rounded-lg text-[11px] font-bold tracking-widest uppercase transition-all text-white/85 hover:text-white hover:bg-white/5"
              >
                읽었어요, 다음으로 →
              </button>
            </div>
          )}


          {/* NPC 대화 박스 */}
          {npcResponse ? (
            <NPCDialogue
              npcName={scenario.npc_name}
              line={npcResponse}
              ttsText={npcResponse}
              onTTSEnd={handleNPCResponseEnd}
              autoTranslate={difficulty === 'easy'}
              muted={muted}
              autoSpeak={npcReady}
              difficulty={difficulty}
              reactionLabel={reaction.label}
            />
          ) : (
            <NPCDialogue
              npcName={scenario.npc_name}
              line={currentNpcLine}
              ttsText={currentNpcLine}
              autoTranslate={difficulty === 'easy'}
              muted={muted}
              autoSpeak={npcReady && lineReady}
              difficulty={difficulty}
              showControls={!showResult}
              reactionLabel={reaction.label}
            />
          )}

          {/* 결과 카드 — 질문을 남기고, 다음 대화는 버튼을 눌러야 진행 */}
          {showResult && (
            <div
              ref={resultCardRef}
              tabIndex={-1}
              role="region"
              aria-labelledby="turn-result-heading"
              className={`result-card rounded-2xl px-4 animate-fade-in-up flex flex-col outline-none ${
                !lastGoalAchieved && shadowOpen
                  ? 'result-card-shadow py-2 max-h-[min(70vh,calc(100dvh-8.5rem))]'
                  : 'py-3 max-h-[min(46vh,calc(100dvh-16rem))]'
              }`}
              style={{
                background: 'rgba(12,12,18,0.94)',
                border: '1px solid rgba(245,158,11,0.28)',
              }}
            >
              <p className="sr-only" aria-live="assertive" aria-atomic="true">
                {`결과. ${resultJudgment(lastGoalAchieved, lastScore)}. 내가 한 말 ${lastUserLine}. ${lastFeedback ?? ''}`}
              </p>
              <div ref={resultScrollRef} className={`min-h-0 overflow-y-auto ${!lastGoalAchieved && shadowOpen ? 'space-y-1.5' : 'space-y-2.5'}`}>
              <div className="flex items-center justify-between">
                <span id="turn-result-heading" className="text-[12px] font-bold text-white/70">결과</span>
                <span className="text-[12px] font-black text-amber-300">+{lastPts}점</span>
              </div>
              <div>
                <p className="text-[11px] tracking-wide text-white/80 mb-0.5">내가 한 말</p>
                <p className="text-[14px] text-white/95 leading-relaxed break-words" lang="en">{lastUserLine}</p>
              </div>
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{
                  background: lastGoalAchieved ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.16)',
                  color: lastGoalAchieved ? '#6ee7b7' : '#fca5a5',
                }}
              >
                {resultJudgment(lastGoalAchieved, lastScore)}
              </span>
              {lastGoalAchieved && (lastFeedback?.includes('뜻은 통해요') || lastFeedback?.includes('기기에서 채점했어요')) && (
                <p className="text-[12px] text-amber-100/85 leading-relaxed">{lastFeedback}</p>
              )}
              {!lastGoalAchieved && lastFeedback && (
                <p className="text-[12px] text-amber-100/85 leading-relaxed">{lastFeedback}</p>
              )}
              {lastNaturalExpression && (
                <SpeakCompare said={lastUserLine} target={lastNaturalExpression} muted={muted} compact={!lastGoalAchieved && shadowOpen} />
              )}
              {lastNaturalExpression && (
                <div>
                  <p className="text-[11px] tracking-wide text-white/80 mb-0.5">더 자연스러운 문장</p>
                  <p className="text-[14px] text-white/90 leading-relaxed break-words" lang="en">{lastNaturalExpression}</p>
                  <div className={`flex items-center gap-2 ${!lastGoalAchieved && shadowOpen ? 'mt-1' : 'mt-2'}`}>
                    <button
                      type="button"
                      onClick={() => {
                        if (muted) return
                        void speakEnglish(lastNaturalExpression, { npcName: scenario.npc_name })
                      }}
                      className="hit-44 text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/85"
                    >
                      이 문장 듣기
                    </button>
                    <button
                      type="button"
                      onClick={() => setShadowOpen(open => !open)}
                      className="hit-44 text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/85"
                    >
                      따라 말하기
                    </button>
                  </div>
                  {shadowOpen && (
                    <div className={`${!lastGoalAchieved ? 'mt-1' : 'mt-2'} space-y-1`}>
                      <input
                        value={shadowText}
                        lang="en"
                        aria-label={easierShadow ? '핵심 표현만 따라 적어 보세요' : '모범 문장을 글자로 따라 적어 보세요'}
                        onChange={e => {
                          setShadowText(e.target.value)
                          setShadowNote(null)
                          setShadowDone(false)
                        }}
                        placeholder={easierShadow ? '핵심 표현만 따라 적어 보세요' : '모범 문장을 글자로 따라 적어 보세요'}
                        className="game-input w-full px-3 py-1.5 rounded-lg bg-white/5 text-[13px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const result = compareSpeech(shadowText, shadowTarget ?? lastNaturalExpression)
                          setShadowNote(result.message)
                          setShadowDone(result.ok)
                        }}
                        className="text-[11px] font-bold text-amber-300"
                      >
                        {shadowNote && shadowNote !== '잘 따라 말했어요.' ? '한 번 더 확인' : '확인'}
                      </button>
                      {shadowNote && <p className="text-[11px] text-white/60 leading-relaxed" role="status" aria-live="polite">{shadowNote}</p>}
                      {!lastGoalAchieved && !shadowDone && (
                        <p className="text-[11px] text-amber-100/80 leading-relaxed">{easierShadow ? `두 번 틀렸으니 핵심 표현만 따라 말해 보세요. ${shadowTarget}` : '먼저 모범 문장을 따라 말한 뒤 다시 말해 보세요.'}</p>
                      )}
                    </div>
                  )}
                </div>
              )}
              </div>
              <button
                type="button"
                disabled={!lastGoalAchieved && Boolean(lastNaturalExpression) && !shadowDone}
                onClick={() => {
                  if (resultAdvances) goNext(pendingScoreRef.current)
                  else {
                    setShowResult(false)
                    setExpression(currentStep ? reactionForLine(currentStep.npc_line).expression : 'neutral')
                    if (currentStep) setReaction(reactionForLine(currentStep.npc_line))
                  }
                }}
                className="mt-2.5 w-full min-h-[44px] shrink-0 py-2.5 rounded-xl font-black text-[14px] tracking-wide disabled:opacity-40"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#000',
                }}
              >
                {resultAdvances ? '다음 대화' : '다시 말하기'}
              </button>
            </div>
          )}

          {isReviewStep && !npcResponse && !showResult && reviewPhase !== 'speak' && (
            <div className="rounded-2xl px-4 py-3 space-y-2" style={{ background: 'rgba(12,12,18,0.92)', border: '1px solid rgba(245,158,11,0.22)' }}>
              {reviewPhase === 'listen' && (
                <>
                  <p className="text-[12px] text-white/70">복습 1 · 먼저 들어 보세요</p>
                  <p className="text-[14px] text-emerald-100 leading-relaxed" lang="en">{reviewTarget}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        void speakEnglish(reviewTarget, { rate: 0.75, npcName: scenario.npc_name })
                        setReviewHeard(true)
                      }}
                      className="hit-44 text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/85"
                    >
                      천천히 듣기
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void speakEnglish(reviewTarget, { npcName: scenario.npc_name })
                        setReviewHeard(true)
                      }}
                      className="hit-44 text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/85"
                    >
                      이 문장 듣기
                    </button>
                  </div>
                  <button
                    type="button"
                    disabled={!reviewHeard}
                    onClick={() => setReviewPhase('shadow')}
                    className="w-full py-2 rounded-xl font-black text-[13px] disabled:opacity-30"
                    style={{ background: '#f59e0b', color: '#000' }}
                  >
                    따라 말하기
                  </button>
                </>
              )}
              {reviewPhase === 'shadow' && (
                <>
                  <p className="text-[12px] text-white/70">복습 2 · 따라 말해 보세요</p>
                  <p className="text-[14px] text-emerald-100 leading-relaxed" lang="en">{reviewTarget}</p>
                  <input
                    value={reviewText}
                    lang="en"
                    aria-label="들은 문장을 따라 말해 보세요"
                    onChange={e => { setReviewText(e.target.value); setReviewNote(null) }}
                    placeholder="들은 문장을 따라 말해 보세요"
                    className="game-input w-full px-3 py-2 rounded-lg bg-white/5 text-[13px]"
                  />
                  {reviewNote && <p className="text-[11px] text-amber-100/80 leading-relaxed" role="alert">{reviewNote}</p>}
                  <button
                    type="button"
                    onClick={() => {
                      const result = compareSpeech(reviewText, reviewTarget)
                      setReviewNote(result.message)
                      if (result.ok) {
                        setReviewPhase('speak')
                        setReviewText('')
                        setReviewNote(null)
                      }
                    }}
                    className="w-full py-2 rounded-xl font-black text-[13px]"
                    style={{ background: '#f59e0b', color: '#000' }}
                  >
                    {reviewNote && reviewNote !== '잘 따라 말했어요.' ? '한 번 더 확인' : '확인'}
                  </button>
                </>
              )}
            </div>
          )}

          {/* 유저 입력 */}
          {!npcResponse && !showResult && (!isReviewStep || reviewPhase === 'speak') && (
            <UserInput
              key={`${currentStep.id}-${reviewPhase}`}
              hintTemplate={isReviewStep ? null : currentStep.hint_template}
              onSubmit={handleSubmit}
              loading={loading}
              disabled={loading}
              characterName={characterName}
              avatarEmoji={avatarEmoji}
              modelSentence={!isReviewStep && difficulty === 'easy' ? (currentStep.natural_expression ?? currentStep.hint_template) : null}
              difficulty={isReviewStep ? 'hard' : difficulty}
              onHintOpen={() => {
                recordHintUse()
                const hintReaction = reactionForHint()
                setReaction(hintReaction)
                setExpression(hintReaction.expression)
              }}
            />
          )}
        </div>}

        {/* ── 대화 히스토리 패널 ── */}
        {showHistory && (
          <HistoryPanel
            history={convHistory}
            npcName={scenario.npc_name}
            onClose={() => setShowHistory(false)}
          />
        )}

        {/* ── 인게임 튜토리얼 오버레이 (첫 게임만) ── */}
        {showTutorial && (
          <GameTutorial
            onDone={() => {
              localStorage.setItem('sq_tutorial_done', '1')
              setShowTutorial(false)
            }}
          />
        )}

      </div>
    </div>
  )
}
