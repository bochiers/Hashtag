import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import { LanguageContext } from '@/context/language-store'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.lang'

const PAGE_TITLES: Record<Lang, string> = {
  id: 'HASHTAG - Kursus Bahasa Inggris Offline',
  en: 'HASHTAG - Offline English Course',
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'id'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'id' || stored === 'en') return stored
  } catch {
    // Abaikan error storage (misal private browsing ketat)
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = PAGE_TITLES[lang]
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Abaikan error storage
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState((prev) => (prev === next ? prev : next))
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'id' ? 'en' : 'id'))
  }, [])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
