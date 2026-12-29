import { execFileSync } from 'node:child_process'
import puppeteer from 'puppeteer-core'

const BASE = process.env.PLAY_BASE ?? 'http://localhost:3000'
const SCENARIO = '47474747-4747-4747-4747-474747474747'
const ANSWER = 'Could I get a refill, please?'
const ANSWERS = JSON.parse(execFileSync('npx', ['tsx', '-e', `
import { getStaticSteps } from "./lib/scenarios/data.ts"
process.stdout.write(JSON.stringify(getStaticSteps("${SCENARIO}").map(step => step.natural_expression)))
`], { encoding: 'utf8' }))

async function waitFor(page, check, label, timeout = 20000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    if (await check()) return
    await new Promise(resolve => setTimeout(resolve, 150))
  }
  const text = await page.evaluate(() => document.body.innerText.slice(0, 400)).catch(() => '')
  throw new Error(`timed out waiting for ${label}: ${text.replace(/\s+/g, ' ')}`)
}

async function openScenario(page) {
  await page.goto(`${BASE}/dashboard`, { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => {
    localStorage.setItem('tq_muted', '1')
    localStorage.setItem('sq_tutorial_done', '1')
    localStorage.setItem('tq_difficulty', 'easy')
    localStorage.removeItem('tq_local_session')
  })
  await page.goto(`${BASE}/scenario/${SCENARIO}`, { waitUntil: 'domcontentloaded' })
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('시작하기')), 'intro')
  await waitFor(page, async () => {
    await page.evaluate(() => {
      const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('시작하기'))
      match?.click()
    })
    return page.evaluate(() => !document.body.innerText.includes('총 ') || document.body.innerText.includes('보내기'))
  }, 'start play')
  await waitFor(page, () => page.$('input[aria-label="영어로 답해 보세요"]').then(Boolean), 'answer input')
}

async function submit(page, value) {
  const input = await page.$('input[aria-label="영어로 답해 보세요"]')
  if (!input) throw new Error('missing answer input')
  await input.click({ clickCount: 3 })
  await input.type(value, { delay: 0 })
  await page.evaluate(() => {
    const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('보내기') && !node.disabled)
    match?.click()
  })
}

async function playOffline(page) {
  await openScenario(page)
  await page.setOfflineMode(true)
  await submit(page, ANSWER)
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다음 대화') || document.body.innerText.includes('기기에서 채점했어요')), 'offline score', 12000)
  const text = await page.evaluate(() => document.body.innerText)
  if (text.includes('다시 보내 주세요')) throw new Error('offline submit asked to resend instead of scoring')
  if (!text.includes('다음 대화')) throw new Error('offline model answer did not reach the result card')
  if (!text.includes('기기에서 채점했어요')) throw new Error('offline result card did not explain local scoring')
  await page.evaluate(() => {
    const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('다음 대화') && !node.disabled)
    match?.click()
  })
  await waitFor(page, () => page.$('input[aria-label="영어로 답해 보세요"]').then(Boolean), 'next offline step')
  const progress = await page.evaluate(() => localStorage.getItem('tq_local_progress'))
  if (!progress || !progress.includes(SCENARIO)) throw new Error('offline progress was not saved locally')

  await waitFor(page, () => page.evaluate(() => {
    const button = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('한국어'))
    return Boolean(button && !button.disabled)
  }), 'korean button')
  await page.evaluate(() => {
    const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('한국어') && !node.disabled)
    match?.click()
  })
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('번역을 불러오지 못했어요')), 'offline translation notice', 8000)

  for (const [index, answer] of ANSWERS.entries()) {
    if (index === 0) continue
    if (!answer) throw new Error(`step ${index + 1} has no model sentence`)
    await waitFor(page, () => page.$('input[aria-label="영어로 답해 보세요"]').then(Boolean), `offline input ${index + 1}`)
    await submit(page, answer)
    await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다음 대화')), `offline result ${index + 1}`)
    await page.evaluate(() => {
      const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('다음 대화') && !node.disabled)
      match?.click()
    })
  }
  await waitFor(page, () => page.url().includes('/result/'), 'offline result page', 20000)
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다시 플레이')), 'offline completion card')
  const saved = await page.evaluate(() => localStorage.getItem('tq_local_progress'))
  const rows = JSON.parse(saved || '[]')
  const row = Array.isArray(rows) ? rows.find(item => item.scenario_id === SCENARIO) : null
  if (!row?.completed_at) throw new Error('completed offline scenario was not saved')
  console.log('ok offline scoring, translation notice, and result card')
}

async function playSlowChat(page) {
  await page.setOfflineMode(false)
  await page.setRequestInterception(true)
  page.on('request', request => {
    if (request.url().includes('/api/chat') || request.url().includes('/api/tts') || request.url().includes('/api/translate')) {
      setTimeout(() => request.continue().catch(() => {}), 12000)
      return
    }
    request.continue().catch(() => {})
  })
  await openScenario(page)
  const started = Date.now()
  await submit(page, ANSWER)
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다음 대화') || document.body.innerText.includes('기기에서 채점했어요')), 'slow score', 15000)
  const elapsed = Date.now() - started
  if (elapsed > 14000) throw new Error(`slow chat stayed loading for ${elapsed}ms`)
  const text = await page.evaluate(() => document.body.innerText)
  if (!text.includes('기기에서 채점했어요')) throw new Error('slow chat did not fall back to local scoring')
  console.log(`ok slow chat fallback in ${elapsed}ms`)
}

const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=360,800'],
})

try {
  const offlinePage = await browser.newPage()
  await offlinePage.setViewport({ width: 360, height: 800 })
  await playOffline(offlinePage)
  await offlinePage.close()

  const slowPage = await browser.newPage()
  await slowPage.setViewport({ width: 360, height: 800 })
  await playSlowChat(slowPage)
  await slowPage.close()
} finally {
  await browser.close()
}
