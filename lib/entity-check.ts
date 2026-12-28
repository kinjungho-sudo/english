import { allowsCountHomophone, allowsTimeHomophone, hasNumber, numbersIn } from '@/lib/learner-text'

export type EntityIssue = {
  kind: 'missing' | 'mismatch'
  message: string
}

function promptText(npcLine?: string | null, hintTemplate?: string | null) {
  return `${npcLine ?? ''} ${hintTemplate ?? ''}`
}

function asksForTime(npcLine?: string | null, hintTemplate?: string | null) {
  // 힌트 예문에 'What time'이 있어도, NPC가 시간을 물은 경우에만 숫자를 요구한다.
  void hintTemplate
  return /what time|which time|몇 시|when is your flight|what time is your flight/i.test(npcLine ?? '')
}

function asksForRoom(npcLine?: string | null, hintTemplate?: string | null) {
  void hintTemplate
  const line = npcLine ?? ''
  if (/is the room number correct|room number correct|맞/i.test(line)) return false
  return /room number|what is your room|방 번호|which room/i.test(line)
}

function asksForCount(npcLine?: string | null, hintTemplate?: string | null) {
  return /how many|몇 명|party size|인원을 말/i.test(promptText(npcLine, hintTemplate))
}

function asksForFloor(npcLine?: string | null, hintTemplate?: string | null) {
  return /what floor|which floor|몇 층/i.test(promptText(npcLine, hintTemplate))
}

function asksForAllergy(npcLine?: string | null, hintTemplate?: string | null) {
  return /allerg/i.test(promptText(npcLine, hintTemplate))
}

function asksToConfirmNumber(npcLine?: string | null, hintTemplate?: string | null) {
  void hintTemplate
  const line = npcLine ?? ''
  return /\d/.test(line) && /confirm|correct|carousel|gate|is that|number/i.test(line)
}

function answeredAllergy(userInput: string) {
  return /\b(allerg\w*|nut|peanut|none|no|not|nothing)\b/i.test(userInput)
}

function hasFloorWord(userInput: string) {
  return /\b(first|second|third|fourth|ground|upstairs)\b/i.test(userInput)
}

function answeredTime(userInput: string) {
  return hasNumber(userInput, false) || allowsTimeHomophone(userInput)
    || /\b(noon|midnight|morning|evening|tonight|now)\b/i.test(userInput)
}

function answeredRoom(userInput: string) {
  return hasNumber(userInput, false)
}

function answeredCount(userInput: string) {
  return hasNumber(userInput, false) || allowsCountHomophone(userInput)
    || /\b(week|weeks|month|months|alone|myself)\b/i.test(userInput)
    || /\bjust me\b/i.test(userInput)
}

export function checkEntities(input: {
  userInput: string
  npcLine?: string | null
  hintTemplate?: string | null
}): EntityIssue | null {
  const user = input.userInput
  if (asksForTime(input.npcLine, input.hintTemplate) && !answeredTime(user)) {
    return { kind: 'missing', message: '시간을 말하지 않았어요. 몇 시인지 숫자로 말해 보세요.' }
  }
  if (asksForRoom(input.npcLine, input.hintTemplate) && !answeredRoom(user)) {
    return { kind: 'missing', message: '방 번호를 말하지 않았어요. Room 1204처럼 숫자를 넣어 보세요.' }
  }
  if (asksForCount(input.npcLine, input.hintTemplate) && !answeredCount(user)) {
    return { kind: 'missing', message: '인원이나 개수를 말하지 않았어요. 숫자를 넣어 보세요.' }
  }
  if (asksForFloor(input.npcLine, input.hintTemplate) && !hasNumber(user, true) && !hasFloorWord(user)) {
    return { kind: 'missing', message: '몇 층인지 말하지 않았어요. 층수를 넣어 보세요.' }
  }
  if (asksForAllergy(input.npcLine, input.hintTemplate) && !answeredAllergy(user)) {
    return { kind: 'missing', message: '알레르기 여부를 말하지 않았어요. 있으면 무엇인지, 없으면 No라고 말해 보세요.' }
  }

  if (asksToConfirmNumber(input.npcLine, input.hintTemplate)) {
    const expected = numbersIn(input.npcLine ?? '')
    const heard = numbersIn(user, false)
    const wrong = heard.find(value => !expected.includes(value))
    if (wrong && expected[0]) {
      return {
        kind: 'mismatch',
        message: `NPC는 ${expected[0]}라고 했는데 ${wrong}라고 말했어요. ${expected[0]}로 다시 말해 보세요.`,
      }
    }
  }

  return null
}

export function politenessNote(userInput: string, natural: string, options?: { yesNoOrAck?: boolean }) {
  if (!natural.trim()) return null
  const words = (userInput.match(/[A-Za-z']+/g) ?? []).length
  const polite = /\b(please|could|may i|excuse me|i would|i'd|would like)\b/i.test(userInput)
  if (options?.yesNoOrAck && words <= 4) return null
  if (words >= 5 && polite) return null
  if (words <= 3 && !polite) {
    return `뜻은 통해요. 단어만 말하면 짧고 예의가 빠져요. ${natural}처럼 Could I, Excuse me, please를 넣어 말해 보세요.`
  }
  if (!polite) {
    return `뜻은 통해요. please나 Could I가 없으면 조금 딱딱해요. ${natural}처럼 공손하게 말해 보세요.`
  }
  if (words <= 3) {
    return `뜻은 통해요. 너무 짧아서 여행에서는 어색할 수 있어요. ${natural}처럼 한 문장으로 말해 보세요.`
  }
  return null
}
