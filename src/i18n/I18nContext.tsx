import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { en } from './en'
import { es } from './es'

export type Lang = 'en' | 'es'

const dicts: Record<Lang, unknown> = { en, es }

type Vars = Record<string, string | number>

interface I18nValue {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
  t: (path: string, vars?: Vars) => string
}

const I18nContext = createContext<I18nValue | undefined>(undefined)

function getInitial(): Lang {
  const stored = localStorage.getItem('lang')
  return stored === 'es' ? 'es' : 'en' // inglés por defecto
}

function lookup(obj: unknown, path: string): unknown {
  return path
    .split('.')
    .reduce<unknown>(
      (acc, key) =>
        acc && typeof acc === 'object'
          ? (acc as Record<string, unknown>)[key]
          : undefined,
      obj,
    )
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitial)

  // Mantiene <html lang> sincronizado (carga inicial y cambios).
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
  }, [])

  const t = useCallback(
    (path: string, vars?: Vars) => {
      let value = lookup(dicts[lang], path)
      if (typeof value !== 'string') value = lookup(dicts.en, path)
      if (typeof value !== 'string') return path // clave faltante: visible para depurar
      let str = value
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replaceAll(`{{${k}}}`, String(v))
        }
      }
      return str
    },
    [lang],
  )

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === 'en' ? 'es' : 'en'),
      t,
    }),
    [lang, setLang, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n debe usarse dentro de <I18nProvider>')
  return ctx
}
