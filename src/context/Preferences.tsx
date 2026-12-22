import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { ui, type Locale, type Theme } from '../data/portfolio'

type PreferencesValue = {
  locale: Locale
  theme: Theme
  cursors: boolean
  copy: (typeof ui)[Locale]
  setLocale: (locale: Locale) => void
  toggleTheme: () => void
  toggleCursors: () => void
}

const PreferencesContext = createContext<PreferencesValue | null>(null)

function readLocale(): Locale {
  try {
    const stored = localStorage.getItem('lang')
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    /* ignore */
  }
  return document.documentElement.lang === 'en' ? 'en' : 'es'
}

function readCursors(): boolean {
  try {
    const stored = localStorage.getItem('cursors')
    if (stored === 'off') return false
    if (stored === 'on') return true
  } catch {
    /* ignore */
  }
  return true
}

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* ignore */
  }
  if (document.documentElement.dataset.theme === 'dark' || document.documentElement.dataset.theme === 'light') {
    return document.documentElement.dataset.theme
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readLocale)
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [cursors, setCursors] = useState<boolean>(readCursors)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const toggleCursors = useCallback(() => {
    setCursors((current) => {
      const next = !current
      try {
        localStorage.setItem('cursors', next ? 'on' : 'off')
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (event.key === 'd' || event.key === 'D') toggleTheme()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleTheme])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e0e10' : '#ffffff')
    document.title = 'Agustín Rodríguez — Tech Lead & Full Stack Engineer'
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        'content',
        locale === 'en'
          ? 'Agustín Rodríguez, Tech Lead & Full Stack Engineer. I design and lead software that moves companies.'
          : 'Agustín Rodríguez, Tech Lead & Full Stack Engineer. Diseño y dirijo software que mueve empresas.',
      )
    }
  }, [locale, theme])

  const value = useMemo(
    () => ({
      locale,
      theme,
      cursors,
      copy: ui[locale],
      setLocale,
      toggleTheme,
      toggleCursors,
    }),
    [locale, theme, cursors, setLocale, toggleTheme, toggleCursors],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const value = useContext(PreferencesContext)
  if (!value) throw new Error('usePreferences must be used within PreferencesProvider')
  return value
}
