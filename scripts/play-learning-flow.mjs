import { execFileSync } from 'node:child_process'
import puppeteer from 'puppeteer-core'

const BASE = process.env.PLAY_BASE ?? 'http://localhost:3000'
const scenarios = JSON.parse(execFileSync('npx', ['tsx', '-e', `
import { STATIC_SCENARIOS, getStaticSteps } from "./lib/scenarios/data.ts"
import { difficultyBand } from "./lib/scenario-goals.ts"
const rows = STATIC_SCENARIOS.map(scenario => ({
  id: scenario.id,
  name: scenario.name,
  band: difficultyBand(scenario.order_index),
  answers: getStaticSteps(scenario.id).map(step => step.natural_expression),
}))
process.stdout.write(JSON.stringify(rows))
`], { encoding: 'utf8' }))
const difficulties = ['easy', 'normal', 'hard']

function pick(band) {
  const items = scenarios.filter(scenario => scenario.band === band)
  if (process.env.PLAY_SET === 'remaining') return items.slice(3)
  if (process.env.PLAY_SET === 'all') return items
  return items.slice(0, 3)
}

async function waitFor(page, check, label, timeout = 20000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    if (await check()) return
    await new Promise(resolve => setTimeout(resolve, 150))
  }
  const text = await page.evaluate(() => document.body.innerText.slice(0, 400)).catch(() => '')
  throw new Error(`timed out waiting for ${label}: ${text.replace(/\s+/g, ' ')}`)
}

async function clickText(page, text) {
  const clicked = await page.evaluate(label => {
    const buttons = [...document.querySelectorAll('button, a')]
    const match = buttons.find(node => (node.textContent ?? '').includes(label) && !node.disabled)
    if (!match) return false
    match.click()
    return true
  }, text)
  if (!clicked) throw new Error(`could not click ${text}`)
}

async function typeInto(page, placeholder, value) {
  const input = await page.$(`input[placeholder="${placeholder}"]`)
  if (!input) throw new Error(`missing input ${placeholder}`)
  await input.click({ clickCount: 3 })
  await input.type(value, { delay: 0 })
}

async function playScenario(page, scenario, difficulty) {
  await page.goto(`${BASE}/scenario/${scenario.id}`, { waitUntil: 'domcontentloaded' })
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('시작하기')), 'intro')
  await waitFor(page, async () => {
    await page.evaluate(() => {
      const match = [...document.querySelectorAll('button')].find(node => (node.textContent ?? '').includes('시작하기'))
      match?.click()
    })
    return page.evaluate(() => !document.body.innerText.includes('총 ') || document.body.innerText.includes('보내기'))
  }, 'start play')
  if (await page.evaluate(() => document.body.innerText.includes('건너뛰기'))) await clickText(page, '건너뛰기')

  for (const [index, answer] of scenario.answers.entries()) {
    if (!answer) throw new Error(`${scenario.name} step ${index + 1} has no model sentence`)
    await waitFor(page, () => page.$('input[placeholder="영어로 답해 보세요"]').then(Boolean), `input step ${index + 1}`)

    if (index === 0) {
      await typeInto(page, '영어로 답해 보세요', 'I like pizza today')
      await clickText(page, '보내기')
      await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다시 말하기')), 'wrong-answer card')
      const shadow = await page.$('input[placeholder="모범 문장을 글자로 따라 적어 보세요"], input[placeholder="핵심 표현만 따라 적어 보세요"]')
      if (!shadow) throw new Error('wrong answer did not ask to shadow the model sentence')
      await shadow.click({ clickCount: 3 })
      await shadow.type(answer, { delay: 0 })
      await clickText(page, '확인')
      await clickText(page, '다시 말하기')
      await waitFor(page, () => page.$('input[placeholder="영어로 답해 보세요"]').then(Boolean), 'retry input')
    }

    await typeInto(page, '영어로 답해 보세요', answer)
    await clickText(page, '보내기')
    await waitFor(page, () => page.evaluate(() => {
      const text = document.body.innerText
      return text.includes('다음 대화') || text.includes('다시 말하기')
    }), `result step ${index + 1}`)
    if (await page.evaluate(() => document.body.innerText.includes('다시 말하기'))) {
      throw new Error(`${difficulty} ${scenario.name} step ${index + 1} rejected model answer: ${answer}`)
    }
    await clickText(page, '다음 대화')
  }

  await waitFor(page, () => page.url().includes('/result/'), 'result page', 30000)
  await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('복습 표현')), 'review registration')
  const body = await page.evaluate(() => document.body.innerText)
  if (!body.includes('다시 플레이')) throw new Error('result card missing replay')
}

const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=360,800'],
})
const page = await browser.newPage()
await page.setViewport({ width: 360, height: 800 })
const consoleErrors = []
page.on('pageerror', error => consoleErrors.push(error.message))
page.on('console', message => {
  if (message.type() === 'error') consoleErrors.push(message.text())
})

await page.goto(`${BASE}/dashboard`, { waitUntil: 'domcontentloaded' })
await page.evaluate(() => {
  localStorage.setItem('tq_muted', '1')
  localStorage.setItem('sq_tutorial_done', '1')
})

const failures = []
for (const difficulty of difficulties) {
  await page.evaluate(value => localStorage.setItem('tq_difficulty', value), difficulty)
  for (const scenario of pick(difficulty)) {
    try {
      await playScenario(page, scenario, difficulty)
      await page.goto(`${BASE}/dashboard`, { waitUntil: 'domcontentloaded' })
      await waitFor(page, () => page.evaluate(() => document.body.innerText.includes('다시 말할 문장') || document.body.innerText.includes('복습할 표현')), 'dashboard review')
      const dash = await page.evaluate(() => document.body.innerText)
      if (!dash.includes('완료') || dash.includes('완료 0개')) failures.push(`${difficulty} ${scenario.name}: dashboard did not record completion`)
      console.log(`ok ${difficulty} ${scenario.name}`)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      failures.push(`${difficulty} ${scenario.name}: ${message}`)
      console.log(`fail ${difficulty} ${scenario.name}: ${message}`)
    }
  }
}

await browser.close()
if (consoleErrors.length) {
  console.log('console errors:')
  for (const line of [...new Set(consoleErrors)]) console.log(`- ${line}`)
}
if (failures.length) {
  console.log('failures:')
  for (const line of failures) console.log(`- ${line}`)
  process.exit(1)
}
console.log('all playthroughs reached the result card and review registration')
