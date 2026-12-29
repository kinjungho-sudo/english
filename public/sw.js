const CACHE = 'travel-quest-v2'
const PRECACHE = ['/offline', '/manifest.json', '/icon-192.png', '/icon-512.png', '/dashboard']

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return
  event.respondWith(
    fetch(event.request).then(response => {
      const copy = response.clone()
      caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {})
      return response
    }).catch(() => caches.match(event.request).then(cached => cached || caches.match('/offline').then(offline => offline || Response.error()))),
  )
})
