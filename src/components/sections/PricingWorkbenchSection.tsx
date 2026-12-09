import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  BookOpenText,
  Check,
  CheckCircle,
  Minus,
  Plus,
  WhatsappLogo,
} from '@phosphor-icons/react'

import { AnimatedPrice } from '@/components/motion'
import { Badge, Button } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getOfficialPackages, getOtherPrograms } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { usePointerSheen } from '@/hooks/usePointerSheen'
import {
  MAX_PARTICIPANTS,
  MIN_PARTICIPANTS,
  buildWhatsAppUrl,
  calculatePackageBreakdown,
  clampParticipants,
  formatRupiah,
} from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type {
  OtherProgramId,
  PackageId,
  ProgramOptionId,
  ProgramTrack,
} from '@/types/course'

const TRACK_ORDER: ProgramTrack[] = ['holiday', 'monthly', 'other']
const PARTICIPANT_PRESETS = [1, 2, 3, 5] as const

export interface PricingWorkbenchSectionProps {
  selectedTrack: ProgramTrack
  selectedPackageId: PackageId
  selectedOtherId: OtherProgramId
  participants: number
  onSelectTrack: (track: ProgramTrack) => void
  onSelectPackageId: (packageId: PackageId) => void
  onSelectOtherId: (otherId: OtherProgramId) => void
  onChangeParticipants: (next: number) => void
  onOpenMaterialsDrawer: () => void
  onApplyToBooking: (programId: ProgramOptionId, participants: number, track: ProgramTrack) => void
}

