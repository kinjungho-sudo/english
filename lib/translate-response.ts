export async function readTranslation(res: Response) {
  if (res.status === 204) return ''
  const text = await res.text()
  if (!text.trim()) return ''
  try {
    const data = JSON.parse(text) as { translation?: string }
    return typeof data.translation === 'string' ? data.translation : ''
  } catch {
    return ''
  }
}
