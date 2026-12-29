export async function clearAppCache() {
  if (typeof window === 'undefined') return
  try {
    if ('caches' in window) {
      const keys = await caches.keys()
      await Promise.all(keys.map(key => caches.delete(key)))
    }
    const registration = await navigator.serviceWorker?.getRegistration()
    registration?.active?.postMessage('tq-clear-cache')
  } catch {
    // 캐시를 비우지 못해도 로그아웃은 계속한다.
  }
}
