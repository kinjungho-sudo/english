const KEY = 'tq_hide_english'

export function readHideEnglish() {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(KEY) === '1'
}

export function writeHideEnglish(hide: boolean) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, hide ? '1' : '0')
}

export function nameInitial(name: string) {
  const trimmed = name.trim()
  return trimmed ? trimmed.slice(0, 1).toUpperCase() : 'T'
}
