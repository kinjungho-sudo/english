import assert from 'node:assert/strict'
import test from 'node:test'
import { evaluateLocally } from './local-eval'
import { pickKeyExpressions } from './key-expressions'
import { SCENARIO_KEY_EXPRESSIONS, difficultyBand, scenarioDifficulty } from './scenario-goals'
import { markLocalMistakeMastered, nextReviewLabel, readMasteredLocalMistakes, readReviewQueue, reviewIntervalDays, saveLocalMistake, selectReviewQueue, topMistakeType, type LocalMistake } from './local-mistakes'
import { classifyMistakeTypes } from './speak-feedback'
import { acceptedReviewAlternatives } from './review-alternatives'
import { compareSpeech, keyPhrasesIn, keyShadowPhrase, learnerMistakeHint, markWords, pronunciationTip } from './speak-feedback'
import { beginnerRate, pickEnglishVoice, spokenEnglish } from './speech'
import { pickTodayScenario } from './local-daily'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { getPortraitUrl, getSceneUrl, PORTRAIT_GESTURES, SCENARIO_SLUG } from './assets'
import { reactionForAnswer, reactionForHint, reactionForLine, reactionForWaiting } from './npc-reaction'
import { readTranslation } from './translate-response'
import { fetchWithTimeout } from './fetch-timeout'
import { firstAttemptRate, readLocalStats, recordFirstAttempt, recordHintUse } from './local-stats'
import { readLocalDaily, recordSpokenSentence } from './local-daily'
import { calculateXP } from './levels'
import { SCENARIO_CULTURE_TIPS } from './culture-tips'
import { STATIC_SCENARIOS, STATIC_STEPS, getStaticSteps } from './scenarios/data'
import { contentAccuracyIssues } from './content-accuracy'
import { LISTEN_CHOICES, listenChoiceIssues } from './listen-choices'

const passport = getStaticSteps('22222222-2222-2222-2222-222222222222').find(step => step.step_order === 2)!

test('contractions and number words are not marked wrong', () => {
  const expanded = evaluateLocally({
    userInput: 'I would like to check in, please.',
    expectedKeywords: ['check in', "i'd like", 'please'],
    hintTemplate: '체크인 👉 "I\'d like to check in, please."',
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: "I'd like to check in, please.",
    npcLine: 'How can I help you?',
  })
  assert.equal(expanded.goalAchieved, true)

  const cannot = evaluateLocally({
    userInput: "I can't see the board.",
    expectedKeywords: ['cannot', 'see', 'board'],
    hintTemplate: '안 보인다고 말해요 👉 "I cannot see the board."',
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: 'I cannot see the board.',
    npcLine: 'Can you see the new time?',
  })
  assert.equal(cannot.goalAchieved, true)

  const two = evaluateLocally({
    userInput: 'to bags',
    expectedKeywords: ['two', 'bags'],
    hintTemplate: '개수를 말해요 👉 "Two bags."',
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: 'Two bags, please.',
    npcLine: 'How many bags?',
  })
  assert.equal(two.goalAchieved, true)
})

test('unrelated sentences still fail and missing entities are named', () => {
  const pizza = evaluateLocally({
    userInput: 'I like pizza today',
    expectedKeywords: passport.expected_keywords,
    hintTemplate: passport.hint_template,
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: passport.natural_expression,
    npcLine: passport.npc_line,
  })
  assert.equal(pizza.goalAchieved, false)

  const missingTime = evaluateLocally({
    userInput: 'My flight please',
    expectedKeywords: ['flight', 'pm', 'time'],
    hintTemplate: '출발 시간을 말해요 👉 "My flight is at 6 PM."',
    npcName: 'JAMES',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: 'My flight is at 6 PM.',
    npcLine: 'What time is your flight?',
  })
  assert.equal(missingTime.goalAchieved, false)
  assert.match(missingTime.feedback, /시간/)

  const wrongCarousel = evaluateLocally({
    userInput: 'Carousel 5, thank you.',
    expectedKeywords: ['carousel', '4', 'thank'],
    hintTemplate: '번호를 확인해요 👉 "Okay, carousel 4."',
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: 'Okay, carousel 4. Thank you.',
    npcLine: 'Your carousel is number 4.',
  })
  assert.equal(wrongCarousel.goalAchieved, false)
  assert.match(wrongCarousel.feedback, /4/)
  assert.match(wrongCarousel.feedback, /5/)

  const otherTime = evaluateLocally({
    userInput: 'At 6 PM, please.',
    expectedKeywords: ['pm', 'time', 'please'],
    hintTemplate: '시간을 말해요 👉 "At 7 PM, please."',
    npcName: 'EMMA',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: 'At 7 PM, please.',
    npcLine: 'What time would you like?',
  })
  assert.equal(otherTime.goalAchieved, true)
})

test('short answers pass with a politeness note', () => {
  const card = evaluateLocally({
    userInput: 'Card',
    expectedKeywords: ['card', 'cash', 'please'],
    hintTemplate: '결제 방법을 말해요 👉 "Card, please."',
    npcName: 'LUCY',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: "I'll pay by card, please.",
    npcLine: 'Cash or card today?',
  })
  assert.equal(card.goalAchieved, true)
  assert.match(card.feedback, /뜻은 통해요/)
  assert.match(card.feedback, /please|Could I/)
})

test('key expressions and review spacing stay small and predictable', () => {
  const lines = pickKeyExpressions(getStaticSteps('22222222-2222-2222-2222-222222222222'))
  assert.equal(lines.length, 3)
  assert.ok(lines.every(line => line.length > 8))
  const pharmacyLines = pickKeyExpressions(getStaticSteps('77777777-7777-7777-7777-777777777777'))
  assert.ok(pharmacyLines.some(line => /headache|cold|symptom|morning|days/i.test(line)))
  assert.deepEqual([1, 2, 3, 4].map(reviewIntervalDays), [1, 3, 7, 14])
  assert.equal(nextReviewLabel(1), '내일')
  assert.equal(nextReviewLabel(2), '3일 뒤')
})

test('wrong sentences stay until hint-free recall, then return on schedule', () => {
  const base = {
    id: 'local-step',
    user_id: 'local-guest',
    scenario_id: 'scenario',
    step_id: 'step',
    wrong_input: 'pizza',
    correct_expression: 'A table for two, please.',
    context: 'How many?',
    mistake_count: 1,
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-01T00:00:00.000Z',
  }
  const waiting: LocalMistake = { ...base, mastered_at: null, correct_count: 0, next_review_at: null }
  const later: LocalMistake = {
    ...base,
    id: 'local-later',
    step_id: 'later',
    mastered_at: '2026-12-20T00:00:00.000Z',
    correct_count: 1,
    next_review_at: '2026-12-29T00:00:00.000Z',
  }
  const due: LocalMistake = {
    ...base,
    id: 'local-due',
    step_id: 'due',
    mistake_count: 3,
    mastered_at: '2026-12-20T00:00:00.000Z',
    correct_count: 1,
    next_review_at: '2026-12-27T00:00:00.000Z',
  }
  const now = new Date('2026-12-28T12:00:00.000Z')
  const queue = selectReviewQueue([later, due, waiting], now)
  assert.deepEqual(queue.map(item => item.step_id), ['step', 'due'])
})

