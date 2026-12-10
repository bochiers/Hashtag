import { useCallback, useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'

import { FloatingWhatsAppButton, ScrollProgressBar } from '@/components/motion'
import {
  BookingSection,
  FaqSection,
  Footer,
  HeroSection,
  Navbar,
  OfflineMethodSection,
  PricingWorkbenchSection,
  ScheduleFlowSection,
  SyllabusDrawer,
} from '@/components/sections'
import { LanguageProvider } from '@/context/LanguageContext'
import { useLanguage } from '@/context/language-store'
import {
  getGeneralClassPrograms,
  getInquiryPackages,
  getPricedPackages,
} from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { useBookingForm } from '@/hooks/useBookingForm'
import { ScrollTrigger, refreshScrollTriggersSoon } from '@/lib/gsap'
import { calculatePackageBreakdown, isPricedPackageId } from '@/lib/pricing'
import type {
  GeneralClassProgramId,
  PricedPackageId,
  ProgramOptionId,
  ProgramTrack,
  StudySlotId,
} from '@/types/course'

function HashtagLandingPage() {
  const { lang } = useLanguage()
  const pricedPackages = useMemo(() => getPricedPackages(lang), [lang])
  const inquiryPackages = useMemo(() => getInquiryPackages(lang), [lang])
  const generalPrograms = useMemo(() => getGeneralClassPrograms(lang), [lang])
  const { navbar } = getSiteContent(lang)

  const [selectedTrack, setSelectedTrack] = useState<ProgramTrack>('general-package')
  const [selectedHolidayOptionId, setSelectedHolidayOptionId] = useState<
    PricedPackageId | 'holiday-3w'
  >('holiday-2w')
  const [selectedGeneralPackageId, setSelectedGeneralPackageId] = useState<
    PricedPackageId | 'speaking-class' | 'speaking-for-job-umum'
  >('monthly-1m')
  const [selectedGeneralClassId, setSelectedGeneralClassId] =
    useState<GeneralClassProgramId>('gc-speaking')
  const [selectedStudySlot, setSelectedStudySlot] = useState<StudySlotId>('07:30-09:00')
  const [participants, setParticipants] = useState<number>(1)
  const [topicsDrawerOpen, setTopicsDrawerOpen] = useState(false)
  const [hasAppliedFromCalculator, setHasAppliedFromCalculator] = useState(false)

  useEffect(() => {
    const cancel = refreshScrollTriggersSoon()
    return cancel
  }, [lang])

  useEffect(() => {
    let active = true
    document.fonts?.ready.then(() => {
      if (active) {
        ScrollTrigger.refresh()
      }
    })
    return () => {
      active = false
    }
  }, [])

  const resolveProgramSummary = useCallback(
    (programId: ProgramOptionId, count: number) => {
      if (isPricedPackageId(programId)) {
        const pkg = pricedPackages.find((item) => item.id === programId)
        if (!pkg) return null
        const breakdown = calculatePackageBreakdown(pkg.id, count)
        return {
          programName: `${pkg.name} (${pkg.includedItems.join(', ')})`,
          quotedTotal: breakdown.totalPrice,
        }
      }

      const inquiry = inquiryPackages.find((item) => item.id === programId)
      if (inquiry) {
        return {
          programName: inquiry.name,
          quotedTotal: null,
        }
      }

      const general = generalPrograms.find((item) => item.id === programId)
      if (general) {
        return {
          programName: `General Class - ${general.name}`,
          quotedTotal: null,
        }
      }

      return null
    },
    [generalPrograms, inquiryPackages, pricedPackages],
  )

  const booking = useBookingForm({
    lang,
    initialProgramId: 'monthly-1m',
    initialParticipants: 1,
    resolveProgramSummary,
  })

  const handleApplyToBooking = useCallback(
    (
      programId: ProgramOptionId,
      count: number,
      track: ProgramTrack,
      studySlot: StudySlotId = 'flexible',
    ) => {
      booking.applyProgramSelection({
        programId,
        participants: count,
        intent: track,
        studySlot,
      })
      setHasAppliedFromCalculator(true)

      const bookingEl = document.getElementById('daftar')
      bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [booking],
  )

  const activeOptionId: ProgramOptionId =
    selectedTrack === 'holiday'
      ? selectedHolidayOptionId
      : selectedTrack === 'general-package'
        ? selectedGeneralPackageId
        : selectedGeneralClassId

  const activePriced = isPricedPackageId(activeOptionId)
    ? pricedPackages.find((pkg) => pkg.id === activeOptionId) ?? pricedPackages[0]
    : null
  const activeInquiry = !activePriced
    ? inquiryPackages.find((item) => item.id === activeOptionId) ?? null
    : null
  const activeGeneral =
    !activePriced && !activeInquiry
      ? generalPrograms.find((item) => item.id === activeOptionId) ?? generalPrograms[0]
      : null

  const drawerActiveLabel = activePriced
    ? activePriced.name
    : activeInquiry
      ? activeInquiry.name
      : activeGeneral?.name ?? ''
  const drawerActivePrice = activePriced ? activePriced.officialPrice : null

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-accent-ink)]"
        >
          {navbar.skipToContentLabel}
        </a>

        <ScrollProgressBar />
        <Navbar />

        <main id="konten-utama" className="flex-1">
          <HeroSection />
          <OfflineMethodSection />
          <PricingWorkbenchSection
            selectedTrack={selectedTrack}
            selectedHolidayOptionId={selectedHolidayOptionId}
            selectedGeneralPackageId={selectedGeneralPackageId}
            selectedGeneralClassId={selectedGeneralClassId}
            selectedStudySlot={selectedStudySlot}
            participants={participants}
            onSelectTrack={setSelectedTrack}
            onSelectHolidayOption={setSelectedHolidayOptionId}
            onSelectGeneralPackage={setSelectedGeneralPackageId}
            onSelectGeneralClass={setSelectedGeneralClassId}
            onSelectStudySlot={setSelectedStudySlot}
            onChangeParticipants={setParticipants}
            onOpenTopicsDrawer={() => setTopicsDrawerOpen(true)}
            onApplyToBooking={handleApplyToBooking}
          />
          <ScheduleFlowSection />
          <FaqSection />
          <BookingSection
            booking={booking}
            hasAppliedFromCalculator={hasAppliedFromCalculator}
          />
        </main>

        <Footer />

        <FloatingWhatsAppButton />

        <SyllabusDrawer
          open={topicsDrawerOpen}
          activeLabel={drawerActiveLabel}
          activePrice={drawerActivePrice}
          isInquiry={!activePriced}
          onClose={() => setTopicsDrawerOpen(false)}
          onSelectActive={() =>
            handleApplyToBooking(
              activeOptionId,
              participants,
              selectedTrack,
              selectedTrack === 'general-class' ? selectedStudySlot : 'flexible',
            )
          }
        />
      </div>
    </MotionConfig>
  )
}

export function App() {
  return (
    <LanguageProvider>
      <HashtagLandingPage />
    </LanguageProvider>
  )
}

export default App
