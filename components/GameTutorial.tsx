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
    title: '먼저 들어요',
    body: 'NPC가 영어로 말합니다. 다시 듣기와 속도로 문장을 여러 번 들어 보세요.',
  },
  {
    title: '영어로 답해요',
    body: '들은 질문에 영어로 답하세요. 쉬운 모드에서는 따라 말할 문장이 보이고, 힌트는 필요할 때만 여세요.',
  },
  {
    title: '결과 카드로 고쳐요',
    body: '내가 한 말과 더 자연스러운 문장을 비교하세요. 자연스러운 문장은 내가 고른 답을 바꾸지 않습니다.',
  },
  {
    title: '듣고 따라 말해요',
    body: '결과 카드에서 자연스러운 문장을 듣고 따라 말한 뒤, 다음 대화로 넘어가세요. 틀린 표현은 다음에 다시 나옵니다.',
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
              className="hit-44 text-white/80 hover:text-white text-[10px] tracking-widest uppercase transition-colors"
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
              className="hit-44 px-4 py-1.5 rounded-xl font-black text-[12px] tracking-wide transition-all hover:scale-[1.02] active:scale-[0.98]"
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
