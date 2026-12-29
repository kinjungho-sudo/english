const CACHE = 'travel-quest-v3'
const PRECACHE = ['/offline', '/manifest.json', '/icon-192.png', '/icon-512.png']

function cacheable(response) {
  return Boolean(response && response.ok && !response.redirected && response.type === 'basic')
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(async cache => {
      await Promise.all(PRECACHE.map(async url => {
        const response = await fetch(url, { redirect: 'manual' })
        if (!cacheable(response)) return
        await cache.put(url, response)
      }))
    }).then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', event => {
  if (event.data !== 'tq-clear-cache') return
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.map(key => caches.delete(key)))))
})

self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return
  event.respondWith(
    fetch(event.request).then(response => {
      if (cacheable(response)) {
        const copy = response.clone()
        caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {})
      }
      return response
    }).catch(() => caches.match(event.request).then(cached => {
      if (cached && cacheable(cached)) return cached
      return caches.match('/offline').then(offline => offline || Response.error())
    })),
  )
})