test('review alternatives stay close to the model sentence', () => {
  const restaurant = getStaticSteps('11111111-1111-1111-1111-111111111111')[0]
  const alternatives = acceptedReviewAlternatives(restaurant.hint_template, restaurant.natural_expression ?? '')
  assert.deepEqual(alternatives, ['Table for two, please.'])
  assert.equal(alternatives.includes('Just one, thank you.'), false)
  const checkin = getStaticSteps('22222222-2222-2222-2222-222222222222')[0]
  assert.equal(
    acceptedReviewAlternatives(checkin.hint_template, checkin.natural_expression ?? '').includes('Can I check in, please?'),
    false,
  )
  const lateCheckout = getStaticSteps('23232323-2323-2323-2323-232323232323').find(step => step.step_order === 3)!
  assert.equal(
    acceptedReviewAlternatives(lateCheckout.hint_template, lateCheckout.natural_expression ?? '').includes('At 2 PM, please.'),
    false,
  )
  const wakeup = getStaticSteps('40404040-4040-4040-4040-404040404040').find(step => step.step_order === 3)!
  assert.equal(
    acceptedReviewAlternatives(wakeup.hint_template, wakeup.natural_expression ?? '').includes('At 8 AM, please.'),
    false,
  )
})

test('word marks and key phrases stay readable for beginners', () => {
  const marks = markWords('Check in', "I'd like to check in for my flight, please.")
  assert.ok(marks.some(mark => mark.word.toLowerCase().includes('check') && mark.status === 'match'))
  assert.ok(marks.some(mark => mark.status === 'missing'))
  assert.deepEqual(keyPhrasesIn("I'd like to check in, please."), ["I'd like to", 'please'])
  const today = pickTodayScenario(
    [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }],
    new Set(['a']),
    new Set(['b']),
  )
  assert.equal(today?.id, 'b')
})

test('check-in speech variants and number homophones are accepted', () => {
  const checkin = getStaticSteps('22222222-2222-2222-2222-222222222222')[0]
  for (const userInput of ["I'm checking in, please.", 'Checking in, please.', 'checkin please']) {
    const result = evaluateLocally({
      userInput,
      expectedKeywords: checkin.expected_keywords,
      hintTemplate: checkin.hint_template,
      npcName: 'MIKE',
      attempt: 1,
      maxAttempts: 2,
      difficulty: 'normal',
      preferredNatural: checkin.natural_expression,
      npcLine: checkin.npc_line,
    })
    assert.equal(result.goalAchieved, true, userInput)
  }

  assert.equal(compareSpeech('to bags please', 'Two bags, please.').ok, true)
  assert.equal(compareSpeech('for bags please', 'Four bags, please.').ok, true)
  assert.equal(compareSpeech('I have a reservation under Kim', 'Yes, I have a reservation under Kim.').ok, true)
  assert.equal(compareSpeech('I like pizza today', "I'd like to check in, please.").ok, false)
  assert.equal(compareSpeech('Yes, please.', 'Yes, please.').ok, true)
  assert.equal(compareSpeech('please', 'Yes, please.').ok, false)
  const marks = markWords("I'm checking in, please.", "I'd like to check in, please.")
  assert.equal(marks.some(mark => mark.word === 'checking' && mark.status === 'extra'), false)
  assert.equal(marks.some(mark => mark.word === "I'm" && mark.status === 'extra'), false)
})

test('natural answers pass and unrelated today answers fail', () => {
  const hotel = getStaticSteps('33333333-3333-3333-3333-333333333333').find(step => step.step_order === 4)!
  const breakfast = evaluateLocally({
    userInput: 'What time is breakfast tomorrow?',
    expectedKeywords: hotel.expected_keywords,
    hintTemplate: hotel.hint_template,
    npcName: 'EMMA',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: hotel.natural_expression,
    npcLine: hotel.npc_line,
  })
  assert.equal(breakfast.goalAchieved, true)

  const bags = getStaticSteps('cccccccc-cccc-cccc-cccc-cccccccccccc').find(step => step.step_order === 4)!
  const carousel = evaluateLocally({
    userInput: 'Okay, I will go to carousel 4. Thank you.',
    expectedKeywords: bags.expected_keywords,
    hintTemplate: bags.hint_template,
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: bags.natural_expression,
    npcLine: bags.npc_line,
  })
  assert.equal(carousel.goalAchieved, true)

  const key = getStaticSteps('28282828-2828-2828-2828-282828282828').find(step => step.step_order === 3)!
  const confirm = evaluateLocally({
    userInput: 'Yes, that is correct. Thank you.',
    expectedKeywords: key.expected_keywords,
    hintTemplate: key.hint_template,
    npcName: 'EMMA',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: key.natural_expression,
    npcLine: key.npc_line,
  })
  assert.equal(confirm.goalAchieved, true)

  const pharmacy = getStaticSteps('77777777-7777-7777-7777-777777777777').find(step => step.step_order === 2)!
  const pizza = evaluateLocally({
    userInput: 'I like pizza today',
    expectedKeywords: pharmacy.expected_keywords,
    hintTemplate: pharmacy.hint_template,
    npcName: 'CHEN',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: pharmacy.natural_expression,
    npcLine: pharmacy.npc_line,
  })
  assert.equal(pizza.goalAchieved, false)

  const checkout = getStaticSteps('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb').find(step => step.step_order === 1)!
  const checkoutPizza = evaluateLocally({
    userInput: 'I like pizza today',
    expectedKeywords: checkout.expected_keywords,
    hintTemplate: checkout.hint_template,
    npcName: 'EMMA',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: checkout.natural_expression,
    npcLine: checkout.npc_line,
  })
  assert.equal(checkoutPizza.goalAchieved, false)
  const checkoutYes = evaluateLocally({
    userInput: 'Yes, I am checking out.',
    expectedKeywords: checkout.expected_keywords,
    hintTemplate: checkout.hint_template,
    npcName: 'EMMA',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: checkout.natural_expression,
    npcLine: checkout.npc_line,
  })
  assert.equal(checkoutYes.goalAchieved, true)
})

