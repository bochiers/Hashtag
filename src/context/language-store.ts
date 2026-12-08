import { createContext, useContext } from 'react'

import type { Lang } from '@/types/i18n'

export interface LanguageContextValue {
  lang: Lang
  setLang: (next: Lang) => void
  toggleLang: () => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
