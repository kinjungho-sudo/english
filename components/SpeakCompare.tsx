'use client'

import { keyPhrasesIn, markWords } from '@/lib/speak-feedback'

type Props = {
  said: string
  target: string
  muted?: boolean
  compact?: boolean
}

function speak(text: string, rate: number) {
  if (!text || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'en-US'
  utter.rate = rate
  window.speechSynthesis.speak(utter)
}

export default function SpeakCompare({ said, target, muted = false, compact = false }: Props) {
  const marks = markWords(said, target)
  const phrases = keyPhrasesIn(target)

  return (
    <div className={compact ? 'space-y-1' : 'space-y-2'}>
      <div className={`flex flex-wrap ${compact ? 'gap-1' : 'gap-1.5'}`}>
        {marks.map((mark, index) => (
          <span
            key={`${mark.word}-${index}`}
            className={`${compact ? 'text-[11px] px-1 py-0' : 'text-[12px] px-1.5 py-0.5'} rounded-md`}
            style={{
              background: mark.status === 'match' ? 'rgba(16,185,129,0.16)' : mark.status === 'missing' ? 'rgba(239,68,68,0.16)' : 'rgba(245,158,11,0.16)',
              color: mark.status === 'match' ? '#6ee7b7' : mark.status === 'missing' ? '#fca5a5' : '#fcd34d',
            }}
          >
            {mark.status === 'missing' ? `${mark.word} 빠짐` : mark.status === 'extra' ? `${mark.word} 다름` : mark.word}
          </span>
        ))}
      </div>
      {phrases.length > 0 && (
        <div className={`flex flex-wrap ${compact ? 'gap-1' : 'gap-1.5'}`}>
          {phrases.map(phrase => (
            <button
              key={phrase}
              type="button"
              onClick={() => { if (!muted) speak(phrase, 0.85) }}
              className={`hit-44 text-[11px] rounded-lg border border-white/14 text-white/85 ${compact ? 'px-1.5 py-0.5' : 'px-2 py-1'}`}
            >
              {phrase} 듣기
            </button>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <button type="button" onClick={() => { if (!muted) speak(target, 0.75) }} className={`hit-44 text-[11px] rounded-lg border border-white/14 text-white/85 ${compact ? 'px-2 py-0.5' : 'px-2.5 py-1'}`}>
          천천히 비교
        </button>
        <button type="button" onClick={() => { if (!muted) speak(target, 1) }} className={`hit-44 text-[11px] rounded-lg border border-white/14 text-white/85 ${compact ? 'px-2 py-0.5' : 'px-2.5 py-1'}`}>
          보통 속도 비교
        </button>
      </div>
    </div>
  )
}
