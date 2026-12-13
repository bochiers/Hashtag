import { useCallback, useEffect, useRef } from 'react'
import {
  ArrowRight,
  BookOpenText,
  Check,
  CheckCircle,
  Clock,
  Minus,
  Plus,
  WhatsappLogo,
} from '@phosphor-icons/react'

import { AnimatedPrice } from '@/components/motion'
import { Badge, Button } from '@/components/ui'
import { WhatsAppText } from '@/components/ui/WhatsAppText'
import { useLanguage } from '@/context/language-store'
import {
  getGeneralClassPrograms,
  getGeneralStudySlots,
  getInquiryPackages,
  getPricedPackages,
} from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { usePointerSheen } from '@/hooks/usePointerSheen'
import { GSAP_MEDIA_QUERIES, gsap, refreshScrollTriggersSoon, useGSAP } from '@/lib/gsap'
import {
  MAX_PARTICIPANTS,
  MIN_PARTICIPANTS,
  buildWhatsAppUrl,
  calculatePackageBreakdown,
  clampParticipants,
  formatParticipantCount,
  formatRupiah,
  isPricedPackageId,
} from '@/lib/pricing'
import { cn } from '@/lib/utils'
import type {
  GeneralClassProgramId,
  PricedPackageId,
  ProgramOptionId,
  ProgramTrack,
  StudySlotId,
} from '@/types/course'

const TRACK_ORDER: ProgramTrack[] = ['holiday', 'general-package', 'general-class']
const PARTICIPANT_PRESETS = [1, 2, 3, 5] as const

export interface PricingWorkbenchSectionProps {
  selectedTrack: ProgramTrack
  selectedHolidayOptionId: PricedPackageId | 'holiday-3w'
  selectedGeneralPackageId: PricedPackageId | 'speaking-class' | 'speaking-for-job-umum'
  selectedGeneralClassId: GeneralClassProgramId
  selectedStudySlot: StudySlotId
  participants: number
  onSelectTrack: (track: ProgramTrack) => void
  onSelectHolidayOption: (id: PricedPackageId | 'holiday-3w') => void
  onSelectGeneralPackage: (
    id: PricedPackageId | 'speaking-class' | 'speaking-for-job-umum',
  ) => void
  onSelectGeneralClass: (id: GeneralClassProgramId) => void
  onSelectStudySlot: (slot: StudySlotId) => void
  onChangeParticipants: (next: number) => void
  onOpenTopicsDrawer: () => void
  onApplyToBooking: (
    programId: ProgramOptionId,
    participants: number,
    track: ProgramTrack,
    studySlot?: StudySlotId,
  ) => void
}

