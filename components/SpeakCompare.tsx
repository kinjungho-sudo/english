'use client'

import { keyPhrasesIn, markWords } from '@/lib/speak-feedback'

type Props = {
  said: string
  target: string
  muted?: boolean
}

function speak(text: string, rate: number) {
  if (!text || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'en-US'
  utter.rate = rate
  window.speechSynthesis.speak(utter)
}

export default function SpeakCompare({ said, target, muted = false }: Props) {
  const marks = markWords(said, target)
  const phrases = keyPhrasesIn(target)

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {marks.map((mark, index) => (
          <span
            key={`${mark.word}-${index}`}
            className="text-[12px] px-1.5 py-0.5 rounded-md"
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
        <div className="flex flex-wrap gap-1.5">
          {phrases.map(phrase => (
            <button
              key={phrase}
              type="button"
              onClick={() => { if (!muted) speak(phrase, 0.85) }}
              className="text-[11px] px-2 py-1 rounded-lg border border-white/14 text-white/75"
            >
              {phrase} 듣기
            </button>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <button type="button" onClick={() => { if (!muted) speak(target, 0.75) }} className="text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/70">
          천천히 비교
        </button>
        <button type="button" onClick={() => { if (!muted) speak(target, 1) }} className="text-[11px] px-2.5 py-1 rounded-lg border border-white/14 text-white/70">
          보통 속도 비교
        </button>
      </div>
    </div>
  )
}
