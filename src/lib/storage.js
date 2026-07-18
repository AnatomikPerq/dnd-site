// Обёртка над localStorage с префиксом и хуком

import { useState, useEffect, useCallback } from 'react'

const PREFIX = 'pic:' // «пепел и чешуя»

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    /* переполнение / приватный режим — тихо игнорируем */
  }
}

export function remove(key) {
  try { localStorage.removeItem(PREFIX + key) } catch { /* ignore */ }
}

// Хук состояния с сохранением
export function usePersist(key, initial) {
  const [state, setState] = useState(() => load(key, initial))
  useEffect(() => { save(key, state) }, [key, state])
  const reset = useCallback(() => setState(initial), [initial])
  return [state, setState, reset]
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
