'use client'

import { useEffect } from 'react'

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // 설치를 지원하지 않아도 학습은 그대로 진행한다.
    })
  }, [])
  return null
}
