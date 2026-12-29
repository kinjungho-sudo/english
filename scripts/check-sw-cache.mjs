import puppeteer from 'puppeteer-core'

const BASE = process.env.PLAY_BASE ?? 'http://localhost:3000'

const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()

try {
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2', timeout: 30000 })
  await page.waitForFunction(async () => {
    const registration = await navigator.serviceWorker.getRegistration()
    return Boolean(registration?.active)
  }, { timeout: 15000 })

  const installed = await page.evaluate(async () => {
    const keys = await caches.keys()
    const cache = keys.includes('travel-quest-v3') ? await caches.open('travel-quest-v3') : null
    const requests = cache ? await cache.keys() : []
    const entries = []
    for (const request of requests) {
      const response = await cache.match(request)
      entries.push({
        path: new URL(request.url).pathname,
        status: response?.status ?? 0,
        redirected: Boolean(response?.redirected),
      })
    }
    return { keys, entries }
  })

  if (!installed.keys.includes('travel-quest-v3')) throw new Error('service worker cache was not created')
  if (installed.entries.some(entry => entry.path === '/dashboard')) throw new Error('dashboard was precached')
  if (installed.entries.some(entry => !entry.status || entry.status >= 300 || entry.redirected)) {
    throw new Error(`precache stored a non-ok or redirected response: ${JSON.stringify(installed.entries)}`)
  }
  for (const path of ['/offline', '/manifest.json', '/icon-192.png', '/icon-512.png']) {
    if (!installed.entries.some(entry => entry.path === path && entry.status === 200)) {
      throw new Error(`missing stable precache ${path}`)
    }
  }

  await page.evaluate(async () => {
    const cache = await caches.open('travel-quest-v3')
    await cache.put('/dashboard', new Response('private dashboard', { status: 200, headers: { 'Content-Type': 'text/html' } }))
  })
  await page.evaluate(async () => {
    const keys = await caches.keys()
    await Promise.all(keys.map(key => caches.delete(key)))
    const registration = await navigator.serviceWorker.getRegistration()
    registration?.active?.postMessage('tq-clear-cache')
  })
  await new Promise(resolve => setTimeout(resolve, 300))
  const leftover = await page.evaluate(async () => {
    const keys = await caches.keys()
    const hits = []
    for (const key of keys) {
      const cache = await caches.open(key)
      if (await cache.match('/dashboard')) hits.push(key)
    }
    return { keys, hits }
  })
  if (leftover.hits.length) throw new Error('dashboard cache remained after clear')
  console.log('ok service worker skips dashboard precache and clears stored pages')
} finally {
  await browser.close()
}
