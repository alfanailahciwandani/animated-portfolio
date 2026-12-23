import { createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Text } from '../content'

type Value = { lang: Lang; setLang: (lang: Lang) => void; t: (text: Text) => string }

const LangContext = createContext<Value | null>(null)

/** Urutan: ?lang= di alamat, pilihan terakhir pengunjung, lalu bahasa browser. */
function firstLang(): Lang {
  const wanted = new URLSearchParams(window.location.search).get('lang') ?? localStorage.getItem('lang')
  if (wanted === 'en' || wanted === 'id') return wanted
  return navigator.language.toLowerCase().startsWith('id') ? 'id' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState(firstLang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const value = useMemo<Value>(
    () => ({
      lang,
      setLang: (next) => {
        localStorage.setItem('lang', next)
        setState(next)
      },
      t: (text) => text[lang],
    }),
    [lang],
  )
  return <LangContext value={value}>{children}</LangContext>
}

export function useLang() {
  const value = use(LangContext)
  if (!value) throw new Error('useLang harus dipakai di dalam LangProvider')
  return value
}
