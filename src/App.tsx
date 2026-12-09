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
import { getCourses, getScheduleSlots } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { useBookingForm } from '@/hooks/useBookingForm'
import { calculatePrice, clampPricingParams } from '@/lib/pricing'
import type { Course, CourseId, PricingParams } from '@/types/course'

function HashtagLandingPage() {
  const { lang } = useLanguage()
  const courses = useMemo(() => getCourses(lang), [lang])
  const scheduleSlots = useMemo(() => getScheduleSlots(lang), [lang])
  const { navbar } = getSiteContent(lang)

  const initialCourse = courses[1] ?? courses[0]

  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>(initialCourse.id)
  const [pricingParams, setPricingParams] = useState<PricingParams>(initialCourse.defaultParams)
  const [syllabusCourseId, setSyllabusCourseId] = useState<CourseId | null>(null)
  const [hasAppliedFromCalculator, setHasAppliedFromCalculator] = useState(false)

  const syllabusCourse = useMemo(
    () => (syllabusCourseId ? courses.find((c) => c.id === syllabusCourseId) ?? null : null),
    [courses, syllabusCourseId],
  )

  const resolveCourseSummary = useCallback(
    (courseId: CourseId, pricing: PricingParams, scheduleSlotId: string) => {
      const course = courses.find((item) => item.id === courseId)
      if (!course) return null
      const breakdown = calculatePrice(course.basePricePerSession, pricing)
      const matchedSlot = scheduleSlots.find((slot) => slot.id === scheduleSlotId)
      return {
        courseName: course.name,
        quotedTotal: breakdown.total,
        scheduleSlotLabel: matchedSlot?.label,
      }
    },
    [courses, scheduleSlots],
  )

  const booking = useBookingForm({
    lang,
    initialCourseId: initialCourse.id,
    initialPricing: initialCourse.defaultParams,
    resolveCourseSummary,
  })

  const handleSelectCourseId = useCallback(
    (nextCourseId: CourseId) => {
      const nextCourse = courses.find((course) => course.id === nextCourseId) ?? courses[0]
      setSelectedCourseId(nextCourse.id)
      setPricingParams((prev) =>
        clampPricingParams(prev, {
          allowedFormats: nextCourse.allowedFormats,
          allowedDurations: nextCourse.allowedDurations,
          allowedSessionsPerWeek: nextCourse.allowedSessionsPerWeek,
        }),
      )
    },
    [courses],
  )

  const handleChangeParams = useCallback(
    (next: PricingParams) => {
      const activeCourse = courses.find((course) => course.id === selectedCourseId) ?? courses[0]
      setPricingParams(
        clampPricingParams(next, {
          allowedFormats: activeCourse.allowedFormats,
          allowedDurations: activeCourse.allowedDurations,
          allowedSessionsPerWeek: activeCourse.allowedSessionsPerWeek,
        }),
      )
    },
    [courses, selectedCourseId],
  )

  const handleApplyToBooking = useCallback(
    (course: Course, params: PricingParams) => {
      booking.applyCourseSelection({
        courseId: course.id,
        classFormat: params.classFormat,
        durationMonths: params.durationMonths,
        sessionsPerWeek: params.sessionsPerWeek,
      })
      setHasAppliedFromCalculator(true)

      const bookingEl = document.getElementById('daftar')
      bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [booking],
  )

  const handleSelectFromDrawer = useCallback(
    (course: Course) => {
      setSelectedCourseId(course.id)
      const clamped = clampPricingParams(pricingParams, {
        allowedFormats: course.allowedFormats,
        allowedDurations: course.allowedDurations,
        allowedSessionsPerWeek: course.allowedSessionsPerWeek,
      })
      setPricingParams(clamped)
      booking.applyCourseSelection({
        courseId: course.id,
        classFormat: clamped.classFormat,
        durationMonths: clamped.durationMonths,
        sessionsPerWeek: clamped.sessionsPerWeek,
      })
      setHasAppliedFromCalculator(true)
    },
    [booking, pricingParams],
  )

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
            selectedCourseId={selectedCourseId}
            pricingParams={pricingParams}
            onSelectCourseId={handleSelectCourseId}
            onChangeParams={handleChangeParams}
            onOpenSyllabus={(course) => setSyllabusCourseId(course.id)}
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
          course={syllabusCourse}
          open={Boolean(syllabusCourse)}
          onClose={() => setSyllabusCourseId(null)}
          onSelectCourse={handleSelectFromDrawer}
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
