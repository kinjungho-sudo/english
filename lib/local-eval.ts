import { compareSpeech, learnerMistakeHint } from '@/lib/speak-feedback'
import { checkEntities, politenessNote } from '@/lib/entity-check'
import { allowsCountHomophone, allowsTimeHomophone, canonicalForMatch, keywordExpectsTwo } from '@/lib/learner-text'

type LocalEvalInput = {
  userInput: string
  expectedKeywords: string[]
  hintTemplate: string | null
  npcName: string
  attempt: number
  maxAttempts: number
  difficulty: string
  preferredNatural?: string | null
  npcLine?: string | null
}

function samePhrase(a: string, b: string) {
  const clean = (value: string) => value.toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim()
  return Boolean(a && b && clean(a) === clean(b))
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'please', 'i', 'id', 'im', 'ill', 'ive', 'can', 'could', 'would', 'should',
  'like', 'have', 'has', 'had', 'to', 'for', 'my', 'me', 'you', 'your', 'yours', 'is', 'it', 'its',
  'this', 'that', 'just', 'thank', 'thanks', 'okay', 'ok', 'sure', 'of', 'and', 'or',
  'with', 'some', 'get', 'want', 'need', 'do', 'does', 'did', 'be', 'am', 'are', 'was', 'were',
  'will', 'there', 'too', 'so', 'very', 'really', 'much', 'many', 'any', 'all', 'not',
])

const CONFLICT_GROUPS = [
  ['window', 'aisle'],
  ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
  ['hot', 'iced', 'cold', 'warm'],
  ['small', 'medium', 'large', 'xl'],
  ['cash', 'card', 'credit', 'debit'],
  ['together', 'separately', 'split'],
  ['black', 'white', 'navy', 'blue', 'red'],
  ['water', 'coke', 'coffee', 'juice', 'tea', 'latte', 'americano', 'cappuccino'],
  ['pasta', 'burger'],
  ['tourism', 'business', 'vacation'],
  ['jacket', 'shirt', 'pants', 'shoes', 'sneakers', 'dress'],
  ['oat', 'regular'],
  ['refund', 'exchange'],
  ['eggs', 'oatmeal'],
  ['coffee', 'tea'],
  ['sleeve', 'lid'],
  ['straw', 'stirrer'],
  ['arriving', 'departing', 'arrival', 'departure'],
  ['sandwich', 'pasta'],
  ['phone', 'bag', 'wallet'],
  ['won', 'dollars', 'euros'],
  ['pasta', 'salad'],
  ['water', 'snack'],
  ['data', 'calls'],
  ['regular', 'express'],
  ['shirts', 'jacket', 'pants'],
  ['lost', 'extra'],
  ['hotel', 'airport', 'station', 'times'],
  ['headache', 'cold', 'fever', 'cough'],
  ['subway', 'museum'],
  ['walk', 'taxi'],
  ['same', 'else'],
  ['bus', 'boat', 'flight'],
  ['wait', 'leave'],
  ['face', 'body'],
  ['vegetarian', 'meat'],
  ['30', '50', 'thirty', 'fifty'],
  ['shuttle', 'taxi'],
  ['pasta', 'salad', 'burger'],
  ['overnight', 'hourly'],
  ['valet', 'self'],
  ['inside', 'outside'],
  ['perfume', 'chocolate'],
  ['quieter', 'earplugs'],
]

function tokenize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean)
}

