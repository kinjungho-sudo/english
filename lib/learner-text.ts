const CONTRACTIONS: Array<[RegExp, string]> = [
  [/\bi'd\b/g, 'i would'],
  [/\bi'm\b/g, 'i am'],
  [/\bi'll\b/g, 'i will'],
  [/\bi've\b/g, 'i have'],
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bit's\b/g, 'it is'],
  [/\bthat's\b/g, 'that is'],
  [/\bwhat's\b/g, 'what is'],
  [/\blet's\b/g, 'let us'],
  [/\bwe're\b/g, 'we are'],
  [/\byou're\b/g, 'you are'],
  [/\bthey're\b/g, 'they are'],
]

const NUMBER_WORDS: Record<string, string> = {
  zero: '0',
  one: '1',
  two: '2',
  three: '3',
  four: '4',
  five: '5',
  six: '6',
  seven: '7',
  eight: '8',
  nine: '9',
  ten: '10',
}

export function canonicalForMatch(text: string, options?: { mapToAsTwo?: boolean }) {
  let value = text.toLowerCase().replace(/[’]/g, "'")
  for (const [pattern, next] of CONTRACTIONS) value = value.replace(pattern, next)
  value = value
    .replace(/\bchecking\s+in\b/g, 'check in')
    .replace(/\bcheck[\s-]*in\b/g, 'check in')
    .replace(/\bcheckin\b/g, 'check in')
    .replace(/\bchecking\s+out\b/g, 'check out')
    .replace(/\bcheck[\s-]*out\b/g, 'check out')
    .replace(/\bcheckout\b/g, 'check out')
  for (const [word, digit] of Object.entries(NUMBER_WORDS)) {
    value = value.replace(new RegExp(`\\b${word}\\b`, 'g'), digit)
  }
  if (options?.mapToAsTwo) value = value.replace(/\bto\b/g, '2')
  return value.replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim()
}

export function keywordExpectsTwo(keyword: string) {
  return /^(2|two)$/i.test(keyword.trim())
}

export function hasNumber(text: string, mapToAsTwo = false) {
  return /\b\d+\b/.test(canonicalForMatch(text, { mapToAsTwo }))
}

export function numbersIn(text: string, mapToAsTwo = false) {
  return [...canonicalForMatch(text, { mapToAsTwo }).matchAll(/\b\d+\b/g)].map(match => match[0])
}