function evalStatic(scenarioId: string, stepOrder: number, userInput: string, npcName: string, difficulty = 'normal') {
  const step = getStaticSteps(scenarioId).find(item => item.step_order === stepOrder)!
  return evaluateLocally({
    userInput,
    expectedKeywords: step.expected_keywords,
    hintTemplate: step.hint_template,
    npcName,
    attempt: 1,
    maxAttempts: 2,
    difficulty,
    preferredNatural: step.natural_expression,
    npcLine: step.npc_line,
  })
}

function hardFreeAnswer(line: string) {
  const clean = line.replace(/[.!?]+$/, '').trim()
  const swaps: Array<[RegExp, string]> = [
    [/^Can I have /i, "I'd like "],
    [/^Can I get /i, 'Could I have '],
    [/^Could I get /i, 'Can I get '],
    [/^Could I have /i, "I'd like "],
    [/^I would like /i, 'Can I get '],
    [/^I'd like /i, 'Could I have '],
    [/^I need (?!to )/i, 'Can I get '],
    [/^I want (?!to )/i, "I'd like "],
    [/^I am /i, "I'm "],
    [/^I'm /i, 'I am '],
    [/^Yes, /i, 'Yes. '],
    [/^Here is /i, "Here's "],
    [/^Can you /i, 'Could you '],
    [/^Where is /i, "Where's "],
    [/^What is /i, "What's "],
    [/^I lost /i, 'I have lost '],
    [/^To the /i, 'Please take me to the '],
    [/^A /i, "I'd like a "],
    [/^This /i, 'Sorry, this '],
    [/^Okay, /i, 'Okay. '],
    [/^No, /i, 'No. '],
    [/^I will /i, "I'll "],
    [/^I'll /i, 'I will '],
  ]
  for (const [pattern, replacement] of swaps) {
    if (pattern.test(clean)) {
      const next = clean.replace(pattern, replacement)
      if (next.toLowerCase() !== clean.toLowerCase()) return `${next}.`
    }
  }
  return `${clean}, please.`
}

test('generic request frames and to-as-two do not pass the wrong step', () => {
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 1, 'I want to check out, please.', 'SARAH').goalAchieved, false)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 3, 'I want a room please', 'SARAH').goalAchieved, false)
  assert.equal(evalStatic('44444444-4444-4444-4444-444444444444', 1, 'I would like this please', 'LUCY').goalAchieved, false)
  assert.equal(evalStatic('55555555-5555-5555-5555-555555555555', 1, 'Can you help me please', 'JAMES').goalAchieved, false)
  assert.equal(evalStatic('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, 'I need to go to my room.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, 'Room 1204, please.', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 1, 'A table for two, please.', 'SARAH').goalAchieved, true)
  assert.equal(evalStatic('31313131-3131-3131-3131-313131313131', 4, 'to bags please', 'EMMA').goalAchieved, true)
})

test('a week answers a stay-length question and thank-you does not fail shadowing', () => {
  assert.equal(evalStatic('26262626-2626-2626-2626-262626262626', 3, 'A week, please.', 'MIKE').goalAchieved, true)
  assert.equal(evalStatic('26262626-2626-2626-2626-262626262626', 3, 'I will stay for a week.', 'MIKE').goalAchieved, true)
  assert.equal(compareSpeech("I'll have the pasta, please. Thank you.", "I'll have the pasta, please.").ok, true)
  assert.equal(compareSpeech('I like pizza today', "I'll have the pasta, please.").ok, false)

  assert.match(pronunciationTip('copy please', 'coffee please'), /coffee가 copy처럼 들렸어요/)
  assert.match(pronunciationTip('lice', 'rice'), /rice가 lice처럼 들렸어요/)
  assert.match(pronunciationTip('berry good', 'very good'), /very가 berry처럼 들렸어요/)
  assert.match(pronunciationTip('sink you', 'think you'), /th는/)
  assert.match(pronunciationTip('dis', 'this'), /this이 dis처럼 들렸어요/)
  assert.match(pronunciationTip('jip', 'zip'), /zip이 jip처럼 들렸어요/)
  assert.match(pronunciationTip('jero', 'zero'), /zero가 jero처럼 들렸어요/)
  const blocked = pronunciationTip('hell', 'herr')
  assert.match(blocked, /다른 소리처럼 들렸어요/)
  assert.equal(blocked.includes('hell'), false)
  assert.equal(compareSpeech('hell', 'herr').message.includes('hell'), false)
  assert.match(pronunciationTip('hel', 'help'), /help이 .*처럼 들렸어요/)
  assert.match(compareSpeech('copy', 'coffee').message, /copy처럼 들렸어요/)
  assert.equal(pronunciationTip('pizza', 'coffee'), '')
  assert.equal(compareSpeech('coffee', 'coffee').ok, true)
})

