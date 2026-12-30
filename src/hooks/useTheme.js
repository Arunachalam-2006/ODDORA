'use client'

import { useEffect, useSyncExternalStore } from 'react'

const THEME_EVENT = 'oddora-theme-change'

function getThemeSnapshot() {
  if (typeof window === 'undefined') return 'light'

  const storedTheme = window.localStorage.getItem('oddora-theme')
  if (storedTheme === 'dark' || storedTheme === 'light') return storedTheme

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function subscribeToTheme(callback) {
  window.addEventListener(THEME_EVENT, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(THEME_EVENT, callback)
    window.removeEventListener('storage', callback)
  }
}

export default function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem('oddora-theme', nextTheme)
    window.dispatchEvent(new Event(THEME_EVENT))
  }

  return { theme, toggleTheme }
}
