'use client'

import { useState } from 'react'
import Image from 'next/image'
import { getPortraitUrl } from '@/lib/assets'
import type { NpcGesture } from '@/lib/npc-reaction'

type Props = {
  npcName: string
  gesture: NpcGesture
  label: string
  compact?: boolean
  waiting?: boolean
}

export default function NpcPresence({ npcName, gesture, label, compact = false, waiting = false }: Props) {
  const src = getPortraitUrl(npcName, gesture)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (!src || failedSrc === src) return null

  return (
    <div className={`npc-presence pointer-events-none absolute inset-x-0 z-[6] flex justify-center ${compact ? 'npc-presence-compact' : ''}`}>
      <div key={`${npcName}-${gesture}-${waiting ? 'wait' : 'idle'}`} className={`npc-figure npc-gesture-${gesture}${waiting ? ' npc-waiting' : ''}`}>
        <Image
          src={src}
          alt={`${npcName}, ${label}`}
          fill
          className="npc-figure-image"
          sizes="(max-width: 360px) 86vw, 312px"
          preload
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      </div>
    </div>
  )
}
