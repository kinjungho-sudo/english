import { createRequire } from 'node:module'
import puppeteer from 'puppeteer-core'

const require = createRequire(import.meta.url)
const axeSource = require('axe-core').source
const BASE = process.env.PLAY_BASE ?? 'http://localhost:3000'
const SCENARIO = '11111111-1111-1111-1111-111111111111'

async function waitFor(page, check, label, timeout = 20000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    if (await check()) return
    await new Promise(resolve => setTimeout(resolve, 150))
  }
  const text = await page.evaluate(() => document.body.innerText.slice(0, 400)).catch(() => '')
  throw new Error(`timed out waiting for ${label}: ${text.replace(/\s+/g, ' ')}`)
}

async function runAxe(page, label) {
  await page.addScriptTag({ content: axeSource })
  const result = await page.evaluate(async () => {
    return window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      rules: { 'color-contrast': { enabled: false } },
    })
  })
  const serious = result.violations.filter(item => item.impact === 'serious' || item.impact === 'critical')
  if (serious.length) {
    const detail = serious.map(item => `${item.id}: ${item.help} (${item.nodes.length})`).join('; ')
    throw new Error(`${label} axe failed: ${detail}`)
  }
  console.log(`ok axe ${label}: ${result.violations.length} non-blocking findings`)
}

async function assertLiveDialogue(page) {
  const live = await page.evaluate(() => {
    const region = document.querySelector('[aria-live="polite"]')
    const input = document.querySelector('input[aria-label="영어로 답해 보세요"]')
    const replay = [...document.querySelectorAll('button')].some(node => node.getAttribute('aria-label') === '다시 듣기' || (node.textContent ?? '').includes('다시 듣기'))
    return {
      liveText: region?.textContent?.trim() ?? '',
      hasInput: Boolean(input),
      hasReplay: replay,
    }
  })
  if (!live.liveText) throw new Error('NPC dialogue live region is empty')
  if (!live.hasInput) throw new Error('answer input is missing an accessible name')
  if (!live.hasReplay) throw new Error('replay button is missing')
}

const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=360,800'],
})
const page = await browser.newPage()
await page.setViewport({ width: 360, height: 800 })

try {
  await page.goto(`${BASE}/dashboard`, { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => {
    localStorage.setItem('tq_muted', '1')
    localStorage.setItem('sq_tutorial_done', '1')
    localStorage.setItem('tq_difficulty', 'easy')
  })

  await page.goto(`${BASE}/scenario/${SCENARIO}`, { waitUntil: 'domcontentloaded' })
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('시작하기')), 'intro')
  await runAxe(page, 'intro')

  await page.evaluate(() => {
    const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('시작하기'))
    match?.click()
  })
  await waitFor(page, () => page.$('input[aria-label="영어로 답해 보세요"]').then(Boolean), 'answer input')
  await waitFor(page, () => page.evaluate(() => Boolean(document.querySelector('[aria-live="polite"]')?.textContent?.trim())), 'npc live line')
  await assertLiveDialogue(page)
  await runAxe(page, 'dialogue')

  const input = await page.$('input[aria-label="영어로 답해 보세요"]')
  await input.click({ clickCount: 3 })
  await input.type('I like pizza today', { delay: 0 })
  await page.evaluate(() => {
    const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('보내기') && !node.disabled)
    match?.click()
  })
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다시 말하기')), 'result card')
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('aria-labelledby') === 'turn-result-heading')
  if (!focused) throw new Error('result card did not receive focus')
  const resultLive = await page.evaluate(() => document.querySelector('[aria-live="assertive"]')?.textContent ?? '')
  if (!resultLive.includes('결과')) throw new Error('result card live announcement is missing')
  await runAxe(page, 'result-card')

  const shadow = await page.$('input[aria-label="모범 문장을 글자로 따라 적어 보세요"], input[aria-label="핵심 표현만 따라 적어 보세요"]')
  if (!shadow) throw new Error('shadow input is missing an accessible name')
  console.log('ok shadow input label')
} finally {
  await browser.close()
}