test('room numbers, acknowledgments, and count words stay fair', () => {
  assert.equal(evalStatic('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, 'Room 305, please.', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, 'I need to go to my room.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic('33333333-3333-3333-3333-333333333333', 6, 'Got it.', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('33333333-3333-3333-3333-333333333333', 6, 'Great.', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('22222222-2222-2222-2222-222222222222', 9, "I'll keep the stub.", 'MIKE').goalAchieved, true)
  assert.equal(evalStatic('31313131-3131-3131-3131-313131313131', 4, 'I have bags for you.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic('31313131-3131-3131-3131-313131313131', 4, 'to bags please', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('31313131-3131-3131-3131-313131313131', 1, 'I have bags for you.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic('31313131-3131-3131-3131-313131313131', 1, 'I would like to pick up my bags, please.', 'EMMA').goalAchieved, true)
})

test('luggage pickup accepts retrieval requests and still rejects handing bags over', () => {
  const pickup = '31313131-3131-3131-3131-313131313131'
  assert.equal(evalStatic(pickup, 1, "I'm here for my bags", 'EMMA').goalAchieved, true)
  assert.equal(evalStatic(pickup, 1, 'I need to collect my luggage', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic(pickup, 1, 'Can I get my bags, please?', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic(pickup, 1, 'I am picking up my bags, please.', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic(pickup, 1, 'I would like to retrieve my bags, please.', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic(pickup, 1, 'I have bags for you.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic(pickup, 1, 'I have luggage for you.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic(pickup, 1, 'I like pizza today', 'EMMA').goalAchieved, false)
})

test('content questions are not treated as yes-no, so one-word answers still get coaching', () => {
  const water = evalStatic('11111111-1111-1111-1111-111111111111', 2, 'water', 'SARAH')
  assert.equal(water.goalAchieved, true)
  assert.match(water.feedback, /뜻은 통해요/)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 2, 'Yes', 'SARAH').goalAchieved, false)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 2, 'Can I have a glass of water, please?', 'SARAH').goalAchieved, true)

  const seat = evalStatic('22222222-2222-2222-2222-222222222222', 5, 'window', 'MIKE')
  assert.equal(seat.goalAchieved, true)
  assert.match(seat.feedback, /뜻은 통해요/)

  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 6, 'Yes', 'SARAH').goalAchieved, true)
  assert.equal(evalStatic('22222222-2222-2222-2222-222222222222', 6, 'Yes, that is fine.', 'MIKE').goalAchieved, true)
})

function hintAnswers(hint: string | null) {
  const english = (hint ?? '').split('👉').pop() ?? ''
  return [...english.matchAll(/"([^"]+)"/g)].map(match => match[1].trim()).filter(Boolean)
}

function fillHintAnswer(text: string) {
  return text.replace('[이름]', 'Kim').replace('___', 'Kim')
}

test('phone steps accept a spoken number, and other steps still reject a bare number', () => {
  const steps = [
    ['cccccccc-cccc-cccc-cccc-cccccccccccc', 8],
    ['12121212-1212-1212-1212-121212121212', 6],
    ['16161616-1616-1616-1616-161616161616', 5],
    ['20202020-2020-2020-2020-202020202020', 5],
    ['50505050-5050-5050-5050-505050505050', 5],
  ] as const

  for (const [scenarioId, stepOrder] of steps) {
    const scenario = STATIC_SCENARIOS.find(item => item.id === scenarioId)!
    assert.equal(evalStatic(scenarioId, stepOrder, '212-555-0199', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, "It's 010 9876 5432", scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, 'My number is 646-555-0199.', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, 'I like pizza today', scenario.npc_name).goalAchieved, false)
    assert.equal(evalStatic(scenarioId, stepOrder, '전화번호는 010-1234-5678입니다', scenario.npc_name).goalAchieved, false)
  }

  assert.equal(evalStatic('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, '212-555-0199', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 1, '212-555-0199', 'SARAH').goalAchieved, false)
  assert.equal(evalStatic('22222222-2222-2222-2222-222222222222', 2, '212-555-0199', 'MIKE').goalAchieved, false)

  const marks = markWords('My number is 646-555-0199.', 'My number is 212-555-0148.')
  assert.equal(marks.some(mark => mark.status !== 'match'), false)
  assert.equal(marks.some(mark => mark.word === '646' || mark.word === '212'), true)
})

test('a different phone number still passes, and a bare number is not required to match the sample', () => {
  const steps = [
    ['cccccccc-cccc-cccc-cccc-cccccccccccc', 8],
    ['12121212-1212-1212-1212-121212121212', 6],
    ['16161616-1616-1616-1616-161616161616', 5],
    ['20202020-2020-2020-2020-202020202020', 5],
    ['50505050-5050-5050-5050-505050505050', 5],
  ] as const

  for (const [scenarioId, stepOrder] of steps) {
    const scenario = STATIC_SCENARIOS.find(item => item.id === scenarioId)!
    const step = getStaticSteps(scenarioId).find(item => item.step_order === stepOrder)!
    assert.match(step.hint_template ?? '', /내 번호를 말해도 됩니다/)
    assert.equal(evalStatic(scenarioId, stepOrder, 'My number is 010-1234-5678.', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, 'My number is 010-9876-5432.', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, 'My number is 212-555-0199.', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, 'My phone number is 646-555-0148.', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, '212-555-0199', scenario.npc_name).goalAchieved, true)
    assert.equal(evalStatic(scenarioId, stepOrder, 'I like pizza today', scenario.npc_name).goalAchieved, false)
  }
})

test('every step has at least two alternate NPC lines', () => {
  for (const scenario of STATIC_SCENARIOS) {
    for (const step of getStaticSteps(scenario.id)) {
      assert.ok(
        (step.npc_line_variants ?? []).length >= 2,
        `${scenario.name} #${step.step_order} variants`,
      )
    }
  }
})

test('wrong answers name the missing words and the common beginner mistake', () => {
  const bag = evaluateLocally({
    userInput: 'I like pizza today',
    expectedKeywords: ['bag', 'bags', 'check'],
    hintTemplate: '짐 개수를 말해요 👉 "One bag, please."',
    npcName: 'MIKE',
    attempt: 1,
    maxAttempts: 2,
    difficulty: 'normal',
    preferredNatural: "I'd like to check one bag, please.",
    npcLine: 'Do you have any bags to check?',
  })
  assert.equal(bag.goalAchieved, false)
  assert.match(bag.feedback, /빠진 말/)
  assert.match(bag.feedback, /please/)

  assert.match(learnerMistakeHint('window seat', 'Could I get a window seat, please?'), /관사 a/)
  assert.match(learnerMistakeHint('two bag please', 'Two bags, please.'), /bags/)
  assert.match(learnerMistakeHint('table two', 'A table for two, please.'), /전치사 for/)
  assert.match(learnerMistakeHint('water', 'Can I have a glass of water, please?'), /please/)
  assert.equal(learnerMistakeHint('I like pizza today', 'Could I get a refill, please?'), '')
  assert.deepEqual(classifyMistakeTypes('I like pizza today', 'Could I get a refill, please?'), [])
  assert.equal(keyShadowPhrase('Can I have a glass of water, please?'), 'glass of water, please')
})

test('listening uses an English voice and reads prices, times, and phone numbers clearly', () => {
  assert.equal(spokenEnglish('That will be $12.50.'), 'That will be 12 dollars and 50 cents.')
  assert.equal(spokenEnglish('Boarding starts at 9:40.'), 'Boarding starts at 9 40.')
  assert.equal(spokenEnglish('My flight is at 2 PM.'), 'My flight is at 2 PM.')
  assert.equal(
    spokenEnglish('My number is 010-1234-5678.'),
    'My number is zero one zero, one two three four, five six seven eight.',
  )
  assert.equal(spokenEnglish('The rate today is 1,350 won to the dollar.'), 'The rate today is 1350 won to the dollar.')
  assert.equal(spokenEnglish('My room number is 1204.'), 'My room number is one two zero four.')
  assert.equal(spokenEnglish('Room 1204, please.'), 'Room one two zero four, please.')
  assert.equal(beginnerRate(0.5), 0.7)
  assert.equal(beginnerRate(0.75), 0.75)

  const koreanOnly = [{ name: 'Korean', lang: 'ko-KR', default: true }]
  assert.equal(pickEnglishVoice(koreanOnly, 'SARAH'), null)

  const mixed = [
    { name: 'Korean', lang: 'ko-KR', default: true },
    { name: 'Google US English Male', lang: 'en-US' },
    { name: 'Google US English Female', lang: 'en-US' },
  ]
  assert.equal(pickEnglishVoice(mixed, 'SARAH')?.name, 'Google US English Female')
  assert.equal(pickEnglishVoice(mixed, 'MIKE')?.name, 'Google US English Male')
  assert.equal(pickEnglishVoice(mixed, 'LUCY')?.name, 'Google US English Female')
  assert.equal(pickEnglishVoice(mixed, 'CHEN')?.name, 'Google US English Male')
})

test('earlier travel answers still pass after the natural-line review', () => {
  const kept = [
    ['22222222-2222-2222-2222-222222222222', 4, 'Okay, I understand. Large liquids cannot go in my carry-on.'],
    ['11111111-1111-1111-1111-111111111111', 9, 'Yes, please. The check, please.'],
    ['44444444-4444-4444-4444-444444444444', 14, 'Okay, the name is correct.'],
    ['55555555-5555-5555-5555-555555555555', 11, 'Yes, a receipt please.'],
    ['66666666-6666-6666-6666-666666666666', 13, 'Thank you. I have the bag.'],
    ['88888888-8888-8888-8888-888888888888', 4, 'Yes, sauce, please.'],
    ['cccccccc-cccc-cccc-cccc-cccccccccccc', 8, 'You can call me at this number.'],
    ['12121212-1212-1212-1212-121212121212', 6, 'You can reach me at this number.'],
    ['19191919-1919-1919-1919-191919191919', 4, 'I received a hot coffee.'],
    ['20202020-2020-2020-2020-202020202020', 5, 'You can call me at this number.'],
    ['25252525-2525-2525-2525-252525252525', 2, 'I have a nut allergy.'],
    ['39393939-3939-3939-3939-393939393939', 2, 'A flight, please.'],
    ['39393939-3939-3939-3939-393939393939', 12, 'Thank you, you too!'],
    ['bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 12, 'Thank you so much. You too!'],
    ['48484848-4848-4848-4848-484848484848', 3, 'Self parking, please.'],
    ['50505050-5050-5050-5050-505050505050', 5, 'You can reach me at this number.'],
    ['51515151-5151-5151-5151-515151515151', 12, 'Thank you, you too!'],
  ] as const

  for (const [scenarioId, stepOrder, answer] of kept) {
    const scenario = STATIC_SCENARIOS.find(item => item.id === scenarioId)!
    assert.equal(
      evalStatic(scenarioId, stepOrder, answer, scenario.npc_name).goalAchieved,
      true,
      `${scenario.name} #${stepOrder} kept: ${answer}`,
    )
  }
})

test('every model sentence and every hint answer passes, while unrelated answers stay blocked', () => {
  assert.equal(STATIC_SCENARIOS.length, 54)
  assert.equal(STATIC_STEPS.length, 680)

  for (const scenario of STATIC_SCENARIOS) {
    for (const step of getStaticSteps(scenario.id)) {
      if (step.natural_expression) {
        assert.equal(
          evalStatic(scenario.id, step.step_order, step.natural_expression, scenario.npc_name).goalAchieved,
          true,
          `${scenario.name} #${step.step_order} natural: ${step.natural_expression}`,
        )
      }
      for (const answer of hintAnswers(step.hint_template)) {
        const spoken = fillHintAnswer(answer)
        assert.equal(
          evalStatic(scenario.id, step.step_order, spoken, scenario.npc_name).goalAchieved,
          true,
          `${scenario.name} #${step.step_order} hint: ${spoken}`,
        )
      }
      assert.equal(
        evalStatic(scenario.id, step.step_order, 'I like pizza today', scenario.npc_name).goalAchieved,
        false,
        `${scenario.name} #${step.step_order} pizza`,
      )
    }
  }

  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 14, 'No, I did not leave a jacket.', 'SARAH').goalAchieved, true)
  assert.equal(evalStatic('33333333-3333-3333-3333-333333333333', 3, 'What is the wifi password?', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 14, 'I like pizza today', 'SARAH').goalAchieved, false)
  assert.equal(evalStatic('33333333-3333-3333-3333-333333333333', 3, 'I want a room please', 'EMMA').goalAchieved, false)
})

function naturalVariants(text: string) {
  const base = text.trim()
  const out: string[] = []
  const push = (value: string) => {
    const clean = value.replace(/\s+/g, ' ').trim()
    if (clean && clean.toLowerCase() !== base.toLowerCase() && !out.some(item => item.toLowerCase() === clean.toLowerCase())) out.push(clean)
  }
  push(base.replace(/,?\s*please[.!?]*$/i, '').replace(/[.!?]+$/, ''))
  if (!/\bplease\b/i.test(base)) push(`${base.replace(/[.!?]+$/, '')}, please.`)
  push(base
    .replace(/\bthank you\b/gi, 'thanks')
    .replace(/\bI did not\b/g, "I didn't")
    .replace(/\bWhat is\b/g, "What's")
    .replace(/\bI would\b/g, "I'd")
    .replace(/\bI am\b/g, "I'm"))
  push(base.replace(/\bfor two\b/i, 'for 2'))
  push(base.replace(/^(A|An|The)\s+/i, ''))
  push(`Please, ${base.replace(/[.!?]+$/, '').replace(/,?\s*please$/i, '')}.`)
  return out.slice(0, 3)
}

test('natural variants pass across every step, while wrong or incomplete answers stay blocked', () => {
  let checked = 0
  for (const scenario of STATIC_SCENARIOS) {
    for (const step of getStaticSteps(scenario.id)) {
      const source = step.natural_expression || hintAnswers(step.hint_template)[0]
      assert.ok(source, `${scenario.name} #${step.step_order}`)
      const variants = naturalVariants(source)
      assert.ok(variants.length >= 2, `${scenario.name} #${step.step_order} variants`)
      for (const text of variants) {
        checked++
        assert.equal(
          evalStatic(scenario.id, step.step_order, text, scenario.npc_name).goalAchieved,
          true,
          `${scenario.name} #${step.step_order} variant: ${text}`,
        )
      }
      assert.equal(evalStatic(scenario.id, step.step_order, 'I like pizza today', scenario.npc_name).goalAchieved, false)
    }
  }
  assert.ok(checked >= 680 * 2)

  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 14, "I didn't leave a jacket.", 'SARAH').goalAchieved, true)
  assert.equal(evalStatic('33333333-3333-3333-3333-333333333333', 3, "What's the wifi password?", 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('33333333-3333-3333-3333-333333333333', 3, 'Could you tell me the wifi password?', 'EMMA').goalAchieved, true)
  assert.equal(evalStatic('44444444-4444-4444-4444-444444444444', 9, 'No thanks.', 'LUCY').goalAchieved, true)
  assert.equal(evalStatic('50505050-5050-5050-5050-505050505050', 8, 'Yes.', 'SARAH').goalAchieved, true)
  assert.equal(evalStatic('53535353-5353-5353-5353-535353535353', 5, 'No, thanks.', 'CHEN').goalAchieved, true)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 2, 'Yes', 'SARAH').goalAchieved, false)
  assert.equal(evalStatic('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2, 'I need to go to my room.', 'EMMA').goalAchieved, false)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 1, 'I like pizza today', 'SARAH').goalAchieved, false)
})

test('npc reactions follow greeting, guidance, praise, and confusion', () => {
  assert.equal(reactionForLine('Good morning! How can I help you today?').gesture, 'smile')
  assert.equal(reactionForLine('Security is on the left, after the check-in counters.').gesture, 'guide')
  assert.equal(reactionForAnswer({ goalAchieved: false, score: 10, userInput: 'pizza' }).gesture, 'puzzled')
  assert.equal(reactionForAnswer({
    goalAchieved: true,
    score: 88,
    userInput: "I'd like to check in, please.",
  }).gesture, 'praise')
  assert.equal(reactionForAnswer({
    goalAchieved: true,
    score: 78,
    feedback: '뜻은 통해요. 단어만 말하면 짧고 예의가 빠져요.',
    userInput: 'Check in',
  }).gesture, 'smile')
  assert.equal(reactionForHint().gesture, 'guide')
  assert.equal(reactionForWaiting().gesture, 'listen')
})

function memoryStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value) },
    removeItem: (key: string) => { data.delete(key) },
  }
}

