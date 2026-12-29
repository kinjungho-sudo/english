export type ListenChoice = {
  prompt: string
  answer: string
  distractors: string[]
}

function words(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9가-힣\s]/g, ' ').split(/\s+/).filter(Boolean)
}

const TOPIC_FILLER = new Set(['달라는', '말입니다', '말이에요', '합니다', 'please', 'the', 'and'])

function topicWords(text: string) {
  return words(text).filter(word => word.length > 1 && !TOPIC_FILLER.has(word))
}

function topicOverlap(answer: string, distractor: string) {
  const answerWords = new Set(topicWords(answer))
  const distractorWords = topicWords(distractor)
  if (!answerWords.size || !distractorWords.length) return 0
  return distractorWords.filter(word => answerWords.has(word)).length / Math.max(answerWords.size, distractorWords.length)
}

export function listenChoiceIssues(item: ListenChoice) {
  const issues: string[] = []
  const answerLen = item.answer.trim().length
  if (item.distractors.length < 2) issues.push('오답 보기가 2개보다 적습니다.')
  for (const distractor of item.distractors) {
    const text = distractor.trim()
    if (!text) {
      issues.push('빈 오답 보기가 있습니다.')
      continue
    }
    if (text === item.answer.trim()) issues.push(`정답과 같은 오답입니다: ${text}`)
    const gap = Math.abs(text.length - answerLen) / Math.max(answerLen, 1)
    if (gap > 0.45) issues.push(`길이가 정답과 너무 다릅니다: ${text}`)
    if (topicOverlap(item.answer, text) === 0 && topicWords(text).length > 1) {
      issues.push(`주제가 정답과 너무 멉니다: ${text}`)
    }
    if (topicOverlap(item.answer, text) > 0.85) issues.push(`정답과 너무 비슷해 애매합니다: ${text}`)
  }
  return issues
}

export const LISTEN_CHOICES: ListenChoice[] = []
