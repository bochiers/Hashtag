import { Hash, WhatsappLogo } from '@phosphor-icons/react'

import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { buildWhatsAppUrl } from '@/lib/pricing'

export function Footer() {
  const { lang } = useLanguage()
  const { siteInfo, navbar, footer } = getSiteContent(lang)

  const footerWaUrl = buildWhatsAppUrl(
    lang === 'en'
      ? `Hello HASHTAG English Course Pare Admin (${siteInfo.phoneLocal}), I would like to ask about programs and class schedules.`
      : `Halo Admin HASHTAG English Course Pare (${siteInfo.phoneLocal}), saya ingin menanyakan informasi program dan jadwal kelas.`,
  )

  return (
    <footer className="bg-[var(--color-surface-alt)] text-[var(--color-ink)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--color-ink)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                <Hash size={18} weight="bold" aria-hidden="true" />
              </span>
              <span>
                {siteInfo.brandName} {siteInfo.brandSubtitle}
              </span>
            </a>
            <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--color-muted)]">
              {footer.summary}
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-[var(--color-ink)]">
              {footer.navigationHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              {navbar.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[var(--color-ink)] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#daftar" className="hover:text-[var(--color-ink)] transition-colors">
                  {siteInfo.primaryCtaLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-semibold text-[var(--color-ink)]">
              {footer.contactHeading}
            </h3>
            <dl className="space-y-2.5 text-sm text-[var(--color-muted)]">
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">
                  {footer.addressLabel}
                </dt>
                <dd>{siteInfo.address}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">
                  {footer.contactLabel}
                </dt>
                <dd>
                  <a
                    href={footerWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 hover:decoration-[var(--color-accent)]"
                  >
                    <WhatsappLogo size={15} weight="duotone" aria-hidden="true" />
                    <span>
                      {siteInfo.phoneLocal} ({siteInfo.whatsappNumber})
                    </span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">
                  {footer.facebookLabel}
                </dt>
                <dd>{siteInfo.facebook}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">
                  {footer.instagramLabel}
                </dt>
                <dd className="font-mono">{siteInfo.instagram}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)]">
          <p>{siteInfo.copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
