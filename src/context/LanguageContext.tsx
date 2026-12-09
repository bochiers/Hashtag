import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import { LanguageContext } from '@/context/language-store'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.lang'

const DOCUMENT_TITLES: Record<Lang, string> = {
  id: 'HASHTAG English Course Pare - Kursus Bahasa Inggris Offline',
  en: 'HASHTAG English Course Pare | Offline English Course',
}

const META_DESCRIPTIONS: Record<Lang, string> = {
  id: 'Kursus bahasa Inggris offline di Pare, Kediri. Tersedia Program Holiday, Program Paket Umum dengan Modul, Kaos, Camp, serta General Class tanpa kost. Hubungi WA 085790240414.',
  en: 'Offline English course in Pare, Kediri. Holiday Program, General Package with Module, T-shirt, and Camp, and non-boarding General Class. WhatsApp 085790240414.',
}

function readInitialLanguage(): Lang {
  if (typeof window === 'undefined') {
    return 'id'
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'id' || stored === 'en') {
      return stored
    }
  } catch {
    // Abaikan jika storage diblokir
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLanguage)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
      document.title = DOCUMENT_TITLES[lang]
      const meta = document.querySelector('meta[name="description"]')
      if (meta) {
        meta.setAttribute('content', META_DESCRIPTIONS[lang])
      }
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang)
      } catch {
        // Abaikan jika storage diblokir
      }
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
