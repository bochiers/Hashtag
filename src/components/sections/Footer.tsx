import { Hash } from '@phosphor-icons/react'

import { BOOKING_SECTION_CONTENT, NAV_LINKS, SITE_INFO } from '@/data/siteContent'

export function Footer() {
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
              <span>{SITE_INFO.brandName}</span>
            </a>
            <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--color-muted)]">
              {BOOKING_SECTION_CONTENT.footerSummary}
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-[var(--color-ink)]">Navigasi</h3>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[var(--color-ink)] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#daftar" className="hover:text-[var(--color-ink)] transition-colors">
                  {SITE_INFO.primaryCtaLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-semibold text-[var(--color-ink)]">Cabang & Kontak</h3>
            <dl className="space-y-2 text-sm text-[var(--color-muted)]">
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">Alamat kelas</dt>
                <dd>{SITE_INFO.addressPlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">Kontak admin</dt>
                <dd>{SITE_INFO.contactPlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-ink)]">Jam operasional</dt>
                <dd>{SITE_INFO.hoursPlaceholder}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)]">
          <p>{SITE_INFO.copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
