import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import { LanguageContext } from '@/context/language-store'
import type { Lang } from '@/types/i18n'

const STORAGE_KEY = 'hashtag.lang'

const PAGE_META: Record<Lang, { title: string; description: string }> = {
  id: {
    title: 'HASHTAG - Kursus Bahasa Inggris Offline',
    description:
      'HASHTAG adalah kursus bahasa Inggris offline tatap muka di kelas kecil dengan kalkulator harga paket dinamis dan transparan.',
  },
  en: {
    title: 'HASHTAG | Offline English Course',
    description:
      'Face-to-face English classes in small groups. Choose a program, class format, and schedule, and see the full price before you register.',
  },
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
    const meta = PAGE_META[lang]
    document.documentElement.lang = lang
    document.title = meta.title

    const descriptionTag = document.querySelector('meta[name="description"]')
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description)
    }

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
