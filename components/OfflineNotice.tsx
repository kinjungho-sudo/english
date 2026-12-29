'use client'

import { useEffect, useState } from 'react'

export default function OfflineNotice() {
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    const update = () => setOffline(typeof navigator !== 'undefined' && navigator.onLine === false)
    update()
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  if (!offline) return null

  return (
    <div
      className="fixed left-0 right-0 z-[80] px-4 py-2 text-center text-[12px] font-bold"
      style={{
        top: 0,
        background: 'rgba(120,53,15,0.96)',
        color: '#fde68a',
        paddingTop: 'max(0.5rem, env(safe-area-inset-top))',
      }}
    >
      인터넷에 연결되지 않았어요. 저장된 연습은 이 기기에 남아 있고, 연결되면 이어서 할 수 있어요. You are offline. Saved practice stays on this device.
    </div>
  )
}