function contentTokens(text: string) {
  return tokenize(text).filter(token => !STOPWORDS.has(token.replace(/'/g, '')) && token.length > 1)
}

function hasConflict(userInput: string, candidate: string) {
  const user = new Set(tokenize(userInput))
  const cand = new Set(tokenize(candidate))
  for (const group of CONFLICT_GROUPS) {
    const userHits = group.filter(item => user.has(item))
    const candHits = group.filter(item => cand.has(item))
    if (userHits.length && candHits.length && !userHits.some(item => candHits.includes(item))) {
      return true
    }
  }

  const userYes = user.has('yes')
  const userNo = user.has('no') || user.has('nothing') || user.has('none')
  const candYes = cand.has('yes')
  const candNo = cand.has('no') || cand.has('nothing') || cand.has('none')
  if ((userYes && candNo && !candYes) || (userNo && candYes && !candNo)) return true

  const userHere = /\bfor here\b/.test(userInput.toLowerCase())
  const userToGo = /\bto go\b/.test(userInput.toLowerCase())
  const candHere = /\bfor here\b/.test(candidate.toLowerCase())
  const candToGo = /\bto go\b/.test(candidate.toLowerCase())
  if ((userHere && candToGo) || (userToGo && candHere)) return true

  const userNoMilk = /\bno milk\b/.test(userInput.toLowerCase()) || /\bwithout milk\b/.test(userInput.toLowerCase())
  const candMilkChoice = /\b(oat|regular) milk\b/.test(candidate.toLowerCase())
  if (userNoMilk && candMilkChoice) return true

  const userCarry = /\bcarry-?on\b/.test(userInput.toLowerCase()) || /\bno bags\b/.test(userInput.toLowerCase())
  const candChecked = /\bcheck(?:ed|ing)?\b/.test(candidate.toLowerCase()) && /\bbags?\b/.test(candidate.toLowerCase())
  return userCarry && candChecked
}

function preservesMeaning(userInput: string, candidate: string) {
  if (!candidate.trim() || hasConflict(userInput, candidate)) return false
  const userContent = contentTokens(userInput)
  const candidateTokens = new Set(contentTokens(candidate))
  if (!userContent.length) {
    return contentTokens(candidate).length === 0
  }
  return userContent.some(token => candidateTokens.has(token))
}

function polishLearnerPhrase(userInput: string) {
  const raw = userInput.trim().replace(/\s+/g, ' ')
  if (!raw) return raw

  let text = raw.charAt(0).toUpperCase() + raw.slice(1)
  text = text.replace(/[.!?]+$/, '')
  const lower = text.toLowerCase().replace(/,/g, ' ').replace(/\s+/g, ' ').trim()
  const question = /\?$/.test(raw.trim()) || /^(can|could|would|may|do|does|is|are|what|where|how)\b/i.test(raw.trim())

  if (/^table for /.test(lower)) {
    text = `A table for ${lower.replace(/^table for /, '')}`
  } else if (/^(window|aisle)( seat)?( please)?$/.test(lower)) {
    const seat = lower.startsWith('window') ? 'window' : 'aisle'
    text = `Could I get ${seat === 'aisle' ? 'an' : 'a'} ${seat} seat`
  } else if (/^just one( thank you)?$/.test(lower)) {
    text = 'A table for one'
  } else if (/^(small|medium|large)( please)?$/.test(lower)) {
    text = `Could I get a ${lower.split(' ')[0]}`
  } else if (/^(hot|iced)( please)?$/.test(lower)) {
    text = `Could I get that ${lower.split(' ')[0]}`
  } else if (/^(card|cash)$/.test(lower)) {
    text = `${lower.charAt(0).toUpperCase()}${lower.slice(1)}, please`
  } else if (/^for here( please)?$/.test(lower)) {
    text = "I'll have it for here"
  } else if (/^to go( please)?$/.test(lower)) {
    text = "I'll take it to go"
  } else if (/^no milk( please)?$/.test(lower)) {
    text = 'No milk, please'
  } else if (/^(regular|oat) milk( please)?$/.test(lower)) {
    text = `${lower.startsWith('oat') ? 'Oat' : 'Regular'} milk is fine`
  } else if (/^separately( please)?$/.test(lower)) {
    text = 'Separate checks, please'
  } else if (/^together( please)?$/.test(lower)) {
    text = 'One check is fine'
  } else if (/^i would like to wait( please)?$/.test(lower)) {
    text = 'I would like to wait'
  } else if (/^i would like to leave my bags( please)?$/.test(lower)) {
    text = 'I would like to leave my bags'
  } else if (/^spf (30|50)( please)?$/.test(lower)) {
    text = `SPF ${lower.includes('50') ? '50' : '30'}, please`
  } else if (/^for my (face|body)( please)?$/.test(lower)) {
    text = `For my ${lower.includes('body') ? 'body' : 'face'}, please`
  } else if (/^i would like vegetarian food( please)?$/.test(lower)) {
    text = 'I would like vegetarian food'
  } else if (/^i eat meat( please)?$/.test(lower)) {
    text = 'I eat meat'
  } else if (/^the same drink( please)?$/.test(lower)) {
    text = 'The same drink, please'
  } else if (/^something else( please)?$/.test(lower)) {
    text = 'Something else, please'
  } else if (/^could i get a refill( please)?$/.test(lower)) {
    text = 'Could I get a refill, please'
  } else if (/^(overnight|hourly) parking( please)?$/.test(lower)) {
    text = `${lower.startsWith('hourly') ? 'Hourly' : 'Overnight'} parking, please`
  } else if (/^(valet|self) parking( please)?$/.test(lower)) {
    text = `${lower.startsWith('self') ? 'Self' : 'Valet'} parking, please`
  } else if (/^(inside|outside)( please)?$/.test(lower)) {
    text = `${lower.startsWith('outside') ? 'Outside' : 'Inside'}, please`
  } else if (/^(small|large) bandages( please)?$/.test(lower)) {
    text = `${lower.startsWith('large') ? 'Large' : 'Small'} bandages, please`
  } else if (/^a quieter room( please)?$/.test(lower)) {
    text = 'A quieter room, please'
  } else if (/^earplugs( please)?$/.test(lower)) {
    text = 'Earplugs, please'
  } else if (/^i am looking for (perfume|chocolate)( please)?$/.test(lower)) {
    text = `I am looking for ${lower.includes('chocolate') ? 'chocolate' : 'perfume'}, please`
  } else if (/^a (small|large) size( please)?$/.test(lower)) {
    text = `A ${lower.includes('large') ? 'large' : 'small'} size, please`
  } else if (/^yes,? the cake( please)?$/.test(lower)) {
    text = 'Yes, the cake, please'
  } else if (/^i am arriving\.?$/.test(lower) || /^i'm arriving\.?$/.test(lower)) {
    text = 'I am arriving today'
  } else if (/^i am departing\.?$/.test(lower) || /^i'm departing\.?$/.test(lower)) {
    text = 'I am departing today'
  } else if (/^i found it\.?$/.test(lower)) {
    text = 'Yes, I found it'
  } else if (/^it'?s (.+)$/.test(lower)) {
    text = `My name is ${lower.replace(/^it'?s /, '')}`
  } else if (/^no thank you$/.test(lower) || /^no thanks$/.test(lower)) {
    text = 'No, thank you'
  } else if (/^thank you$/.test(lower) || /^thanks$/.test(lower)) {
    text = 'Thank you so much'
  }

  if (!/\bplease\b/i.test(text) && !/^no,/i.test(text) && !/^thank you/i.test(text)) {
    text = `${text}, please`
  }
  const ask = question || /^(can|could|would|may|do|does|is|are|what|where|how)\b/i.test(text)
  text += ask ? '?' : (raw.trim().endsWith('!') ? '!' : '.')

  if (!samePhrase(text, userInput)) return text
  return userInput.trim()
}

export function pickNaturalExpression(userInput: string, suggested: string, preferred?: string | null) {
  const options = [preferred, suggested]
    .map(value => (value || '').trim())
    .filter(Boolean)

  for (const option of options) {
    if (!samePhrase(option, userInput) && preservesMeaning(userInput, option)) {
      return option
    }
  }

  const polished = polishLearnerPhrase(userInput)
  if (polished && !samePhrase(polished, userInput)) return polished
  return polished || options[0] || suggested
}

export type LocalEvalResult = {
  goalAchieved: boolean
  partialPass: boolean
  score: number
  npcResponse: string
  feedback: string
  correction: string | null
  naturalExpression: string
  advanceToNext: boolean
}

const FILLER_KEYWORDS = new Set([
  'a', 'an', 'the', 'please', 'thank', 'thanks', 'thank you', 'okay', 'ok', 'sure',
  'yes', 'no', 'here', 'to', 'at', 'by', 'for', 'on', 'of', 'and', 'or', 'just',
])

const YES_NO_WORDS = new Set(['yes', 'no', 'yeah', 'yep', 'nope', 'sure', 'okay', 'ok'])

function normalize(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\b\d+\b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function phraseMatches(input: string, keyword: string) {
  const countHomophone = allowsCountHomophone(input)
  const mapToAsTwo = keywordExpectsTwo(keyword) && countHomophone
  const hay = ` ${canonicalForMatch(input, { mapToAsTwo })} `
  const needle = canonicalForMatch(keyword, { mapToAsTwo: keywordExpectsTwo(keyword) })
  if (!needle) return false
  if (needle === 'to go') {
    const plain = ` ${canonicalForMatch(input)} `
    return plain.includes(' to go ') && !plain.includes(' to go to ')
  }
  if (hay.includes(` ${needle} `)) return true
  // 음성 인식이 two를 to로 적어도, 개수를 말하는 답에서만 같은 말로 본다.
  const plain = ` ${canonicalForMatch(input)} `
  if (needle === '2' && countHomophone && (plain.includes(' to ') || plain.includes(' too '))) return true
  if (needle === '4' && (countHomophone || allowsTimeHomophone(input)) && plain.includes(' for ')) return true
  return false
}

function isFillerKeyword(keyword: string) {
  const norm = normalize(keyword) || keyword.toLowerCase().trim()
  return FILLER_KEYWORDS.has(norm) || FILLER_KEYWORDS.has(keyword.toLowerCase().trim())
}

function looksLikeYesNo(npcLine?: string | null, hintTemplate?: string | null) {
  const line = npcLine ?? ''
  // 문장 중간의 when/how는 yes/no 질문을 내용 질문으로 바꾸지 않는다.
  if (/^(what|where|when|which|who|how)\b/i.test(line.trim())) return false
  if (/\b(what|where|when|which|who|how)\s+(is|are|do|does|did|would|can|could|was|were)\b/i.test(line)) return false
  if (/\bwould you like\b.+\bor\b/i.test(line)) return false
  if (/여부|필요한지|할지|인지/.test(hintTemplate ?? '')) return true
  return /\b(would you|do you|did you|are you|is that|is this|could you|shall i)\b/i.test(line)
}

function looksLikeChoice(npcLine?: string | null) {
  return /\bwould you like\b.+\bor\b/i.test(npcLine ?? '')
}

function looksLikeDecline(userInput: string) {
  const text = canonicalForMatch(userInput)
  return /^(no|nope)(\s+thank you)?$/.test(text) || /^no\s+thank you$/.test(text)
}

function shortAckOrYesNoAnswer(userInput: string) {
  const words = userInput.toLowerCase().match(/[a-z']+/g) ?? []
  if (!words.length || words.length > 4) return false
  return words.every(word => /^(yes|no|yeah|yep|nope|sure|okay|ok|fine|great|thank|thanks|you|too|please)$/.test(word))
}

function looksLikeAck(hintTemplate?: string | null, npcLine?: string | null) {
  const hint = hintTemplate ?? ''
  if (/알겠다고|이해했다고|감사|작별|확인했다고|괜찮다고|받으며|기다린다고|서명하겠다고/.test(hint)) return true
  const line = (npcLine ?? '').toLowerCase()
  return /^(okay|please|here is|have a|enjoy|thank you|feel better|take care)/.test(line)
    || /\b(have a|enjoy your|feel better|safe travels)\b/.test(line)
}

function looksLikeHandoff(userInput: string) {
  return /\b(here you go|here it is|here they are|here is|here are)\b/i.test(userInput)
}

function asksForPhoneNumber(npcLine?: string | null, hintTemplate?: string | null) {
  return /phone number/i.test(npcLine ?? '') || /전화번호를 말|연락처를 말/.test(hintTemplate ?? '')
}

function hasPhoneNumber(userInput: string) {
  return (userInput.match(/\d/g) ?? []).length >= 7
}

function hintAnswerPhrases(hintTemplate: string | null) {
  const english = (hintTemplate ?? '').split('👉').pop() ?? ''
  return [...english.matchAll(/"([^"]+)"/g)]
    .map(match => match[1].trim())
    .filter(answer => answer && !/___|\[/.test(answer))
}

function matchesShownHintAnswer(userInput: string, hintTemplate: string | null) {
  const said = canonicalForMatch(userInput).replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim()
  if (!said) return false
  return hintAnswerPhrases(hintTemplate).some(answer => {
    const expected = canonicalForMatch(answer).replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim()
    return Boolean(expected) && said === expected
  })
}

const FIT_IGNORE = new Set([
  'yes', 'no', 'please', 'thank', 'thanks', 'okay', 'sure', 'could', 'have', 'would', 'like',
  'want', 'need', 'can', 'get', 'will', 'fine', 'good', 'that', 'this',
  'you', 'your', 'we', 'our', 'my', 'for', 'any', 'got', 'great',
  'if', 'it', 'its', 'are', 'was', 'the', 'and', 'but', 'on', 'in', 'at', 'to',
])

function distinctiveTokens(text: string) {
  return contentTokens(text).flatMap(token => {
    if (FIT_IGNORE.has(token) || token.length <= 1) return []
    const stem = token.replace(/(ing|ed|s)$/i, '')
    return stem.length > 2 && stem !== token ? [token, stem] : [token]
  })
}

function answerFitsStep(userInput: string, hintTemplate: string | null, npcLine?: string | null, naturalExpression?: string | null) {
  const said = canonicalForMatch(userInput).split(/\s+/).filter(Boolean)
  const ackOnly = said.every(word => /^(yes|no|okay|ok|thank|thanks|sure|got|great|please|you|too|it|so|much|that|is|fine|all|very)$/.test(word))
  if (said.length <= 4 && ackOnly) return true
  const topicText = `${(hintTemplate ?? '').split('👉').pop() ?? ''} ${naturalExpression ?? ''}`
  const paymentStep = /\b(cash|pay)\b/.test(`${npcLine ?? ''}`.toLowerCase()) || /cash or card/i.test(npcLine ?? '') || /결제|현금|카드로/.test(hintTemplate ?? '')
  if (/\bpay\b/.test(canonicalForMatch(userInput)) && /\b(card|cash)\b/.test(canonicalForMatch(userInput)) && !paymentStep) {
    return false
  }
  const saidWords = distinctiveTokens(userInput)
  if (!saidWords.length) return true
  const topic = new Set(distinctiveTokens(topicText))
  const sameBag = (word: string) => word === 'bag' || word === 'bags' || word === 'luggage'
  const sameCheckin = (word: string) => word === 'checkin' || word === 'check' || word === 'checking'
  return saidWords.some(token => topic.has(token)
    || (sameBag(token) && [...topic].some(sameBag))
    || (sameCheckin(token) && [...topic].some(sameCheckin)))
}

function yesNoFitsStep(userInput: string, hintTemplate: string | null, npcLine?: string | null, naturalExpression?: string | null) {
  const said = canonicalForMatch(userInput).split(/\s+/).filter(Boolean)
  if (said.length <= 4) return true
  const topic = new Set(contentTokens(`${npcLine ?? ''} ${(hintTemplate ?? '').split('👉').pop() ?? ''} ${naturalExpression ?? ''}`))
  const ignore = new Set(['yes', 'no', 'please', 'thank', 'thanks', 'okay', 'sure', 'could', 'have', 'would', 'like'])
  const extra = contentTokens(userInput).filter(token => !ignore.has(token))
  if (!extra.length) return true
  return extra.some(token => topic.has(token))
}

function offTopicRequest(userInput: string, hintTemplate: string | null, npcLine?: string | null) {
  const said = canonicalForMatch(userInput)
  const topic = `${npcLine ?? ''} ${hintTemplate ?? ''}`.toLowerCase()
  const asksTaxi = /\btaxi\b/.test(topic) && /\b(need|call|like|want|stand)\b/.test(topic)
  if (/\b(can i get|could i have|could i get|i want|i need)\b/.test(said) && /\btaxi\b/.test(said) && !asksTaxi) return true
  if (/\bhotel room\b/.test(said) && !/\broom\b/.test(topic)) return true
  if (/\bmenu\b/.test(said) && !/\bmenu\b/.test(topic)) return true
  if (/\bpay\b/.test(said) && /\b(card|cash)\b/.test(said) && !/\b(pay|cash|card)\b/.test(`${npcLine ?? ''}`.toLowerCase()) && !/결제|카드|현금/.test(hintTemplate ?? '')) return true
  const asksPlace = /\b(where you headed|where do you need to go|which hotel|where will you be staying|hotel address)\b/i.test(npcLine ?? '')
  if (asksPlace && /\b(want|need|like)\b/.test(said) && /\broom\b/.test(said) && !/\b(to|street|manhattan|grand|airport)\b/.test(said)) return true
  return false
}

function looksLikePickupRequest(userInput: string) {
  const text = canonicalForMatch(userInput)
  // 짐을 건네는 말은 찾으러 온 답이 아니다.
  if (/\b(i have|i've got|here you go|here are|here is)\b/.test(text) && /\bfor you\b/.test(text)) return false
  if (/\b(pick(?:ing|ed)?(?:\s*up)?|pickup|collect(?:ing|ed)?|retriev(?:e|es|ed|ing))\b/.test(text)) return true
  if (/\bhere for\b/.test(text) && /\b(bags?|luggage|order|prescription|package)\b/.test(text)) return true
  if (/\b(get|getting|claim|claiming|need|want)\b/.test(text) && /\b(bags?|luggage|order|prescription)\b/.test(text)) return true
  return /\bluggage\b/.test(text) && !/\bfor you\b/.test(text)
}

export function keywordUsed(
  userInput: string,
  keywords: string[],
  hintTemplate: string | null,
  npcLine?: string | null,
  naturalExpression?: string | null,
) {
  const safeKeywords = keywords.length > 0
    ? keywords
    : (hintTemplate?.match(/\b[a-zA-Z]{4,}\b/g) ?? []).map(w => w.toLowerCase())

  // 힌트에 보여 준 문장은 그대로 말하면 통과시킨다.
  if (matchesShownHintAnswer(userInput, hintTemplate)) return true

  // 전화번호를 묻는 단계에서는 번호만 말해도 통과시킨다. 한국어 답은 그대로 막는다.
  if (asksForPhoneNumber(npcLine, hintTemplate) && hasPhoneNumber(userInput) && !/[\uac00-\ud7a3]/.test(userInput)) {
    return true
  }

  const matched = safeKeywords.filter(keyword => phraseMatches(userInput, keyword))
  if (!matched.length) return false
  if (offTopicRequest(userInput, hintTemplate, npcLine)) return false

  const contentKeywords = safeKeywords.filter(keyword => !isFillerKeyword(keyword))
  if (contentKeywords.length === 0) {
    const saidAck = tokenize(userInput).some(token => YES_NO_WORDS.has(token) || token === 'thank' || token === 'thanks')
    return saidAck && (looksLikeYesNo(npcLine, hintTemplate) || looksLikeAck(hintTemplate, npcLine))
  }
  const weakOnly = new Set(['today', 'tomorrow', 'yesterday', 'morning', 'what', 'when'])
  const genericOnly = new Set([
    'help', 'want', 'need', 'where', 'how', 'name', 'have', 'check', 'order', 'stay', 'time', 'people',
    'okay', 'could', 'can', 'would', 'i want', 'i need', "i'd like", 'i would like', 'can i have',
    'can i get', 'can you', 'could i', "i'll have", 'looking for', "i'm looking", 'do you have',
    'take me', 'something for', 'i have', 'would like', 'room',
  ])
  const matchedContent = matched.filter(keyword => !isFillerKeyword(keyword))
  const onlyLoose = matchedContent.length > 0 && matchedContent.every(keyword => {
    const norm = keyword.toLowerCase().trim()
    return weakOnly.has(norm) || genericOnly.has(norm)
  })
  if (onlyLoose) {
    const hintEnglish = (hintTemplate ?? '').split('👉').pop() ?? ''
    // NPC 문장의 go, room 같은 말이 엉뚱한 답을 통과시키지 않게 힌트 영어만 본다.
    const strong = contentTokens(hintEnglish).filter(token => (
      !weakOnly.has(token) && !genericOnly.has(token)
    ))
    const said = new Set(contentTokens(userInput))
    if (strong.some(token => said.has(token))) return true
    // 방 번호·시간처럼 숫자가 바뀌는 답은 힌트의 예시 숫자와 달라도 통과시킨다.
    const asksNumber = /room number|what is your room|what time|how many/i.test(npcLine ?? '')
    if (asksNumber && /\d/.test(canonicalForMatch(userInput))) return true
  } else if (matchedContent.length) {
    const hintEnglish = ((hintTemplate ?? '').split('👉').pop() ?? '').toLowerCase()
    if (/\bpick up\b/.test(hintEnglish) && !looksLikePickupRequest(userInput)) return false
    const needsLate = safeKeywords.some(keyword => /^late$/i.test(keyword.trim()))
    const saidLate = /\blate\b/i.test(userInput)
    const saidYesNo = tokenize(userInput).some(token => YES_NO_WORDS.has(token))
    const onlyCheckout = matchedContent.every(keyword => /check\s*out|checkout/i.test(keyword))
    const saidAckWord = /\b(okay|ok|sure|yes|thank|thanks|will|understand|too|great|fine|got)\b/i.test(canonicalForMatch(userInput))
    const hintIsAck = /알겠다고|이해했다고|감사|작별|확인했다고|괜찮다고/.test(hintTemplate ?? '')
    const contentBeyondAck = matchedContent.some(keyword => !/^(okay|ok|thank|thanks|thank you|yes|fine|great|got)$/i.test(keyword.trim()))
    if (hintIsAck && !saidAckWord && !contentBeyondAck) return false
    if (!(needsLate && onlyCheckout && !saidLate && !saidYesNo)) return true
  }

  const saidYesNo = tokenize(userInput).some(token => YES_NO_WORDS.has(token))
  if (saidYesNo && looksLikeYesNo(npcLine, hintTemplate) && yesNoFitsStep(userInput, hintTemplate, npcLine, naturalExpression)) return true
  if (looksLikeDecline(userInput) && (looksLikeYesNo(npcLine, hintTemplate) || looksLikeChoice(npcLine))) return true

  const saidAck = matched.some(keyword => /^(okay|ok|sure|thank|thanks|thank you|yes|fine|great)$/i.test(keyword.trim()) || keyword.toLowerCase().includes('thank'))
  if (saidAck && looksLikeAck(hintTemplate, npcLine)) return true

  return looksLikeHandoff(userInput) && /\b(passport|boarding|receipt|ticket|here)\b/i.test(`${npcLine ?? ''} ${hintTemplate ?? ''} ${keywords.join(' ')}`)
}

function englishWordCount(text: string) {
  return (text.match(/[A-Za-z']+/g) ?? []).length
}

const NPC_PASS: Record<string, string> = {
  SARAH: "Got it — I'll take care of that for you!",
  MIKE: "Thank you. Let me take care of that for you.",
  EMMA: "Of course. I'll see to that right away.",
  LUCY: "Perfect! Coming right up.",
  JAMES: "You got it. Hang tight.",
  KATE: "Great choice — I'll help you with that.",
  CHEN: "Understood. Let me help you with that.",
}

const NPC_RETRY: Record<string, string> = {
  SARAH: "Sorry, I didn't quite catch that — could you say that again?",
  MIKE: "Just to confirm — could you repeat that for me?",
  EMMA: "I'm sorry, could you say that once more?",
  LUCY: "Hmm, I want to make sure I get your order right — one more time?",
  JAMES: "Sorry, where exactly? Say that again?",
  KATE: "I want to help — could you tell me that again?",
  CHEN: "I want to be sure I understand — could you repeat that?",
}

export function evaluateLocally(input: LocalEvalInput): LocalEvalResult {
  const used = keywordUsed(input.userInput, input.expectedKeywords, input.hintTemplate, input.npcLine, input.preferredNatural)
    && answerFitsStep(input.userInput, input.hintTemplate, input.npcLine, input.preferredNatural)
  const words = englishWordCount(input.userInput)
  const naturalExpression = input.expectedKeywords[0]
    ? `I'd like to say: ${input.hintTemplate?.replace(/👉.*/, '').trim() || input.expectedKeywords.slice(0, 3).join(' ')}`
    : (input.hintTemplate ?? 'Please try a short English sentence.')

  const cleanedNatural = (input.hintTemplate ?? '')
    .split('👉')
    .pop()
    ?.replace(/["“”]/g, '')
    .split('/')[0]
    ?.trim() || input.expectedKeywords.slice(0, 4).join(' ')
  const naturalLine = pickNaturalExpression(input.userInput, cleanedNatural, input.preferredNatural)

  const generous = input.difficulty === 'easy'
  const hintWords = contentTokens(input.hintTemplate ?? '')
  const userWords = new Set(contentTokens(input.userInput))
  const overlapsHint = hintWords.some(token => userWords.has(token))
  const communicative = used || (generous && words >= 2 && overlapsHint)
  const isLast = input.attempt >= input.maxAttempts
  const target = input.preferredNatural || naturalLine || naturalExpression
  const entity = checkEntities({
    userInput: input.userInput,
    npcLine: input.npcLine,
    hintTemplate: input.hintTemplate,
  })

  if (entity) {
    return {
      goalAchieved: false,
      partialPass: false,
      score: 20,
      npcResponse: NPC_RETRY[input.npcName] ?? "Sorry, I didn't quite catch that.",
      feedback: entity.message,
      correction: `${entity.message} ${target}`,
      naturalExpression: target,
      advanceToNext: isLast,
    }
  }

  if (communicative) {
    const score = used ? (words >= 6 ? 88 : 78) : 72
    const coaching = politenessNote(input.userInput, naturalLine, {
      yesNoOrAck: shortAckOrYesNoAnswer(input.userInput) && (looksLikeYesNo(input.npcLine, input.hintTemplate) || looksLikeAck(input.hintTemplate, input.npcLine)),
    })
    return {
      goalAchieved: true,
      partialPass: false,
      score,
      npcResponse: NPC_PASS[input.npcName] ?? 'Thank you. I understand.',
      feedback: coaching ?? (used
        ? '잘 전달됐어요! 이 정도면 현지에서도 대화가 이어집니다.'
        : '의미는 통했어요. 조금 더 구체적인 표현을 쓰면 더 자연스러워요.'),
      correction: coaching ? coaching : (score >= 90 ? null : `더 자연스럽게는 "${naturalLine}"처럼 말할 수 있어요.`),
      naturalExpression: naturalLine,
      advanceToNext: true,
    }
  }

  const compared = compareSpeech(input.userInput, target)
  const hint = learnerMistakeHint(input.userInput, target)
  const missingNote = compared.missing.length
    ? `빠진 말: ${compared.missing.slice(0, 4).join(', ')}.${compared.extra.length ? ` 다른 말: ${compared.extra.slice(0, 3).join(', ')}.` : ''}${hint ? ` ${hint}` : ''}`
    : `${hint || '이 상황에 맞는 영어 표현이 필요해요.'}`

  return {
    goalAchieved: false,
    partialPass: false,
    score: 10,
    npcResponse: NPC_RETRY[input.npcName] ?? "Sorry, I didn't quite catch that.",
    feedback: missingNote.replace(/\s+/g, ' ').trim(),
    correction: missingNote.replace(/\s+/g, ' ').trim(),
    naturalExpression: target,
    advanceToNext: isLast,
  }
}