export function PricingWorkbenchSection({
  selectedTrack,
  selectedHolidayOptionId,
  selectedGeneralPackageId,
  selectedGeneralClassId,
  selectedStudySlot,
  participants,
  onSelectTrack,
  onSelectHolidayOption,
  onSelectGeneralPackage,
  onSelectGeneralClass,
  onSelectStudySlot,
  onChangeParticipants,
  onOpenTopicsDrawer,
  onApplyToBooking,
}: PricingWorkbenchSectionProps) {
  const { lang } = useLanguage()
  const { pricingSection } = getSiteContent(lang)
  const pricedPackages = getPricedPackages(lang)
  const inquiryPackages = getInquiryPackages(lang)
  const generalPrograms = getGeneralClassPrograms(lang)
  const studySlots = getGeneralStudySlots(lang)
  const sheen = usePointerSheen()
  const sectionRef = useRef<HTMLElement>(null)

  // Single measured pill per segmented control (menggantikan layoutId framer).
  const trackRailRef = useRef<HTMLDivElement>(null)
  const trackPillRef = useRef<HTMLSpanElement>(null)
  const trackBtnRefs = useRef<Partial<Record<ProgramTrack, HTMLButtonElement | null>>>({})
  const holidayGridRef = useRef<HTMLDivElement>(null)
  const holidayPillRef = useRef<HTMLSpanElement>(null)
  const holidayBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const monthlyGridRef = useRef<HTMLDivElement>(null)
  const monthlyPillRef = useRef<HTMLSpanElement>(null)
  const monthlyBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const pillsDidInitRef = useRef(false)
  const prevTrackRef = useRef<ProgramTrack>(selectedTrack)

  const placePill = useCallback(
    (
      container: HTMLElement | null,
      pill: HTMLElement | null,
      btn: HTMLElement | null | undefined,
      instant: boolean,
    ) => {
      if (!container || !pill) return
      if (!btn) {
        gsap.set(pill, { autoAlpha: 0 })
        return
      }
      const cRect = container.getBoundingClientRect()
      const bRect = btn.getBoundingClientRect()
      const vars = {
        x: bRect.left - cRect.left,
        y: bRect.top - cRect.top,
        width: bRect.width,
        height: bRect.height,
        autoAlpha: 1,
      }
      if (instant) {
        gsap.set(pill, vars)
      } else {
        gsap.to(pill, { ...vars, duration: 0.3, ease: 'power3.out' })
      }
    },
    [],
  )

  // Diletakkan SEBELUM useGSAP entrance agar pengukuran rect terjadi sebelum
  // fromTo entrance menerapkan transform y pada kartu.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion: isReduced } = context.conditions ?? {}
          const trackChanged = prevTrackRef.current !== selectedTrack
          const instantAll = Boolean(isReduced) || !pillsDidInitRef.current

          placePill(
            trackRailRef.current,
            trackPillRef.current,
            trackBtnRefs.current[selectedTrack],
            instantAll,
          )

          if (selectedTrack === 'holiday') {
            placePill(
              holidayGridRef.current,
              holidayPillRef.current,
              holidayBtnRefs.current[selectedHolidayOptionId],
              instantAll || trackChanged,
            )
          }

          if (selectedTrack === 'general-package') {
            placePill(
              monthlyGridRef.current,
              monthlyPillRef.current,
              monthlyBtnRefs.current[selectedGeneralPackageId],
              instantAll || trackChanged,
            )
          }

          prevTrackRef.current = selectedTrack
          pillsDidInitRef.current = true
        },
      )
      return () => mm.revert()
    },
    {
      scope: sectionRef,
      dependencies: [selectedTrack, selectedHolidayOptionId, selectedGeneralPackageId],
    },
  )

  // Jaga posisi pill tetap benar saat viewport berubah / ScrollTrigger.refresh().
  useEffect(() => {
    if (typeof window === 'undefined') return
    const onResize = () => {
      placePill(trackRailRef.current, trackPillRef.current, trackBtnRefs.current[selectedTrack], true)
      if (selectedTrack === 'holiday') {
        placePill(
          holidayGridRef.current,
          holidayPillRef.current,
          holidayBtnRefs.current[selectedHolidayOptionId],
          true,
        )
      }
      if (selectedTrack === 'general-package') {
        placePill(
          monthlyGridRef.current,
          monthlyPillRef.current,
          monthlyBtnRefs.current[selectedGeneralPackageId],
          true,
        )
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [placePill, selectedTrack, selectedHolidayOptionId, selectedGeneralPackageId])

  useGSAP(
    () => {
      const sectionEl = sectionRef.current
      if (!sectionEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          always: GSAP_MEDIA_QUERIES.always,
          reduceMotion: GSAP_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const { reduceMotion: isReduced } = context.conditions ?? {}

          if (isReduced) {
            gsap.set('[data-track-panel], [data-pricing-option]', {
              clearProps: 'transform,opacity',
            })
            return
          }

          gsap.fromTo(
            '[data-track-panel]',
            { opacity: 0.92, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.32,
              clearProps: 'transform,opacity',
            },
          )

          const optionCards = gsap.utils.toArray<HTMLElement>('[data-pricing-option]', sectionEl)
          if (optionCards.length > 0) {
            gsap.fromTo(
              optionCards,
              { opacity: 0.92, y: 12 },
              {
                opacity: 1,
                y: 0,
                stagger: 0.05,
                duration: 0.32,
                clearProps: 'transform,opacity',
                overwrite: 'auto',
              },
            )
          }
        },
      )

      const cancelRefresh = refreshScrollTriggersSoon()

      return () => {
        cancelRefresh()
        mm.revert()
      }
    },
    { scope: sectionRef, dependencies: [selectedTrack], revertOnUpdate: true },
  )

  const safeParticipants = clampParticipants(participants)
  const participantText = formatParticipantCount(safeParticipants, lang)

  const holidayPriced = pricedPackages.filter((pkg) => pkg.track === 'holiday')
  const holidayThreeWeeks = inquiryPackages.find((pkg) => pkg.id === 'holiday-3w')!
  const monthlyPriced = pricedPackages.filter((pkg) => pkg.track === 'general-package')
  const generalPackageSpeaking = inquiryPackages.filter(
    (pkg) => pkg.track === 'general-package',
  )

  const activeGeneralClass =
    generalPrograms.find((item) => item.id === selectedGeneralClassId) ?? generalPrograms[0]
  const activeSlotObj =
    studySlots.find((slot) => slot.value === selectedStudySlot) ?? studySlots[0]

  // Determine the active option based on track
  const activeOptionId: ProgramOptionId =
    selectedTrack === 'holiday'
      ? selectedHolidayOptionId
      : selectedTrack === 'general-package'
        ? selectedGeneralPackageId
        : activeGeneralClass.id

  const activePricedPackage = isPricedPackageId(activeOptionId)
    ? pricedPackages.find((pkg) => pkg.id === activeOptionId) ?? pricedPackages[0]
    : null
  const activeInquiryPackage =
    !activePricedPackage && selectedTrack !== 'general-class'
      ? inquiryPackages.find((pkg) => pkg.id === activeOptionId) ?? holidayThreeWeeks
      : null

  const breakdown = activePricedPackage
    ? calculatePackageBreakdown(activePricedPackage.id, safeParticipants)
    : null

  const activeTrackMeta = pricingSection.tracks[selectedTrack]

  const quickWhatsAppMessage = (() => {
    if (selectedTrack === 'general-class') {
      return lang === 'en'
        ? `Hello HASHTAG English Course Pare Admin, I would like to inquire about General Class (${activeGeneralClass.name}) at ${activeSlotObj.fullLabel} for ${participantText}.`
        : `Halo Admin HASHTAG English Course Pare, saya ingin berkonsultasi mengenai General Class (${activeGeneralClass.name}) jam ${activeSlotObj.fullLabel} untuk ${participantText}.`
    }
    if (activePricedPackage && breakdown) {
      return lang === 'en'
        ? `Hello HASHTAG English Course Pare Admin, I would like to register for ${activePricedPackage.name} (${participantText}, estimate ${formatRupiah(breakdown.totalPrice)}).`
        : `Halo Admin HASHTAG English Course Pare, saya ingin mendaftar ${activePricedPackage.name} (${participantText}, estimasi ${formatRupiah(breakdown.totalPrice)}).`
    }
    const targetName = activeInquiryPackage?.name ?? holidayThreeWeeks.name
    return lang === 'en'
      ? `Hello HASHTAG English Course Pare Admin, I would like to ask about ${targetName} (${participantText}).`
      : `Halo Admin HASHTAG English Course Pare, saya ingin menanyakan ${targetName} (${participantText}).`
  })()

  const quickWhatsAppUrl = buildWhatsAppUrl(quickWhatsAppMessage)

  const renderParticipantStepper = () => (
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

          <span className="min-w-[6rem] text-center font-mono text-sm font-semibold tabular-nums text-[var(--color-ink)]">
            {participantText}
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
                {formatParticipantCount(preset, lang)}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )

  return (
    <section
      ref={sectionRef}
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
            {/* 1. Segmented Track Rail (3 Kategori Resmi) */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {pricingSection.trackStepLabel}
              </p>

              <div
                ref={trackRailRef}
                role="tablist"
                aria-label={pricingSection.trackStepLabel}
                className="relative grid grid-cols-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-1"
              >
                <span
                  ref={trackPillRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 rounded-[10px] bg-[var(--color-accent)] shadow-[var(--shadow-calm)]"
                  style={{ opacity: 0 }}
                />
                {TRACK_ORDER.map((track) => {
                  const isActive = selectedTrack === track
                  const meta = pricingSection.tracks[track]

                  return (
                    <button
                      key={track}
                      ref={(node) => {
                        trackBtnRefs.current[track] = node
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectTrack(track)}
                      className={cn(
                        'relative z-10 rounded-[10px] px-1.5 py-2.5 text-center transition-colors duration-150 cursor-pointer select-none',
                        'active:scale-[0.97] motion-reduce:active:scale-100',
                        'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                        isActive
                          ? 'text-[var(--color-accent-ink)]'
                          : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
                      )}
                    >
                      <span className="relative z-10 block text-[11px] sm:text-sm font-semibold whitespace-nowrap truncate">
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

            {selectedTrack === 'holiday' ? (
              /* KATEGORI 1: Program Holiday (1 Minggu 400k, 2 Minggu 750k, 3 Minggu Konsultasi Admin) */
              <div data-track-panel className="space-y-7">
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {pricingSection.packageStepLabel}
                  </p>

                  <div ref={holidayGridRef} className="relative grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <span
                      ref={holidayPillRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 z-10 rounded-xl bg-[var(--color-accent-soft)]/45"
                      style={{ opacity: 0 }}
                    />
                    {holidayPriced.map((pkg) => {
                      const isActive = selectedHolidayOptionId === pkg.id
                      const pkgBreakdown = calculatePackageBreakdown(pkg.id, 1)

                      return (
                        <button
                          key={pkg.id}
                          ref={(node) => {
                            holidayBtnRefs.current[pkg.id] = node
                          }}
                          data-pricing-option
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => onSelectHolidayOption(pkg.id)}
                          className={cn(
                            'relative flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer',
                            'active:scale-[0.98] motion-reduce:active:scale-100',
                            'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                            isActive
                              ? 'border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                          )}
                        >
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
                              {formatRupiah(pkgBreakdown.equivalentPerUnit)} /{' '}
                              {pricingSection.summaryLabels.weekUnit}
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

                    {/* Holiday 3 Minggu -> Konsultasi Admin */}
                    <button
                      ref={(node) => {
                        holidayBtnRefs.current['holiday-3w'] = node
                      }}
                      data-pricing-option
                      type="button"
                      aria-pressed={selectedHolidayOptionId === 'holiday-3w'}
                      onClick={() => onSelectHolidayOption('holiday-3w')}
                      className={cn(
                        'relative flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer',
                        'active:scale-[0.98] motion-reduce:active:scale-100',
                        'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                        selectedHolidayOptionId === 'holiday-3w'
                          ? 'border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                      )}
                    >
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            'text-sm font-semibold',
                            selectedHolidayOptionId === 'holiday-3w'
                              ? 'text-[var(--color-accent)]'
                              : 'text-[var(--color-ink)]',
                          )}
                        >
                          {holidayThreeWeeks.shortLabel}
                        </span>
                        <CheckCircle
                          size={18}
                          weight={selectedHolidayOptionId === 'holiday-3w' ? 'fill' : 'regular'}
                          aria-hidden="true"
                          className={cn(
                            'shrink-0 mt-0.5',
                            selectedHolidayOptionId === 'holiday-3w'
                              ? 'text-[var(--color-accent)]'
                              : 'text-[var(--color-border-strong)]',
                          )}
                        />
                      </div>

                      <div className="relative z-10 mt-3 space-y-1">
                        <p className="text-sm font-semibold text-[var(--color-accent)]">
                          {holidayThreeWeeks.priceLabel}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                          {holidayThreeWeeks.tagline}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Inclusion Bar */}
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
                </div>

                {renderParticipantStepper()}
              </div>
            ) : selectedTrack === 'general-package' ? (
              /* KATEGORI 2: Program Paket Umum (1/2/3 Bulan + 2-Column Inquiry Strip Speaking Class & Speaking for Job) */
              <div data-track-panel className="space-y-7">
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {pricingSection.packageStepLabel}
                  </p>

                  <div ref={monthlyGridRef} className="relative grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <span
                      ref={monthlyPillRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 z-10 rounded-xl bg-[var(--color-accent-soft)]/45"
                      style={{ opacity: 0 }}
                    />
                    {monthlyPriced.map((pkg) => {
                      const isActive = selectedGeneralPackageId === pkg.id
                      const pkgBreakdown = calculatePackageBreakdown(pkg.id, 1)

                      return (
                        <button
                          key={pkg.id}
                          ref={(node) => {
                            monthlyBtnRefs.current[pkg.id] = node
                          }}
                          data-pricing-option
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => onSelectGeneralPackage(pkg.id)}
                          className={cn(
                            'relative flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer',
                            'active:scale-[0.98] motion-reduce:active:scale-100',
                            'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                            isActive
                              ? 'border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                          )}
                        >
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
                              {formatRupiah(pkgBreakdown.equivalentPerUnit)} /{' '}
                              {pricingSection.summaryLabels.monthUnit}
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

                {/* 1 Inclusion Bar */}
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
                </div>

                {/* 2-Column Inquiry Strip: Speaking Class & Speaking for Job (Section 5.8A) */}
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                    {pricingSection.additionalSpeakingLabel}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {generalPackageSpeaking.map((item) => {
                      const isSelected = selectedGeneralPackageId === item.id
                      return (
                        <button
                          key={item.id}
                          data-pricing-option
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            onSelectGeneralPackage(
                              item.id as 'speaking-class' | 'speaking-for-job-umum',
                            )
                          }
                          className={cn(
                            'flex flex-col justify-between gap-2 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer',
                            'active:scale-[0.98] motion-reduce:active:scale-100',
                            'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                            isSelected
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/55 ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-xs font-medium text-[var(--color-accent)] block">
                                {item.priceLabel}
                              </span>
                              <span className="text-base font-semibold text-[var(--color-ink)]">
                                {item.shortLabel}
                              </span>
                            </div>
                            <CheckCircle
                              size={18}
                              weight={isSelected ? 'fill' : 'regular'}
                              aria-hidden="true"
                              className={cn(
                                'shrink-0 mt-0.5',
                                isSelected
                                  ? 'text-[var(--color-accent)]'
                                  : 'text-[var(--color-border-strong)]',
                              )}
                            />
                          </div>
                          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                            {item.tagline}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {renderParticipantStepper()}
              </div>
            ) : (
              /* KATEGORI 3: General Class - Pare, Kediri (Tanpa Kost): 7 Program + 5 Slot Jam */
              <div data-track-panel className="space-y-7">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--color-ink)]">
                      {pricingSection.generalProgramsStepLabel}
                    </p>
                    <span className="text-xs text-[var(--color-muted)]">
                      <WhatsAppText
                        text={pricingSection.tracks['general-class'].rateNote}
                        message={quickWhatsAppMessage}
                      />
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {generalPrograms.map((prog) => {
                      const isSelected = prog.id === activeGeneralClass.id

                      return (
                        <div
                          key={prog.id}
                          data-pricing-option
                          className={cn(
                            'flex flex-col justify-between rounded-xl border transition-colors duration-150',
                            prog.fullSpan && 'sm:col-span-2',
                            isSelected
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/55 ring-1 ring-[var(--color-accent)] shadow-[var(--shadow-calm)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                          )}
                        >
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onSelectGeneralClass(prog.id)}
                            className="w-full flex-1 text-left p-4 pb-3 cursor-pointer rounded-t-xl active:scale-[0.99] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1">
                                <span className="inline-block text-xs font-medium text-[var(--color-accent)]">
                                  {prog.priceLabel}
                                </span>
                                <h3 className="text-base font-semibold text-[var(--color-ink)]">
                                  {prog.name}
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

                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-muted)]">
                              {prog.description}
                            </p>
                          </button>

                          <div className="flex items-center justify-end border-t border-[var(--color-border)]/75 px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectGeneralClass(prog.id)
                                onApplyToBooking(
                                  prog.id,
                                  safeParticipants,
                                  'general-class',
                                  selectedStudySlot,
                                )
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              <span>{pricingSection.generalCardCta}</span>
                              <ArrowRight size={13} weight="bold" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* 5 Slot Jam Belajar General Class Picker */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {pricingSection.studySlotStepLabel}
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {studySlots.map((slot) => {
                      const isSlotActive = selectedStudySlot === slot.value
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          aria-pressed={isSlotActive}
                          onClick={() => onSelectStudySlot(slot.value)}
                          className={cn(
                            'flex flex-col justify-between gap-1.5 rounded-xl border p-3.5 text-left transition-colors cursor-pointer',
                            'active:scale-[0.98] motion-reduce:active:scale-100',
                            'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]',
                            slot.isKidsSpecial && 'sm:col-span-2 sm:order-last',
                            isSlotActive
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/60 ring-1 ring-[var(--color-accent)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
                          )}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums whitespace-nowrap text-[var(--color-ink)]">
                              <Clock
                                size={14}
                                weight="regular"
                                aria-hidden="true"
                                className="text-[var(--color-accent)] shrink-0"
                              />
                              {slot.timeLabel}
                            </span>
                            {slot.isKidsSpecial ? (
                              <Badge variant="accent">{pricingSection.kidsSlotBadge}</Badge>
                            ) : null}
                          </div>
                          <span className="text-xs text-[var(--color-muted)]">
                            {slot.periodLabel}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {renderParticipantStepper()}
              </div>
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

              {activePricedPackage && breakdown ? (
                <div className="relative p-6 md:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                        {activePricedPackage.name}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        {participantText} · {activePricedPackage.durationLabel}
                      </p>
                    </div>
                    <Badge variant="accent">{activePricedPackage.durationShortLabel}</Badge>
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

                  <div className="text-xs leading-relaxed text-[var(--color-muted)]">
                    <p>
                      <WhatsAppText
                        text={pricingSection.summaryLabels.sourceNote}
                        message={quickWhatsAppMessage}
                      />
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full whitespace-nowrap"
                      onClick={() =>
                        onApplyToBooking(
                          activePricedPackage.id,
                          safeParticipants,
                          selectedTrack,
                          'flexible',
                        )
                      }
                    >
                      <span>{pricingSection.summaryLabels.selectCta}</span>
                      <ArrowRight size={18} weight="bold" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full whitespace-nowrap"
                      onClick={onOpenTopicsDrawer}
                    >
                      <BookOpenText size={18} weight="regular" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.topicsCta}</span>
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
              ) : selectedTrack === 'general-class' ? (
                /* General Class Consultation Brief Card */
                <div className="relative p-6 md:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                        {activeGeneralClass.name}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        {pricingSection.summaryLabels.generalMetaNote}
                      </p>
                    </div>
                    <Badge variant="accent">{activeGeneralClass.priceLabel}</Badge>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-2">
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      {pricingSection.inquiryLabel}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                      {activeGeneralClass.description}
                    </p>
                  </div>

                  <dl className="divide-y divide-[var(--color-border)] text-sm">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[var(--color-muted)]">
                        {pricingSection.summaryLabels.chosenSlotLabel}
                      </dt>
                      <dd className="font-mono text-xs sm:text-sm font-medium text-right text-[var(--color-ink)]">
                        {activeSlotObj.fullLabel}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-[var(--color-muted)]">
                        {pricingSection.participantsStepLabel}
                      </dt>
                      <dd className="font-mono font-medium tabular-nums text-[var(--color-ink)]">
                        {participantText}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                    <WhatsAppText
                      text={pricingSection.summaryLabels.inquiryNote}
                      message={quickWhatsAppMessage}
                    />
                  </p>

                  <div className="space-y-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full whitespace-nowrap"
                      onClick={() =>
                        onApplyToBooking(
                          activeGeneralClass.id,
                          safeParticipants,
                          'general-class',
                          selectedStudySlot,
                        )
                      }
                    >
                      <span>{pricingSection.summaryLabels.inquiryCta}</span>
                      <ArrowRight size={18} weight="bold" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full whitespace-nowrap"
                      onClick={onOpenTopicsDrawer}
                    >
                      <BookOpenText size={18} weight="regular" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.topicsCta}</span>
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
                /* Inquiry Option (Holiday 3 Minggu / Speaking Class / Speaking for Job) */
                <div className="relative p-6 md:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                        {activeInquiryPackage?.name}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">{participantText}</p>
                    </div>
                    <Badge variant="accent">
                      {activeInquiryPackage?.priceLabel ?? pricingSection.inquiryLabel}
                    </Badge>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-1.5">
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      {pricingSection.inquiryLabel}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                      {activeInquiryPackage?.description}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                    <WhatsAppText
                      text={pricingSection.summaryLabels.inquiryNote}
                      message={quickWhatsAppMessage}
                    />
                  </p>

                  <div className="space-y-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full whitespace-nowrap"
                      onClick={() =>
                        onApplyToBooking(
                          activeInquiryPackage?.id ?? 'holiday-3w',
                          safeParticipants,
                          selectedTrack,
                          'flexible',
                        )
                      }
                    >
                      <span>{pricingSection.summaryLabels.inquiryCta}</span>
                      <ArrowRight size={18} weight="bold" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full whitespace-nowrap"
                      onClick={onOpenTopicsDrawer}
                    >
                      <BookOpenText size={18} weight="regular" aria-hidden="true" />
                      <span>{pricingSection.summaryLabels.topicsCta}</span>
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
