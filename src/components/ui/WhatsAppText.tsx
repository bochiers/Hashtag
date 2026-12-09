import { Fragment } from 'react'

import { useLanguage } from '@/context/language-store'
import { OFFICIAL_PHONE_LOCAL, buildWhatsAppUrl } from '@/lib/pricing'

const PHONE_PATTERN = /(085790240414(?:\s*\(\+62 857-9024-0414\))?)/g

export interface WhatsAppTextProps {
  text: string
  message?: string
}

export function WhatsAppText({ text, message }: WhatsAppTextProps) {
  const { lang } = useLanguage()
  const parts = text.split(PHONE_PATTERN)

  if (parts.length === 1) {
    return <>{text}</>
  }

  const defaultMsg =
    message ??
    (lang === 'en'
      ? `Hello HASHTAG English Course Pare Admin (${OFFICIAL_PHONE_LOCAL}), I would like to ask about programs and registration.`
      : `Halo Admin HASHTAG English Course Pare (${OFFICIAL_PHONE_LOCAL}), saya ingin menanyakan informasi program dan pendaftaran.`)

  const href = buildWhatsAppUrl(defaultMsg)

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith(OFFICIAL_PHONE_LOCAL)) {
          return (
            <a
              key={`${part}-${index}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-semibold text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 hover:decoration-[var(--color-accent)] transition-colors"
            >
              {part}
            </a>
          )
        }
        return <Fragment key={`${part}-${index}`}>{part}</Fragment>
      })}
    </>
  )
}