test('weakness types are stored locally and decide which review comes first', () => {
  const storage = memoryStorage()
  const previousWindow = globalThis.window
  Object.defineProperty(globalThis, 'window', { value: { localStorage: storage }, configurable: true })
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true })
  try {
    assert.deepEqual(classifyMistakeTypes('window seat', 'Could I get a window seat, please?'), ['article', 'polite'])
    assert.deepEqual(classifyMistakeTypes('two bag please', 'Two bags, please.'), ['plural'])
    assert.deepEqual(classifyMistakeTypes('table two', 'A table for two, please.'), ['article', 'preposition', 'polite'])

    saveLocalMistake({
      scenarioId: 'cafe',
      stepId: 'latte',
      wrongInput: 'latte',
      correctExpression: 'Can I have a latte, please?',
      context: 'What can I get you?',
    })
    saveLocalMistake({
      scenarioId: 'bags',
      stepId: 'bags',
      wrongInput: 'two bag please',
      correctExpression: 'Two bags, please.',
      context: 'How many bags?',
    })
    saveLocalMistake({
      scenarioId: 'cafe',
      stepId: 'latte',
      wrongInput: 'coffee',
      correctExpression: 'Can I have a latte, please?',
      context: 'What can I get you?',
    })

    const queue = readReviewQueue()
    assert.equal(queue[0]?.step_id, 'latte')
    assert.equal(queue[0]?.mistake_count, 2)
    assert.ok(queue[0]?.mistake_types?.includes('article'))
    assert.equal(topMistakeType(queue), 'article')

    storage.setItem('tq_local_mistakes', '{broken')
    const restored = readReviewQueue()
    assert.equal(restored.length, 2)
    assert.equal(restored[0]?.step_id, 'latte')

    markLocalMistakeMastered('cafe', 'latte')
    assert.equal(readReviewQueue().some(item => item.step_id === 'latte'), false)
  } finally {
    Object.defineProperty(globalThis, 'window', { value: previousWindow, configurable: true })
  }
})

