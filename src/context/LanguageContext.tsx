import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import { LanguageContext } from '@/context/language-store'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.lang'

const PAGE_TITLES: Record<Lang, string> = {
  id: 'HASHTAG English Course Pare - Kursus Bahasa Inggris Offline',
  en: 'HASHTAG English Course Pare | Offline English Course',
}

const META_DESCRIPTIONS: Record<Lang, string> = {
  id: 'Kursus bahasa Inggris tatap muka di Pare, Kediri. Tersedia Program Holiday, Program Paket Umum dengan Camp, dan General Class tanpa kost.',
  en: 'Offline English course in Pare, Kediri. Choose Holiday Program, General Package with Camp, or non-boarding General Class.',
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'id'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en') return saved
  } catch {
    // Abaikan jika localStorage diblokir.
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = PAGE_TITLES[lang]

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', META_DESCRIPTIONS[lang])
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Abaikan jika localStorage diblokir.
    }
  }, [lang])

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang)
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
