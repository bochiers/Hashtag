import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import { LanguageContext } from '@/context/language-store'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.lang'

const PAGE_TITLES: Record<Lang, string> = {
  id: 'HASHTAG - Kursus Bahasa Inggris Offline',
  en: 'HASHTAG | Offline English Course',
}

const META_DESCRIPTIONS: Record<Lang, string> = {
  id: 'Kursus bahasa Inggris offline dengan Holiday Program, Monthly Program, 9 Materi Inti, serta fasilitas Modul, Kaos, dan Camp. Konsultasi dan daftar via WhatsApp +62 857-9024-0414.',
  en: 'Offline English course with Holiday and Monthly Programs, 9 core materials, and Module, T-shirt, and Camp included. Contact +62 857-9024-0414.',
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') {
    return 'id'
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'id') {
      return stored
    }
  } catch {
    // Abaikan error storage (misal mode privat yang memblokir localStorage).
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
      // Abaikan error storage.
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