test('each scenario stores two or three key expressions from its own lines', () => {
  assert.equal(Object.keys(SCENARIO_KEY_EXPRESSIONS).length, 54)
  for (const scenario of STATIC_SCENARIOS) {
    const keys = SCENARIO_KEY_EXPRESSIONS[scenario.id]
    assert.ok(keys && keys.length >= 2 && keys.length <= 3, scenario.name)
    const lines = new Set(getStaticSteps(scenario.id).map(step => step.natural_expression))
    for (const key of keys) assert.ok(lines.has(key), `${scenario.name}: ${key}`)
    assert.deepEqual(pickKeyExpressions(getStaticSteps(scenario.id)), keys)
  }
})

test('scenario order follows sentence length and word difficulty', () => {
  const ranked = [...STATIC_SCENARIOS].sort((a, b) => a.order_index - b.order_index)
  assert.deepEqual(ranked.map(scenario => scenario.order_index), ranked.map((_, index) => index + 1))
  const bands = { easy: [] as number[], normal: [] as number[], hard: [] as number[] }
  const lengths = { easy: [] as number[], normal: [] as number[], hard: [] as number[] }
  for (const scenario of ranked) {
    const band = difficultyBand(scenario.order_index)
    const metrics = scenarioDifficulty(getStaticSteps(scenario.id))
    bands[band].push(metrics.score)
    lengths[band].push(metrics.avgAnswer)
  }
  const avg = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
  assert.ok(avg(bands.easy) < avg(bands.normal), 'easy scenarios should be shorter or simpler than normal')
  assert.ok(avg(bands.normal) < avg(bands.hard), 'normal scenarios should be shorter or simpler than hard')
  assert.ok(avg(lengths.easy) <= avg(lengths.normal), 'easy answers should not be longer than normal')
  assert.ok(avg(lengths.normal) <= avg(lengths.hard), 'normal answers should not be longer than hard')
})

test('all 54 scenarios keep 680 steps and a portrait for every gesture', () => {
  assert.equal(STATIC_SCENARIOS.length, 54)
  assert.equal(STATIC_STEPS.length, 680)

  for (const scenario of STATIC_SCENARIOS) {
    assert.ok(SCENARIO_SLUG[scenario.id], scenario.id)
    assert.ok(getSceneUrl(scenario.id, 1, 'neutral'), scenario.name)
    for (const gesture of PORTRAIT_GESTURES) {
      const url = getPortraitUrl(scenario.npc_name, gesture)
      assert.ok(url, `${scenario.npc_name} ${gesture}`)
      assert.equal(existsSync(join(process.cwd(), 'public', url!)), true, url)
    }
  }

  assert.equal(getSceneUrl('11111111-1111-1111-1111-111111111111', 1, 'thinking'), '/assets/restaurant/order-mistake.webp')
  assert.equal(getSceneUrl('11111111-1111-1111-1111-111111111111', 1, 'happy'), '/assets/restaurant/order-done.webp')
  assert.equal(getSceneUrl('22222222-2222-2222-2222-222222222222', 1, 'thinking'), '/assets/airport/mistake.webp')
  assert.equal(getSceneUrl('33333333-3333-3333-3333-333333333333', 1, 'thinking'), '/assets/hotel/main.webp')
  assert.equal(getSceneUrl('44444444-4444-4444-4444-444444444444', 1, 'happy'), '/assets/cafe/main.webp')
  assert.equal(getSceneUrl('77777777-7777-7777-7777-777777777777', 1, 'thinking'), '/assets/pharmacy/main.webp')

  const scenes = new Set<string>()
  for (const scenario of STATIC_SCENARIOS) {
    for (const step of getStaticSteps(scenario.id)) {
      for (const expression of ['neutral', 'happy', 'okay', 'surprised', 'thinking', 'sad'] as const) {
        const url = getSceneUrl(scenario.id, step.step_order, expression)
        if (url) scenes.add(url)
      }
    }
  }
  assert.ok(scenes.size >= 10)
  for (const url of scenes) {
    const file = join(process.cwd(), 'public', url)
    assert.equal(existsSync(file), true, url)
    assert.ok(statSync(file).size <= 200_000, `${url} is ${statSync(file).size} bytes`)
  }
})