export function PricingWorkbenchSection({
  selectedTrack,
  selectedPackageId,
  selectedOtherId,
  participants,
  onSelectTrack,
  onSelectPackageId,
  onSelectOtherId,
  onChangeParticipants,
  onOpenMaterialsDrawer,
  onApplyToBooking,
}: PricingWorkbenchSectionProps) {
  const { lang } = useLanguage()
  const { pricingSection, siteInfo } = getSiteContent(lang)
  const officialPackages = getOfficialPackages(lang)
  const otherPrograms = getOtherPrograms(lang)
  const reduceMotion = useReducedMotion()
  const sheen = usePointerSheen()

  const trackPackages = officialPackages.filter((pkg) => pkg.track === selectedTrack)
  const activePackage =
    officialPackages.find((pkg) => pkg.id === selectedPackageId) ?? officialPackages[0]
  const activeOther =
    otherPrograms.find((item) => item.id === selectedOtherId) ?? otherPrograms[0]

  const safeParticipants = clampParticipants(participants)
  const breakdown = calculatePackageBreakdown(activePackage.id, safeParticipants)

  const springTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 380, damping: 32 }

  const activeTrackMeta = pricingSection.tracks[selectedTrack]

  const quickWhatsAppMessage =
    selectedTrack === 'other'
      ? lang === 'en'
        ? `Hello HASHTAG Admin (${siteInfo.whatsappNumber}), I would like to inquire about ${activeOther.name}.`
        : `Halo Admin HASHTAG (${siteInfo.whatsappNumber}), saya ingin berkonsultasi mengenai ${activeOther.name}.`
      : lang === 'en'
        ? `Hello HASHTAG Admin (${siteInfo.whatsappNumber}), I would like to register for ${activePackage.name} (${safeParticipants} participants, estimate ${formatRupiah(breakdown.totalPrice)}).`
        : `Halo Admin HASHTAG (${siteInfo.whatsappNumber}), saya ingin mendaftar ${activePackage.name} (${safeParticipants} orang, estimasi ${formatRupiah(breakdown.totalPrice)}).`

  const quickWhatsAppUrl = buildWhatsAppUrl(quickWhatsAppMessage)

  return (
    <section
      id="paket"
      aria-labelledby="paket-heading"
      className="relative overflow-clip py-16 md:py-24 border-t border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-4 max-w-[65ch]">
          <h2
            id="paket-heading"
            className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]"
          >
            {pricingSection.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {pricingSection.subtitle}
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-7">
            {/* 1. Segmented Track Rail (Section 5.8A) */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {pricingSection.trackStepLabel}
              </p>

              <div
                role="tablist"
                aria-label={pricingSection.trackStepLabel}
                className="grid grid-cols-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-1"
              >
                {TRACK_ORDER.map((track) => {
                  const isActive = selectedTrack === track
                  const meta = pricingSection.tracks[track]

                  return (
                    <button
                      key={track}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectTrack(track)}
                      className={cn(
                        'relative rounded-[10px] px-2 py-2.5 text-center transition-colors duration-150 cursor-pointer select-none',
                        'active:scale-[0.97] motion-reduce:active:scale-100',
                        'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                        isActive
                          ? 'text-[var(--color-accent-ink)]'
                          : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId={reduceMotion ? undefined : 'program-track-pill'}
                          transition={springTransition}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[10px] bg-[var(--color-accent)] shadow-[var(--shadow-calm)]"
                        />
                      ) : null}
                      <span className="relative z-10 block text-xs sm:text-sm font-semibold whitespace-nowrap">
                        <span className="sm:hidden">{meta.shortLabel}</span>
                        <span className="hidden sm:inline">{meta.label}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {activeTrackMeta.description}
              </p>
            </div>

            {selectedTrack === 'other' ? (
              /* 2x2 Asymmetric Matrix untuk 4 Other Programs (Section 5.8A) */
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {pricingSection.otherProgramsStepLabel}
                </p>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {otherPrograms.map((program) => {
                    const isSelected = program.id === activeOther.id

                    return (
                      <div
                        key={program.id}
                        className={cn(
                          'flex flex-col justify-between rounded-xl border transition-colors duration-150',
                          isSelected
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/55 ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                            : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectOtherId(program.id)}
                          aria-pressed={isSelected}
                          className="w-full flex-1 text-left p-4 pb-3 cursor-pointer rounded-t-xl active:scale-[0.99] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <span className="inline-block text-xs font-medium text-[var(--color-accent)]">
                                {program.priceLabel}
                              </span>
                              <h3 className="text-base font-semibold text-[var(--color-ink)]">
                                {program.name}
                              </h3>
                            </div>

                            <CheckCircle
                              size={20}
                              weight={isSelected ? 'fill' : 'regular'}
                              aria-hidden="true"
                              className={cn(
                                'shrink-0 mt-0.5 transition-colors',
                                isSelected
                                  ? 'text-[var(--color-accent)]'
                                  : 'text-[var(--color-border-strong)]',
                              )}
                            />
                          </div>

                          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                            {program.tagline}
                          </p>
                        </button>

                        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border)]/80 px-4 py-2.5">
                          <span className="text-xs font-medium text-[var(--color-muted)]">
                            {program.highlights[0]}
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              onSelectOtherId(program.id)
                              onApplyToBooking(program.id, safeParticipants, 'other')
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <span>{pricingSection.otherCardCta}</span>
                            <ArrowRight size={13} weight="bold" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : (
              <>
                {/* 2. Duration Selector untuk Holiday (2 opsi) & Monthly (3 opsi) */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {pricingSection.durationStepLabel}
                  </p>

                  <div
                    className={cn(
                      'grid grid-cols-1 gap-3',
                      selectedTrack === 'holiday' ? 'sm:grid-cols-2' : 'sm:grid-cols-3',
                    )}
                  >
                    {trackPackages.map((pkg) => {
                      const isActive = pkg.id === activePackage.id
                      const pkgBreakdown = calculatePackageBreakdown(pkg.id, 1)
                      const periodUnit =
                        pkg.unitType === 'week'
                          ? pricingSection.summaryLabels.weekUnit
                          : pricingSection.summaryLabels.monthUnit

                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => onSelectPackageId(pkg.id)}
                          className={cn(
                            'relative flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer',
                            'active:scale-[0.98] motion-reduce:active:scale-100',
                            'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                            isActive
                              ? 'border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                          )}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId={reduceMotion ? undefined : 'active-package-bg'}
                              transition={springTransition}
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-xl bg-[var(--color-accent-soft)]/45"
                            />
                          ) : null}

                          <div className="relative z-10 flex items-start justify-between gap-2">
                            <span
                              className={cn(
                                'text-sm font-semibold',
                                isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]',
                              )}
                            >
                              {pkg.durationLabel}
                            </span>
                            <CheckCircle
                              size={18}
                              weight={isActive ? 'fill' : 'regular'}
                              aria-hidden="true"
                              className={cn(
                                'shrink-0 mt-0.5',
                                isActive
                                  ? 'text-[var(--color-accent)]'
                                  : 'text-[var(--color-border-strong)]',
                              )}
                            />
                          </div>

                          <div className="relative z-10 mt-3 space-y-1">
                            <p className="font-mono text-lg font-semibold tabular-nums text-[var(--color-ink)]">
                              {formatRupiah(pkg.officialPrice)}
                            </p>
                            <p className="font-mono text-xs tabular-nums text-[var(--color-muted)]">
                              {formatRupiah(pkgBreakdown.equivalentPerUnit)} / {periodUnit}
                            </p>
                            <p className="text-xs font-medium text-[var(--color-success)] min-h-[1rem]">
                              {pkgBreakdown.savingsPerPerson > 0
                                ? `${pricingSection.summaryLabels.savePrefix} ${formatRupiah(pkgBreakdown.savingsPerPerson)}`
                                : ''}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 1 Inclusion Bar tenang (Section 5.8A, bukan 3 kartu terpisah) */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--color-accent)]/15 bg-[var(--color-accent-soft)]/50 px-4 py-3 text-sm">
                  <div className="inline-flex items-center gap-2 font-medium text-[var(--color-ink)]">
                    <Check
                      size={16}
                      weight="bold"
                      aria-hidden="true"
                      className="text-[var(--color-accent)] shrink-0"
                    />
                    <span>
                      {pricingSection.inclusionLabel}:{' '}
                      <strong className="font-semibold text-[var(--color-accent)]">
                        {pricingSection.inclusionItemsText}
                      </strong>
                    </span>
                  </div>
                  <span className="text-xs text-[var(--color-muted)]">
                    {activePackage.tagline}
                  </span>
                </div>

                {/* 3. Participant Stepper & Presets */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {pricingSection.participantsStepLabel}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onChangeParticipants(safeParticipants - 1)}
                        disabled={safeParticipants <= MIN_PARTICIPANTS}
                        aria-label={pricingSection.decreaseParticipantsLabel}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] text-[var(--color-ink)] hover:bg-[var(--color-accent-soft)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer active:scale-[0.97] motion-reduce:active:scale-100"
                      >
                        <Minus size={16} weight="bold" aria-hidden="true" />
                      </button>

                      <span className="min-w-[5.5rem] text-center font-mono text-sm font-semibold tabular-nums text-[var(--color-ink)]">
                        {safeParticipants} {pricingSection.participantUnit}
                      </span>

                      <button
                        type="button"
                        onClick={() => onChangeParticipants(safeParticipants + 1)}
                        disabled={safeParticipants >= MAX_PARTICIPANTS}
                        aria-label={pricingSection.increaseParticipantsLabel}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] text-[var(--color-ink)] hover:bg-[var(--color-accent-soft)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer active:scale-[0.97] motion-reduce:active:scale-100"
                      >
                        <Plus size={16} weight="bold" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {PARTICIPANT_PRESETS.map((preset) => {
                        const isPresetActive = safeParticipants === preset
                        return (
                          <button
                            key={preset}
                            type="button"
                            aria-pressed={isPresetActive}
                            onClick={() => onChangeParticipants(preset)}
                            className={cn(
                              'rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer',
                              'active:scale-[0.97] motion-reduce:active:scale-100',
                              isPresetActive
                                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                                : 'border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink)] hover:border-[var(--color-border-strong)]',
                            )}
                          >
                            {preset} {pricingSection.participantUnit}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Panel: Sticky Live Summary Card / Consultation Brief Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              onPointerMove={sheen.onPointerMove}
              className={cn(
                'overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-calm)]',
                sheen.enabled && 'pointer-sheen calm-hover-elevate',
              )}
            >
              <div className="h-1.5 w-full bg-[var(--color-accent)]" aria-hidden="true" />

              {selectedTrack === 'other' ? (
                <div className="relative p-6 md:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                        {activeOther.name}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        {pricingSection.tracks.other.label}
                      </p>
                    </div>
                    <Badge variant="accent">{activeOther.priceLabel}</Badge>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-1.5">
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      {pricingSection.otherPriceLabel}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                      {activeOther.description}
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm text-[var(--color-ink)]">
                    {activeOther.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <Check
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                    {pricingSection.summaryLabels.otherNote}
                  </p>

                  <div className="space-y-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full whitespace-nowrap"
                      onClick={() => onApplyToBooking(activeOther.id, safeParticipants, 'other')}
                    >
                      <span>{pricingSection.summaryLabels.otherSelectCta}</span>
                      <ArrowRight size={18} weight="bold" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full whitespace-nowrap"
                      onClick={onOpenMaterialsDrawer}
                    >
                      <BookOpenText size={18} weight="regular" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.materialsCta}</span>
                    </Button>

                    <a
                      href={quickWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50 transition-colors whitespace-nowrap"
                    >
                      <WhatsappLogo size={16} weight="duotone" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.whatsappCta}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="relative p-6 md:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                        {activePackage.name}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        {safeParticipants} {pricingSection.participantUnit} ·{' '}
                        {activePackage.durationLabel}
                      </p>
                    </div>
                    <Badge variant="accent">{activePackage.durationShortLabel}</Badge>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-1.5">
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      {pricingSection.summaryLabels.total}
                    </p>
                    <AnimatedPrice
                      value={breakdown.totalPrice}
                      className="block font-mono text-[clamp(1.875rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--color-ink)]"
                    />
                    <p className="text-xs text-[var(--color-muted)] tabular-nums">
                      {breakdown.unitType === 'week'
                        ? pricingSection.summaryLabels.perWeekLabel
                        : pricingSection.summaryLabels.perMonthLabel}
                      :{' '}
                      <span className="font-mono font-medium text-[var(--color-ink)]">
                        {formatRupiah(breakdown.equivalentPerUnit)} /{' '}
                        {breakdown.unitType === 'week'
                          ? pricingSection.summaryLabels.weekUnit
                          : pricingSection.summaryLabels.monthUnit}
                      </span>
                    </p>
                  </div>

                  <dl className="divide-y divide-[var(--color-border)] text-sm">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[var(--color-muted)]">
                        {pricingSection.summaryLabels.perParticipant}
                      </dt>
                      <dd className="font-mono font-medium tabular-nums text-[var(--color-ink)]">
                        {formatRupiah(breakdown.unitPrice)}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[var(--color-muted)]">
                        {breakdown.unitType === 'week'
                          ? pricingSection.summaryLabels.savingsWeekLabel
                          : pricingSection.summaryLabels.savingsMonthLabel}
                      </dt>
                      <dd
                        className={cn(
                          'font-mono font-medium tabular-nums text-right',
                          breakdown.totalSavings > 0
                            ? 'text-[var(--color-success)]'
                            : 'text-[var(--color-muted)]',
                        )}
                      >
                        {breakdown.totalSavings > 0
                          ? `${pricingSection.summaryLabels.savePrefix} ${formatRupiah(breakdown.totalSavings)}`
                          : pricingSection.summaryLabels.noSavingsLabel}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[var(--color-muted)]">
                        {pricingSection.summaryLabels.included}
                      </dt>
                      <dd className="text-right font-medium text-[var(--color-ink)]">
                        {pricingSection.summaryLabels.includedValue}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                    {pricingSection.summaryLabels.sourceNote}
                  </p>

                  <div className="space-y-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full whitespace-nowrap"
                      onClick={() =>
                        onApplyToBooking(activePackage.id, safeParticipants, activePackage.track)
                      }
                    >
                      <span>{pricingSection.summaryLabels.selectCta}</span>
                      <ArrowRight size={18} weight="bold" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full whitespace-nowrap"
                      onClick={onOpenMaterialsDrawer}
                    >
                      <BookOpenText size={18} weight="regular" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.materialsCta}</span>
                    </Button>

                    <a
                      href={quickWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50 transition-colors whitespace-nowrap"
                    >
                      <WhatsappLogo size={16} weight="duotone" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.whatsappCta}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
