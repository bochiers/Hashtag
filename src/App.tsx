import { useCallback, useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'

import { ScrollProgressBar } from '@/components/motion'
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
import { getOfficialPackages, getOtherPrograms } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { useBookingForm } from '@/hooks/useBookingForm'
import { calculatePackageBreakdown, isOfficialPackageId } from '@/lib/pricing'
import type {
  OtherProgramId,
  PackageId,
  ProgramOptionId,
  ProgramTrack,
} from '@/types/course'

function HashtagLandingPage() {
  const { lang } = useLanguage()
  const officialPackages = useMemo(() => getOfficialPackages(lang), [lang])
  const otherPrograms = useMemo(() => getOtherPrograms(lang), [lang])
  const { navbar } = getSiteContent(lang)

  const [selectedTrack, setSelectedTrack] = useState<ProgramTrack>('monthly')
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>('monthly-1m')
  const [selectedOtherId, setSelectedOtherId] = useState<OtherProgramId>('speaking-for-job')
  const [participants, setParticipants] = useState<number>(1)
  const [materialsDrawerOpen, setMaterialsDrawerOpen] = useState(false)
  const [hasAppliedFromCalculator, setHasAppliedFromCalculator] = useState(false)

  const resolveProgramSummary = useCallback(
    (programId: ProgramOptionId, count: number) => {
      if (isOfficialPackageId(programId)) {
        const pkg = officialPackages.find((item) => item.id === programId)
        if (!pkg) return null
        const breakdown = calculatePackageBreakdown(pkg.id, count)
        return {
          programName: `${pkg.name} (${pkg.includedItems.join(', ')})`,
          quotedTotal: breakdown.totalPrice,
        }
      }

      const other = otherPrograms.find((item) => item.id === programId)
      if (!other) return null
      return {
        programName: other.name,
        quotedTotal: null,
      }
    },
    [officialPackages, otherPrograms],
  )

  const booking = useBookingForm({
    lang,
    initialProgramId: 'monthly-1m',
    initialParticipants: 1,
    resolveProgramSummary,
  })

  const handleSelectTrack = useCallback(
    (track: ProgramTrack) => {
      setSelectedTrack(track)
      if (track === 'holiday' && !selectedPackageId.startsWith('holiday-')) {
        setSelectedPackageId('holiday-2w')
      } else if (track === 'monthly' && !selectedPackageId.startsWith('monthly-')) {
        setSelectedPackageId('monthly-1m')
      }
    },
    [selectedPackageId],
  )

  const handleApplyToBooking = useCallback(
    (programId: ProgramOptionId, count: number, track: ProgramTrack) => {
      booking.applyProgramSelection({
        programId,
        participants: count,
        intent: track === 'other' ? 'other-program' : 'holiday-monthly',
      })
      setHasAppliedFromCalculator(true)

      const bookingEl = document.getElementById('daftar')
      bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [booking],
  )

  const activePackage =
    officialPackages.find((pkg) => pkg.id === selectedPackageId) ?? officialPackages[0]
  const activeOther =
    otherPrograms.find((item) => item.id === selectedOtherId) ?? otherPrograms[0]

  const drawerActiveLabel =
    selectedTrack === 'other' ? activeOther.name : activePackage.name
  const drawerActivePrice =
    selectedTrack === 'other' ? null : activePackage.officialPrice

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
            selectedPackageId={selectedPackageId}
            selectedOtherId={selectedOtherId}
            participants={participants}
            onSelectTrack={handleSelectTrack}
            onSelectPackageId={setSelectedPackageId}
            onSelectOtherId={setSelectedOtherId}
            onChangeParticipants={setParticipants}
            onOpenMaterialsDrawer={() => setMaterialsDrawerOpen(true)}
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

        <SyllabusDrawer
          open={materialsDrawerOpen}
          activeLabel={drawerActiveLabel}
          activePrice={drawerActivePrice}
          isOtherProgram={selectedTrack === 'other'}
          onClose={() => setMaterialsDrawerOpen(false)}
          onSelectActive={() =>
            handleApplyToBooking(
              selectedTrack === 'other' ? activeOther.id : activePackage.id,
              participants,
              selectedTrack,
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