test('listening choices reject easy or ambiguous wrong answers', () => {
  const bad = listenChoiceIssues({
    prompt: 'What can I get started for you today?',
    answer: '음료를 주문해 달라는 말입니다.',
    distractors: ['네', '비행기 표를 보여 달라는 말입니다.'],
  })
  assert.ok(bad.some(issue => issue.includes('길이')))
  assert.ok(bad.some(issue => issue.includes('주제')))

  const ambiguous = listenChoiceIssues({
    prompt: 'What can I get started for you today?',
    answer: '음료를 주문해 달라는 말입니다.',
    distractors: ['음료를 주문해 달라는 말입니다.', '음료를 주문해 달라는 말이에요.'],
  })
  assert.ok(ambiguous.some(issue => issue.includes('같') || issue.includes('애매')))

  const good = listenChoiceIssues({
    prompt: 'What can I get started for you today?',
    answer: '음료를 주문해 달라는 말입니다.',
    distractors: ['음료 대신 디저트를 주문해 달라는 말입니다.', '주문한 음료를 다시 만들어 달라는 말입니다.'],
  })
  assert.deepEqual(good, [])

  for (const item of LISTEN_CHOICES) {
    assert.deepEqual(listenChoiceIssues(item), [], item.prompt)
  }
})

test('hard mode accepts a free paraphrase in every scenario and still rejects unrelated answers', () => {
  assert.equal(STATIC_SCENARIOS.length, 54)
  for (const scenario of STATIC_SCENARIOS) {
    const step = getStaticSteps(scenario.id)[0]
    const free = hardFreeAnswer(step.natural_expression ?? '')
    assert.notEqual(free.replace(/[.!?]/g, '').toLowerCase(), (step.natural_expression ?? '').replace(/[.!?]/g, '').toLowerCase())
    assert.equal(
      evalStatic(scenario.id, step.step_order, free, scenario.npc_name, 'hard').goalAchieved,
      true,
      `${scenario.name} free: ${free}`,
    )
    assert.equal(
      evalStatic(scenario.id, step.step_order, 'I like pizza today', scenario.npc_name, 'hard').goalAchieved,
      false,
      `${scenario.name} pizza`,
    )
    assert.equal(
      evalStatic(scenario.id, step.step_order, 'The weather is nice today.', scenario.npc_name, 'hard').goalAchieved,
      false,
      `${scenario.name} weather`,
    )
  }

  assert.equal(evalStatic('44444444-4444-4444-4444-444444444444', 1, 'Could I have a latte, please?', 'LUCY', 'hard').goalAchieved, true)
  assert.equal(evalStatic('44444444-4444-4444-4444-444444444444', 1, "I'd like a coffee, please.", 'LUCY', 'hard').goalAchieved, true)
  assert.equal(evalStatic('44444444-4444-4444-4444-444444444444', 1, 'Can I get a latte, please?', 'LUCY', 'hard').goalAchieved, true)
  assert.equal(evalStatic('47474747-4747-4747-4747-474747474747', 1, 'Could I have the menu, please?', 'LUCY', 'hard').goalAchieved, false)
  assert.equal(evalStatic('30303030-3030-3030-3030-303030303030', 1, 'I want a hotel room, please.', 'JAMES', 'hard').goalAchieved, false)
  assert.equal(evalStatic('20202020-2020-2020-2020-202020202020', 1, 'Can I get a taxi, please?', 'JAMES', 'hard').goalAchieved, false)
  assert.equal(evalStatic('11111111-1111-1111-1111-111111111111', 12, 'Can I get a taxi, please?', 'SARAH', 'hard').goalAchieved, true)
})

test('another step model sentence does not pass a different content question', () => {
  const ignore = new Set(['yes', 'please', 'thank', 'thanks', 'okay', 'have', 'want', 'need', 'like', 'could', 'would', 'the', 'and', 'for', 'you', 'your', 'this', 'that', 'fine', 'will'])
  const words = (text: string) => text.toLowerCase().match(/[a-z']+/g)?.flatMap(word => {
    if (word.length <= 2 || ignore.has(word)) return []
    const stem = word.replace(/(ing|ed|s)$/i, '')
    return stem.length > 2 && stem !== word ? [word, stem] : [word]
  }) ?? []
  const sameTopic = (left: string[], right: Set<string>) => left.some(word => right.has(word) || ((word === 'bag' || word === 'bags' || word === 'luggage') && ['bag', 'bags', 'luggage'].some(item => right.has(item))))
  let checked = 0
  for (const scenario of STATIC_SCENARIOS) {
    const steps = getStaticSteps(scenario.id)
    for (const target of steps) {
      const targetWords = new Set(words(`${target.npc_line} ${target.hint_template ?? ''} ${target.natural_expression ?? ''}`))
      for (const source of steps) {
        if (source.step_order === target.step_order || !source.natural_expression) continue
        const answerWords = words(source.natural_expression).filter(word => !['much', 'too', 'soon', 'welcome', 'all', 'sure', 'will', 'helps', 'fine', 'look', 'great', 'was'].includes(word))
        if (answerWords.length < 2) continue
        if (sameTopic(answerWords, targetWords)) continue
        checked++
        assert.equal(
          evalStatic(scenario.id, target.step_order, source.natural_expression, scenario.npc_name, 'hard').goalAchieved,
          false,
          `${scenario.name} #${target.step_order} accepted #${source.step_order}: ${source.natural_expression}`,
        )
      }
    }
  }
  assert.ok(checked > 100)
  assert.equal(evalStatic('44444444-4444-4444-4444-444444444444', 1, 'Could I have a latte, please?', 'LUCY', 'hard').goalAchieved, true)
  assert.equal(evalStatic('26262626-2626-2626-2626-262626262626', 1, "I'll pay by card, please.", 'CHEN', 'hard').goalAchieved, false)
})

