'use client'

import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getLevelInfo, calculateXP } from '@/lib/levels'
import OnboardingModal from '@/components/OnboardingModal'
import ActivityCalendar from '@/components/ActivityCalendar'
import { getStaticSteps, SCENARIO_KO, type Scenario, type UserProgress, type UserMistake } from '@/lib/scenarios/data'
import { getSceneUrl } from '@/lib/assets'
import type { User } from '@supabase/supabase-js'
import { hasSupabaseConfig } from '@/lib/config'
import { readLocalProgress } from '@/lib/local-progress'
import { readMasteredLocalMistakes, readReviewQueue } from '@/lib/local-mistakes'
import { nameInitial, readHideEnglish, writeHideEnglish } from '@/lib/hide-english'
import { emptyDaily, pickTodayScenario, readLocalDaily, type LocalDaily } from '@/lib/local-daily'
import { clearAppCache } from '@/lib/clear-app-cache'
const ReviewDrill = dynamic(() => import('@/components/ReviewDrill'))

type Props = {
  user: User
  characterName: string
  avatarEmoji: string
  difficulty: string
  ttsAutoplay: boolean
  hintEnabled: boolean
  scenarios: Scenario[]
  progress: UserProgress[]
  unmastered: UserMistake[]
  mastered: UserMistake[]
  localPlay?: boolean
}

const DIFFICULTIES = [
  { key: 'easy',   label: '쉬움',   desc: '정답이 보임 · 따라 말하기',  color: '#4ade80', bg: 'rgba(74,222,128,0.12)',  border: 'rgba(74,222,128,0.35)'  },
  { key: 'normal', label: '보통',   desc: '힌트·번역 사용 가능',         color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  border: 'rgba(245,158,11,0.35)'  },
  { key: 'hard',   label: '어려움', desc: '도움 없이 혼자 해결',          color: '#f87171', bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.35)' },
]


// Accent colors match .dialogue-nameplate-* in globals.css
const NPC_CARD_THEME: Record<string, { bg: string; border: string; accent: string }> = {
  SARAH: { bg: 'rgba(234,88,12,0.08)',   border: 'rgba(234,88,12,0.22)',   accent: '#ea580c' },
  MIKE:  { bg: 'rgba(37,99,235,0.08)',   border: 'rgba(37,99,235,0.22)',   accent: '#2563eb' },
  EMMA:  { bg: 'rgba(124,58,237,0.08)',  border: 'rgba(124,58,237,0.22)',  accent: '#7c3aed' },
  LUCY:  { bg: 'rgba(180,83,9,0.08)',    border: 'rgba(180,83,9,0.22)',    accent: '#b45309' },
  JAMES: { bg: 'rgba(133,77,14,0.08)',   border: 'rgba(133,77,14,0.22)',   accent: '#854d0e' },
  KATE:  { bg: 'rgba(190,24,93,0.08)',   border: 'rgba(190,24,93,0.22)',   accent: '#be185d' },
  CHEN:  { bg: 'rgba(15,118,110,0.08)',  border: 'rgba(15,118,110,0.22)',  accent: '#0f766e' },
}

