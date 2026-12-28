type LocalEvalInput = {
  userInput: string
  expectedKeywords: string[]
  hintTemplate: string | null
  npcName: string
  attempt: number
  maxAttempts: number
  difficulty: string
  preferredNatural?: string | null
}

function samePhrase(a: string, b: string) {
  const clean = (value: string) => value.toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim()
  return Boolean(a && b && clean(a) === clean(b))
}

export function pickNaturalExpression(userInput: string, suggested: string, preferred?: string | null) {
  const candidate = (preferred || suggested || '').trim()
  if (candidate && !samePhrase(candidate, userInput)) return candidate
  if (preferred && !samePhrase(preferred, userInput)) return preferred
  if (suggested && !samePhrase(suggested, userInput)) return suggested
  return candidate || suggested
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

function normalize(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\b\d+\b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function keywordUsed(userInput: string, keywords: string[], hintTemplate: string | null) {
  const inputLower = userInput.toLowerCase()
  const inputNorm = normalize(inputLower)
  const safeKeywords = keywords.length > 0
    ? keywords
    : (hintTemplate?.match(/\b[a-zA-Z]{4,}\b/g) ?? []).map(w => w.toLowerCase())

  return safeKeywords.some(k => {
    const kNorm = normalize(k)
    if (!kNorm) return false
    return inputNorm.includes(kNorm) || inputLower.includes(k.toLowerCase())
  })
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
  const used = keywordUsed(input.userInput, input.expectedKeywords, input.hintTemplate)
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
  const communicative = used || (generous && words >= 1) || words >= 3
  const isLast = input.attempt >= input.maxAttempts

  if (communicative) {
    const score = used ? (words >= 6 ? 88 : 78) : 72
    return {
      goalAchieved: true,
      partialPass: false,
      score,
      npcResponse: NPC_PASS[input.npcName] ?? 'Thank you. I understand.',
      feedback: used
        ? '잘 전달됐어요! 이 정도면 현지에서도 대화가 이어집니다.'
        : '의미는 통했어요. 조금 더 구체적인 표현을 쓰면 더 자연스러워요.',
      correction: score >= 90 ? null : `더 자연스럽게는 "${naturalLine}"처럼 말할 수 있어요.`,
      naturalExpression: naturalLine,
      advanceToNext: true,
    }
  }

  return {
    goalAchieved: false,
    partialPass: false,
    score: 10,
    npcResponse: NPC_RETRY[input.npcName] ?? "Sorry, I didn't quite catch that.",
    feedback: '이 상황에 맞는 영어 표현이 필요해요. 힌트를 참고해서 다시 말해 보세요.',
    correction: input.hintTemplate ? `힌트: ${input.hintTemplate}` : null,
    naturalExpression: naturalLine || naturalExpression,
    advanceToNext: isLast,
  }
}