test('each scenario has one careful culture tip', () => {
  assert.equal(Object.keys(SCENARIO_CULTURE_TIPS).length, 54)
  for (const scenario of STATIC_SCENARIOS) {
    const tip = SCENARIO_CULTURE_TIPS[scenario.id]
    assert.ok(tip && tip.length >= 12 && tip.length <= 90, scenario.name)
    assert.equal(tip.includes('\n'), false, scenario.name)
    assert.equal(/반드시|무조건|항상/.test(tip), false, tip)
    assert.equal(/확인하면 헤매기 쉽습니다|말하면 찾기 쉬운 곳이/.test(tip), false, tip)
  }
  assert.match(SCENARIO_CULTURE_TIPS['14141414-1414-1414-1414-141414141414'], /미리 확인해 두면 헤매지 않습니다/)
  assert.match(SCENARIO_CULTURE_TIPS['11111111-1111-1111-1111-111111111111'], /팁/)
  assert.match(SCENARIO_CULTURE_TIPS['33333333-3333-3333-3333-333333333333'], /How are you/)
  assert.match(SCENARIO_CULTURE_TIPS['eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'], /줄/)
})

test('local learning records count first tries, hints, review wins, and streak days', () => {
  const storage = memoryStorage()
  const previousWindow = globalThis.window
  Object.defineProperty(globalThis, 'window', { value: { localStorage: storage }, configurable: true })
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true })
  try {
    recordFirstAttempt(false)
    recordFirstAttempt(true)
    recordHintUse()
    recordHintUse()
    const stats = readLocalStats()
    assert.equal(stats.firstAttempts, 2)
    assert.equal(stats.firstCorrect, 1)
    assert.equal(firstAttemptRate(stats), 50)
    assert.equal(stats.hints, 2)

    saveLocalMistake({
      scenarioId: 'cafe',
      stepId: 'latte',
      wrongInput: 'coffee',
      correctExpression: 'Can I have a latte, please?',
      context: 'What can I get you?',
    })
    markLocalMistakeMastered('cafe', 'latte')
    assert.equal(readReviewQueue().length, 0)
    assert.equal(readMasteredLocalMistakes().length, 1)
    assert.equal(readMasteredLocalMistakes()[0]?.correct_count, 1)

    const day1 = new Date('2026-12-27T12:00:00')
    const day2 = new Date('2026-12-28T12:00:00')
    const day4 = new Date('2026-12-30T12:00:00')
    assert.equal(recordSpokenSentence(day1).streak, 1)
    assert.equal(recordSpokenSentence(day2).streak, 2)
    assert.deepEqual(readLocalDaily(day2).activityDates, ['2026-12-27', '2026-12-28'])
    assert.equal(recordSpokenSentence(day4).streak, 1)
    assert.equal(calculateXP(800, 1, 1), 1100)
  } finally {
    Object.defineProperty(globalThis, 'window', { value: previousWindow, configurable: true })
  }
})

test('translate responses with an empty body do not throw', async () => {
  assert.equal(await readTranslation(new Response(null, { status: 204 })), '')
  assert.equal(await readTranslation(new Response('', { status: 200 })), '')
  assert.equal(await readTranslation(new Response('{"translation":"안녕하세요"}', { status: 200 })), '안녕하세요')
})

test('slow or offline scoring falls back instead of waiting forever', async () => {
  const original = globalThis.fetch
  globalThis.fetch = ((_input, init) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
  })) as typeof fetch
  const started = Date.now()
  await assert.rejects(() => fetchWithTimeout('/api/chat', { method: 'POST' }, 40))
  assert.ok(Date.now() - started < 1000)
  globalThis.fetch = original

  const scene = readFileSync(join(process.cwd(), 'app/scenario/[id]/GameScene.tsx'), 'utf8')
  const dialogue = readFileSync(join(process.cwd(), 'components/NPCDialogue.tsx'), 'utf8')
  assert.match(scene, /evaluateLocally\(/)
  assert.match(scene, /기기에서 채점했어요/)
  assert.match(scene, /fetchWithTimeout\('\/api\/chat'/)
  assert.match(dialogue, /fetchWithTimeout\('\/api\/tts'/)
  assert.match(dialogue, /fetchWithTimeout\('\/api\/translate'/)
})

test('service worker caches only stable pages and logout can clear them', () => {
  const worker = readFileSync(join(process.cwd(), 'public/sw.js'), 'utf8')
  const dashboard = readFileSync(join(process.cwd(), 'app/dashboard/DashboardClient.tsx'), 'utf8')
  const profile = readFileSync(join(process.cwd(), 'app/profile/ProfileClient.tsx'), 'utf8')
  assert.doesNotMatch(worker, /\/dashboard/)
  assert.match(worker, /response\.ok && !response\.redirected/)
  assert.match(worker, /redirect: 'manual'/)
  assert.match(worker, /tq-clear-cache/)
  assert.match(dashboard, /clearAppCache\(/)
  assert.match(profile, /clearAppCache\(/)
})

test('scenario lines keep punctuation, prices, and Korean hint numbers aligned', () => {
  assert.deepEqual(contentAccuracyIssues(STATIC_STEPS), [])
})

test('dialogue, shadowing, and result screens expose screen-reader labels', () => {
  const dialogue = readFileSync(join(process.cwd(), 'components/NPCDialogue.tsx'), 'utf8')
  const input = readFileSync(join(process.cwd(), 'components/UserInput.tsx'), 'utf8')
  const scene = readFileSync(join(process.cwd(), 'app/scenario/[id]/GameScene.tsx'), 'utf8')
  const history = readFileSync(join(process.cwd(), 'components/HistoryPanel.tsx'), 'utf8')
  const result = readFileSync(join(process.cwd(), 'components/ResultClient.tsx'), 'utf8')
  const drill = readFileSync(join(process.cwd(), 'components/ReviewDrill.tsx'), 'utf8')

  assert.match(dialogue, /aria-live="polite"/)
  assert.match(dialogue, /aria-label="다시 듣기"/)
  assert.match(dialogue, /aria-label=\{`\$\{npcName\} 대사`\}/)
  assert.match(input, /aria-label="영어로 답해 보세요"/)
  assert.match(input, /aria-label=\{[\s\S]*음성으로 말하기/)
  assert.match(input, /role="alert"/)
  assert.match(scene, /aria-labelledby="turn-result-heading"/)
  assert.match(scene, /resultCardRef\.current\?\.focus\(\)/)
  assert.match(scene, /aria-label=\{easierShadow \? '핵심 표현만 따라 적어 보세요' : '모범 문장을 글자로 따라 적어 보세요'\}/)
  assert.match(history, /aria-label="대화 기록 닫기"/)
  assert.match(scene, /role="alert"/)
  assert.match(result, /aria-live="polite"/)
  assert.match(result, /headingRef\.current\?\.focus\(\)/)
  assert.match(drill, /aria-label="들은 문장을 따라 말해 보세요"/)
  assert.match(drill, /aria-label="힌트 없이 영어로 말해 보세요"/)
})
