const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite'

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>
    }
  }>
}

export function parseModelJson(text: string): unknown {
  const trimmed = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  return JSON.parse(trimmed)
}

export async function generateGeminiText(options: {
  prompt: string
  system?: string
  json?: boolean
  maxOutputTokens?: number
}): Promise<string> {
  const key = process.env.GEMINI_API_KEY ?? ''
  if (!key) throw new Error('Gemini key missing')

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
      },
      body: JSON.stringify({
        ...(options.system
          ? { systemInstruction: { parts: [{ text: options.system }] } }
          : {}),
        contents: [{ role: 'user', parts: [{ text: options.prompt }] }],
        generationConfig: {
          maxOutputTokens: options.maxOutputTokens ?? 512,
          ...(options.json ? { responseMimeType: 'application/json' } : {}),
        },
      }),
    },
  )

  if (!response.ok) {
    throw new Error(`Gemini request failed: ${response.status}`)
  }

  const data = await response.json() as GeminiResponse
  const text = data.candidates?.[0]?.content?.parts?.map(part => part.text ?? '').join('').trim() ?? ''
  if (!text) throw new Error('Gemini returned empty text')
  return text
}