export default function DashboardClient({ user, characterName: initialCharacterName, avatarEmoji: initialAvatarEmoji, difficulty: initialDifficulty, ttsAutoplay: initialTts, hintEnabled: initialHint, scenarios, progress, unmastered, mastered, localPlay = false }: Props) {
  void user
  const router = useRouter()
  const remotePlay = !localPlay && hasSupabaseConfig()

  const [showOnboarding, setShowOnboarding] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [streak, setStreak] = useState(0)
  const [activeDates, setActiveDates] = useState<string[]>([])
  const [localProgress, setLocalProgress] = useState<UserProgress[]>(progress)
  const [localMistakes, setLocalMistakes] = useState<UserMistake[]>([])
  const [localMastered, setLocalMastered] = useState<UserMistake[]>([])
  // 첫 화면부터 오늘 학습 칸 높이를 잡아 두어, 나중에 칸이 생기며 목록이 밀리지 않게 한다.
  const [daily, setDaily] = useState<LocalDaily>(() => emptyDaily())
  const [drillOpen, setDrillOpen] = useState(false)

  // Settings state (mirrors profile)
  const [characterName, setCharacterName] = useState(initialCharacterName)
  const [hideEnglish, setHideEnglish] = useState(false)
  void initialAvatarEmoji
  const [difficulty, setDifficulty] = useState(initialDifficulty)
  const [ttsAutoplay, setTtsAutoplay] = useState(initialTts)
  const [hintEnabled, setHintEnabled] = useState(initialHint)
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState(initialCharacterName)
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  useEffect(() => {
    // Client-only onboarding flag — must not run during SSR
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!localStorage.getItem('sq_onboarded')) setShowOnboarding(true)
    if (localPlay) setLocalProgress(readLocalProgress())
    setLocalMistakes(readReviewQueue())
    setDaily(readLocalDaily())
    if (localPlay) {
      setLocalMastered(readMasteredLocalMistakes())
      setStreak(readLocalDaily().streak)
      setActiveDates(readLocalDaily().activityDates)
    }
    setHideEnglish(readHideEnglish())
  }, [localPlay])

  useEffect(() => {
    // streak 기록 + activity 날짜 병렬 로드
    Promise.all([
      fetch('/api/streak', { method: 'POST' }).then(r => r.json()),
      fetch('/api/activity').then(r => r.json()),
    ]).then(([streakData, activityData]) => {
      if (localPlay) return
      setStreak(streakData.streak ?? 0)
      setActiveDates(activityData.dates ?? [])
    }).catch(() => {})
  }, [localPlay])

  function closeOnboarding() {
    localStorage.setItem('sq_onboarded', '1')
    setShowOnboarding(false)
  }

  async function saveProfile(patch: Record<string, unknown>) {
    setSaving(true)
    if (remotePlay) {
      const { createClient } = await import('@/lib/supabase/client')
      const supabase = createClient()
      await supabase.from('profiles').update(patch).eq('id', (await supabase.auth.getUser()).data.user!.id)
    }
    setSaving(false)
    setSaveMsg('저장됨')
    setTimeout(() => setSaveMsg(''), 1800)
  }

  async function handleNameSave() {
    const trimmed = nameInput.trim()
    if (!trimmed || trimmed.length < 2) return
    setCharacterName(trimmed)
    setEditingName(false)
    await saveProfile({ character_name: trimmed })
    router.refresh()
  }


  async function handleDifficultyChange(d: string) {
    setDifficulty(d)
    await saveProfile({ difficulty: d })
  }

  async function handleToggle(key: 'tts_autoplay' | 'hint_enabled', val: boolean) {
    if (key === 'tts_autoplay') setTtsAutoplay(val)
    else setHintEnabled(val)
    await saveProfile({ [key]: val })
  }

  async function signOut() {
    if (remotePlay) {
      const { createClient } = await import('@/lib/supabase/client')
      await createClient().auth.signOut()
    }
    await clearAppCache()
    router.push('/')
    router.refresh()
  }

  const visibleProgress = localPlay ? localProgress : progress
  const progressMap = Object.fromEntries(visibleProgress.map(p => [p.scenario_id, p]))
  const reviewMistakes = (() => {
    const merged = new Map<string, UserMistake>()
    if (!localPlay) {
      for (const item of unmastered) merged.set(`${item.scenario_id}:${item.step_id}`, item)
    }
    for (const item of localMistakes) merged.set(`${item.scenario_id}:${item.step_id}`, item)
    return [...merged.values()]
  })()
  const mistakeCountByScenario = reviewMistakes.reduce<Record<string, number>>((acc, m) => {
    acc[m.scenario_id] = (acc[m.scenario_id] ?? 0) + 1
    return acc
  }, {})

  const visibleMastered = localPlay ? localMastered : mastered
  const totalScore = visibleProgress.reduce((sum, p) => sum + (p.total_score ?? 0), 0)
  const completedCount = visibleProgress.filter(p => !!p.completed_at).length
  const xp = calculateXP(totalScore, visibleMastered.length, completedCount)
  const levelInfo = getLevelInfo(xp)

  const hasReviewItems = reviewMistakes.length > 0

  const thisMonth = new Date().toISOString().slice(0, 7)
  const masteredThisMonth = visibleMastered.filter(m => m.mastered_at?.startsWith(thisMonth)).length
  const top3Mistakes = [...reviewMistakes]
    .sort((a, b) => b.mistake_count - a.mistake_count)
    .slice(0, 3)

  return (
    <div className="game-wrap bg-gray-950">
      <div className="game-card bg-gray-950 relative">
        {showOnboarding && <OnboardingModal onClose={closeOnboarding} />}

        {/* Header */}
        <header
          className="shrink-0 border-b px-5 py-3 flex items-center justify-between z-10"
          style={{
            borderColor: 'rgba(255,255,255,0.06)',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(10,10,15,0.95))',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">✈️</span>
            <span className="font-black text-white tracking-widest text-sm uppercase">Travel Quest</span>
          </div>
          <div className="flex items-center gap-3">
            {streak >= 2 && (
              <div
                className="flex items-center gap-1 rounded-full px-2.5 py-1"
                style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}
              >
                <span className="text-sm leading-none">🔥</span>
                <span className="text-[11px] font-black" style={{ color: '#fb923c' }}>{streak}일</span>
              </div>
            )}

            {/* Character card with level badge */}
            <Link
              href="/profile"
              className="hit-44 flex items-center gap-2 rounded-xl pl-2 pr-3 py-1.5 transition-all hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(245,158,11,0.03))',
                border: '1px solid rgba(245,158,11,0.2)',
              }}
            >
              <div className="relative">
                <span className="text-sm font-black leading-none">{nameInitial(characterName)}</span>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-4 h-4 flex items-center justify-center rounded-full font-black leading-none"
                  style={{ background: '#f59e0b', color: '#000', fontSize: '9px' }}
                >
                  {levelInfo.level}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold leading-none" style={{ color: 'rgba(255,255,255,0.82)' }}>{characterName}</p>
                <p className="text-[10px] leading-none mt-0.5" style={{ color: 'rgba(251,191,36,0.95)' }}>{levelInfo.title}</p>
              </div>
            </Link>

            {/* 설정 버튼 */}
            <button
              onClick={() => setShowSettings(true)}
              className="hit-44 w-8 h-8 flex items-center justify-center rounded-xl transition-all hover:scale-105"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              title="설정"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.86)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
            </button>
          </div>
        </header>

        {/* ════ 설정 바텀시트 ════ */}
        {showSettings && (
          <div
            className="absolute inset-0 z-50 flex flex-col justify-end"
            style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
            onClick={e => { if (e.target === e.currentTarget) setShowSettings(false) }}
          >
            <div
              className="rounded-t-3xl flex flex-col animate-fade-in-up"
              style={{
                background: 'linear-gradient(to bottom, #111318, #0d0f14)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderBottom: 'none',
                maxHeight: '88vh',
              }}
            >
              {/* 핸들 + 헤더 */}
              <div className="shrink-0 px-5 pt-4 pb-3 flex items-center justify-between border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                    </svg>
                  </div>
                  <span className="font-black text-white text-sm tracking-wide">설정</span>
                </div>
                <div className="flex items-center gap-3">
                  {saveMsg && <span className="text-[11px] font-bold" style={{ color: '#4ade80' }}>{saveMsg}</span>}
                  <button
                    onClick={() => setShowSettings(false)}
                    className="hit-44 w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
                    style={{ color: 'rgba(255,255,255,0.82)' }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* 스크롤 영역 */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

                {/* ── 캐릭터 ── */}
                <section>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] mb-3" style={{ color: 'rgba(255,255,255,0.78)' }}>캐릭터</p>

                  {/* 아바타 + 이름 */}
                  <div className="flex items-center gap-3 mb-3">
                    {editingName ? (
                      <div className="flex items-center gap-2 flex-1">
                        <input
                          autoFocus
                          maxLength={16}
                          value={nameInput}
                          onChange={e => setNameInput(e.target.value)}
                          onKeyDown={e => { if (e.key === 'Enter') handleNameSave(); if (e.key === 'Escape') setEditingName(false) }}
                          className="flex-1 rounded-xl px-3 py-2 text-white text-sm font-bold focus:outline-none"
                          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}
                        />
                        <button onClick={handleNameSave} disabled={saving} className="text-xs font-bold px-3 py-2 rounded-lg" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>저장</button>
                        <button onClick={() => setEditingName(false)} className="text-xs text-gray-600 hover:text-gray-400 px-2">취소</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 flex-1">
                        <span className="font-bold text-white text-sm">{characterName}</span>
                        <button onClick={() => { setNameInput(characterName); setEditingName(true) }} className="hit-44 text-slate-200 hover:text-amber-400 transition-colors text-xs">✎</button>
                      </div>
                    )}
                  </div>

                </section>

                {/* ── 난이도 ── */}
                <section>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] mb-3" style={{ color: 'rgba(255,255,255,0.78)' }}>게임 난이도</p>
                  <div className="flex gap-2">
                    {DIFFICULTIES.map(d => (
                      <button
                        key={d.key}
                        onClick={() => handleDifficultyChange(d.key)}
                        disabled={saving}
                        className="flex-1 py-3 rounded-2xl text-center transition-all"
                        style={{
                          background: difficulty === d.key ? d.bg : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${difficulty === d.key ? d.border : 'rgba(255,255,255,0.07)'}`,
                        }}
                      >
                        <p className="text-xs font-black" style={{ color: difficulty === d.key ? d.color : 'rgba(255,255,255,0.78)' }}>
                          {d.label}
                        </p>
                        <p className="text-[9px] mt-0.5" style={{ color: difficulty === d.key ? d.color : 'rgba(255,255,255,0.72)' }}>
                          {d.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>

                {/* ── 게임 설정 ── */}
                <section>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] mb-1" style={{ color: 'rgba(255,255,255,0.78)' }}>게임 설정</p>
                  <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                    {[
                      {
                        key: 'tts_autoplay' as const,
                        label: 'TTS 자동 재생',
                        desc: 'NPC 대사 타이핑 완료 시 자동 음성',
                        value: ttsAutoplay,
                      },
                      {
                        key: 'hint_enabled' as const,
                        label: '힌트 표시',
                        desc: '게임 중 힌트 보기 버튼 표시',
                        value: hintEnabled,
                      },
                    ].map((s, i) => (
                      <div
                        key={s.key}
                        className="flex items-center justify-between px-4 py-3.5"
                        style={{
                          borderTop: i > 0 ? '1px solid rgba(255,255,255,0.05)' : undefined,
                          background: 'rgba(255,255,255,0.02)',
                        }}
                      >
                        <div>
                          <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{s.label}</p>
                          <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.78)' }}>{s.desc}</p>
                        </div>
                        <button
                          onClick={() => handleToggle(s.key, !s.value)}
                          disabled={saving}
                          className="hit-44 relative shrink-0 ml-4 transition-all"
                          style={{
                            width: '44px', height: '24px',
                            borderRadius: '12px',
                            background: s.value ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                          }}
                        >
                          <div
                            className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                            style={{ left: s.value ? '22px' : '2px' }}
                          />
                        </button>
                      </div>
                    ))}
                    <div
                      className="flex items-center justify-between px-4 py-3.5"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}
                    >
                      <div>
                        <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>영어 자막 숨기기</p>
                        <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.78)' }}>먼저 듣고, 영어 문장은 나중에 보기</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = !hideEnglish
                          setHideEnglish(next)
                          writeHideEnglish(next)
                        }}
                        className="hit-44 relative shrink-0 ml-4 transition-all"
                        style={{
                          width: '44px', height: '24px',
                          borderRadius: '12px',
                          background: hideEnglish ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                        }}
                        aria-pressed={hideEnglish}
                      >
                        <div
                          className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                          style={{ left: hideEnglish ? '22px' : '2px' }}
                        />
                      </button>
                    </div>
                  </div>
                </section>

                {/* ── 계정 ── */}
                <section className="pb-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] mb-3" style={{ color: 'rgba(255,255,255,0.78)' }}>계정</p>
                  <div className="flex gap-2">
                    <Link
                      href="/profile"
                      onClick={() => setShowSettings(false)}
                      className="flex-1 py-3 rounded-2xl text-center text-xs font-bold transition-all"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.86)' }}
                    >
                      마이페이지 →
                    </Link>
                    <button
                      onClick={signOut}
                      className="flex-1 py-3 rounded-2xl text-center text-xs font-bold transition-all"
                      style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', color: 'rgba(252,165,165,0.95)' }}
                    >
                      로그아웃
                    </button>
                  </div>
                  <div className="flex gap-3 mt-3 justify-center">
                    <Link href="/privacy" className="hit-44 text-[11px]" style={{ color: 'rgba(255,255,255,0.82)' }}>개인정보처리방침</Link>
                    <Link href="/terms" className="hit-44 text-[11px]" style={{ color: 'rgba(255,255,255,0.82)' }}>이용약관</Link>
                  </div>
                </section>

              </div>
            </div>
          </div>
        )}

        <main className="flex-1 min-h-0 overflow-y-auto px-5 py-5">
          {daily && (
            <div className="rounded-2xl p-4 mb-4 min-h-[102px]" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <p className="text-[11px] font-bold" style={{ color: 'rgba(251,191,36,0.8)' }}>오늘의 학습</p>
              <p className="text-sm text-white/85 mt-1">
                연속 {Math.max(daily.streak, streak)}일 · 오늘 말한 문장 {daily.sentences}개 · 완료 {daily.completedScenarioIds.length}개
              </p>
              {reviewMistakes.length > 0 && (
                <p className="text-[12px] mt-1" style={{ color: 'rgba(251,191,36,0.78)' }}>
                  오늘 다시 말할 문장 {reviewMistakes.length}개
                </p>
              )}
              {(() => {
                const completedIds = new Set([
                  ...daily.completedScenarioIds,
                  ...visibleProgress.filter(item => item.completed_at).map(item => item.scenario_id),
                ])
                const reviewScenarioIds = new Set(reviewMistakes.map(item => item.scenario_id))
                const today = pickTodayScenario(scenarios, completedIds, reviewScenarioIds)
                if (!today) return null
                const ko = SCENARIO_KO[today.id]
                return (
                  <Link href={`/scenario/${today.id}`} className="hit-44 mt-2 inline-flex text-[13px] font-bold" style={{ color: '#fbbf24' }}>
                    오늘의 추천: {ko?.name ?? today.name} →
                  </Link>
                )
              })()}
            </div>
          )}

          {/* Review Alert */}
          {hasReviewItems && (
            <div
              className="rounded-2xl p-4 mb-4 animate-fade-in-up"
              style={{ background: 'rgba(120,53,15,0.2)', border: '1px solid rgba(245,158,11,0.25)' }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🔄</span>
                <div className="flex-1">
                  <p className="text-sm font-bold" style={{ color: '#fcd34d' }}>복습할 표현이 있어요!</p>
                  <p className="text-xs" style={{ color: 'rgba(253,230,138,0.95)' }}>
                    다시 말할 표현 <strong style={{ color: '#fcd34d' }}>{reviewMistakes.length}개</strong>를 듣고 따라 말한 뒤, 힌트 없이 말해 보세요
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrillOpen(true)}
                className="hit-44 mt-3 w-full py-2.5 rounded-xl font-black text-[13px]"
                style={{ background: 'rgba(245,158,11,0.18)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)' }}
              >
                복습 시작
              </button>
            </div>
          )}

          <h1 className="text-xl font-black text-white mb-1" style={{ letterSpacing: '-0.03em' }}>
            상황 선택
          </h1>
          <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.78)' }}>처음이면 맨 위 상황부터 눌러 보세요</p>

          {/* Scenario cards — NPC-themed with CLEAR glow */}
          <div className="space-y-2">
            {scenarios.map((scenario, index) => {
              const prog = progressMap[scenario.id]
              const reviewCount = mistakeCountByScenario[scenario.id] ?? 0
              const isCompleted = !!prog?.completed_at
              const stepsCompleted = prog?.steps_completed ?? 0
              const statusLabel = isCompleted ? '완료' : stepsCompleted > 0 ? '진행 중' : '시작 전'
              const statusStyle = isCompleted
                ? { background: 'rgba(16,185,129,0.16)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,0.35)' }
                : stepsCompleted > 0
                  ? { background: 'rgba(245,158,11,0.16)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.35)' }
                  : { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.62)', border: '1px solid rgba(255,255,255,0.1)' }
              const ko = SCENARIO_KO[scenario.id]
              const theme = NPC_CARD_THEME[scenario.npc_name] ?? {
                bg: 'rgba(255,255,255,0.02)', border: 'rgba(255,255,255,0.08)', accent: '#6b7280',
              }

              return (
                <Link
                  key={scenario.id}
                  href={`/scenario/${scenario.id}`}
                  className={`block min-h-[72px] rounded-2xl px-4 py-3 transition-all group relative overflow-hidden ${isCompleted ? 'animate-clear-glow' : ''}`}
                  style={{
                    background: `radial-gradient(ellipse at 0% 50%, ${theme.bg} 0%, transparent 65%), rgba(17,24,39,0.9)`,
                    border: `1px solid ${isCompleted ? 'rgba(245,158,11,0.4)' : theme.border}`,
                  }}
                >
                  {/* Left NPC accent bar */}
                  <div
                    className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                    style={{ background: theme.accent, opacity: isCompleted ? 1 : 0.65 }}
                  />

                  <div className="flex items-center gap-3 pl-2">
                    {getSceneUrl(scenario.id, 1, 'neutral') ? (
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/10">
                        <Image
                          src={getSceneUrl(scenario.id, 1, 'neutral')!}
                          alt=""
                          width={56}
                          height={56}
                          sizes="56px"
                          loading={index < 4 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="text-3xl">{scenario.thumbnail}</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <h2 className="font-bold leading-snug group-hover:text-amber-300 transition-colors" style={{ color: 'rgba(255,255,255,0.94)' }}>
                          {ko?.name ?? scenario.name}
                        </h2>
                        <span className="text-[11px] leading-snug break-words" style={{ color: 'rgba(255,255,255,0.78)' }}>{scenario.name}</span>
                        {reviewCount > 0 && (
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(120,53,15,0.3)', color: '#fbbf24', border: '1px solid rgba(180,83,9,0.4)' }}
                          >
                            🔄 {reviewCount}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>{ko?.location ?? scenario.location}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap" style={statusStyle}>
                        {statusLabel}
                      </span>
                      <span className="text-lg group-hover:text-amber-400 transition-colors" style={{ color: 'rgba(251,191,36,0.85)' }}>
                        ▶
                      </span>
                    </div>
                  </div>

                  {stepsCompleted > 0 && !isCompleted && (
                    <div className="mt-3 pl-2">
                      <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${Math.min(100, (stepsCompleted / Math.max(getStaticSteps(scenario.id).length, 1)) * 100)}%`, background: theme.accent, opacity: 0.75 }}
                        />
                      </div>
                    </div>
                  )}
                </Link>
              )
            })}
          </div>

          {/* XP / Level card */}
          <Link
            href="/profile"
            className="block rounded-2xl p-4 mt-6 mb-4 transition-colors"
            style={{ background: 'rgba(17,24,39,0.7)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-sm font-bold text-white">{levelInfo.emoji} {levelInfo.title}</span>
              <span className="text-xs font-bold" style={{ color: '#f59e0b' }}>Lv.{levelInfo.level}</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${levelInfo.progress}%`,
                  background: 'linear-gradient(90deg, #d97706, #f59e0b, #fbbf24)',
                  boxShadow: '0 0 8px rgba(245,158,11,0.5)',
                }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-xs" style={{ color: 'rgba(226,232,240,0.9)' }}>{xp.toLocaleString()} XP</span>
              <span className="text-xs font-bold" style={{ color: 'rgba(251,191,36,0.95)' }}>{levelInfo.progress}% · 마이페이지 →</span>
            </div>
          </Link>

          {/* 출석 달력 */}
          <ActivityCalendar activeDates={activeDates} streak={streak} />

          {/* 학습 통계 */}
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            <div className="rounded-2xl px-4 py-3.5"
              style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'rgba(226,232,240,0.9)' }}>이번 달 마스터</p>
              <p className="text-2xl font-black text-white leading-none">
                {masteredThisMonth}<span className="text-sm font-normal ml-1" style={{ color: 'rgba(226,232,240,0.9)' }}>개</span>
              </p>
              <p className="text-[10px] mt-1" style={{ color: 'rgba(226,232,240,0.82)' }}>표현 습득 완료</p>
            </div>
            <div className="rounded-2xl px-4 py-3.5"
              style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'rgba(226,232,240,0.9)' }}>전체 마스터</p>
              <p className="text-2xl font-black text-white leading-none">
                {visibleMastered.length}<span className="text-sm font-normal ml-1" style={{ color: 'rgba(226,232,240,0.9)' }}>개</span>
              </p>
              <p className="text-[10px] mt-1" style={{ color: 'rgba(226,232,240,0.82)' }}>누적 표현 수</p>
            </div>
          </div>

          {/* TOP 3 오답 */}
          {top3Mistakes.length > 0 && (
            <div className="rounded-2xl p-4 mb-5"
              style={{ background: 'rgba(17,24,39,0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: 'rgba(226,232,240,0.9)' }}>
                📊 많이 틀린 표현 TOP {top3Mistakes.length}
              </p>
              <div className="space-y-2">
                {top3Mistakes.map((m, i) => (
                  <div key={m.id} className="flex items-center gap-3">
                    <span className="text-[10px] font-black w-4 shrink-0" style={{ color: 'rgba(226,232,240,0.88)' }}>{i + 1}</span>
                    <p className="text-xs flex-1 min-w-0 break-words leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>{m.correct_expression || m.wrong_input}</p>
                    <span className="text-[10px] font-bold shrink-0" style={{ color: 'rgba(252,165,165,0.95)' }}>{m.mistake_count}회</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
        {drillOpen && (
          <ReviewDrill
            items={reviewMistakes}
            onClose={() => {
              setDrillOpen(false)
              setLocalMistakes(readReviewQueue())
            }}
            onMastered={() => {
              setLocalMistakes(readReviewQueue())
            }}
          />
        )}
      </div>
    </div>
  )
}
