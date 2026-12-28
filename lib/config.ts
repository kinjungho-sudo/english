export function hasSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
  return Boolean(url && key && url.startsWith('http') && !url.includes('your-project'))
}

export function hasAnthropicKey() {
  const key = process.env.ANTHROPIC_API_KEY ?? ''
  return Boolean(key && !key.includes('your-anthropic') && key !== 'your-anthropic-api-key-here')
}

export function hasGeminiKey() {
  const key = process.env.GEMINI_API_KEY ?? ''
  return Boolean(key && !key.includes('your-') && key !== 'your-gemini-api-key-here')
}

export function hasOpenAIKey() {
  const key = process.env.OPENAI_API_KEY ?? ''
  return Boolean(key && !key.includes('your-'))
}

export function hasServiceRoleKey() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
  return Boolean(key && !key.includes('your-service-role'))
}

export const LOCAL_GUEST_ID = 'local-guest'
export const LOCAL_GUEST_NAME = 'Traveler'
