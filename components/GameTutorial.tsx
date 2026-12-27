'use client'

import { useState } from 'react'

type Props = {
  onDone: () => void
}

type Step = {
  title: string
  body: string
}

const TUTORIAL_STEPS: Step[] = [
  {
    title: '진행 바 & 점수',
    body: '위쪽 점 하나가 대화 한 단계입니다. 오른쪽 별 숫자가 지금 점수입니다.',
  },
  {
    title: 'NPC가 먼저 말해요',
    body: '영어로 말을 걸어와요. 잘 읽고 대화 상황을 파악하세요.',
  },
  {
    title: '목표 키워드',
    body: '이 표현들을 포함해서 대답하면 높은 점수를 받아요. 참고만 해도 OK!',
  },
  {
    title: '영어로 입력하고 전송!',
    body: '입력창에 영어로 타이핑한 뒤 SEND를 누르세요. 채점 결과를 보고 다음으로 넘어가요.',
  },
]

export default function GameTutorial({ onDone }: Props) {
  const [step, setStep] = useState(0)
  const current = TUTORIAL_STEPS[step]
  const isLast = step === TUTORIAL_STEPS.length - 1

  function next() {
    if (isLast) onDone()
    else setStep(s => s + 1)
  }

  return (
    <div className="absolute inset-0 z-40 pointer-events-none">
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.28)' }}
      />

      {/* 얼굴 아래, 대사창 위에 작은 안내 카드 */}
      <div
        className="absolute pointer-events-auto animate-fade-in-up"
        style={{
          left: '16px',
          right: '16px',
          bottom: '268px',
          zIndex: 3,
        }}
      >
        <div
          className="rounded-2xl px-4 py-3"
          style={{
            background: 'linear-gradient(135deg, rgba(20,20,28,0.96), rgba(12,12,18,0.96))',
            border: '1px solid rgba(245,158,11,0.28)',
            boxShadow: '0 8px 28px rgba(0,0,0,0.55)',
          }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold tracking-[0.18em] uppercase" style={{ color: 'rgba(245,158,11,0.7)' }}>
              튜토리얼 {step + 1} / {TUTORIAL_STEPS.length}
            </span>
            <button
              onClick={onDone}
              className="text-white/35 hover:text-white/70 text-[10px] tracking-widest uppercase transition-colors"
            >
              건너뛰기
            </button>
          </div>

          <p className="text-white font-black text-[14px] mb-1" style={{ letterSpacing: '-0.02em' }}>
            {current.title}
          </p>
          <p className="text-white/75 text-[12px] leading-[1.55]" style={{ wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
            {current.body}
          </p>

          <div className="flex items-center justify-between gap-3 mt-2.5">
            <div className="flex items-center gap-1.5">
              {TUTORIAL_STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all duration-300 ${
                    i === step ? 'w-4 h-1.5 bg-amber-400' : 'w-1.5 h-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="px-4 py-1.5 rounded-xl font-black text-[12px] tracking-wide transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: '#000',
              }}
            >
              {isLast ? '시작' : '다음 →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
