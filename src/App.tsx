import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'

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
import { COURSES } from '@/data/courses'
import { useBookingForm } from '@/hooks/useBookingForm'
import { calculatePrice, clampPricingParams } from '@/lib/pricing'
import type { Course, CourseId, PricingParams } from '@/types/course'

const DEFAULT_COURSE = COURSES[0]

export function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>(DEFAULT_COURSE.id)
  const [pricingParams, setPricingParams] = useState<PricingParams>(DEFAULT_COURSE.defaultParams)
  const [syllabusCourse, setSyllabusCourse] = useState<Course | null>(null)
  const [hasAppliedFromCalculator, setHasAppliedFromCalculator] = useState(false)

  const resolveCourseSummary = useCallback((courseId: CourseId, pricing: PricingParams) => {
    const course = COURSES.find((item) => item.id === courseId)
    if (!course) return null
    const breakdown = calculatePrice(course.basePricePerSession, pricing)
    return {
      courseName: course.name,
      quotedTotal: breakdown.total,
    }
  }, [])

  const booking = useBookingForm({
    initialCourseId: DEFAULT_COURSE.id,
    initialPricing: DEFAULT_COURSE.defaultParams,
    resolveCourseSummary,
  })

  const handleSelectCourseId = useCallback((nextId: CourseId) => {
    const nextCourse = COURSES.find((item) => item.id === nextId)
    if (!nextCourse) return

    setSelectedCourseId(nextId)
    setPricingParams((prev) =>
      clampPricingParams(prev, {
        allowedFormats: nextCourse.allowedFormats,
        allowedDurations: nextCourse.allowedDurations,
        allowedSessionsPerWeek: nextCourse.allowedSessionsPerWeek,
      }),
    )
  }, [])

  const handleApplyToBooking = useCallback(
    (course: Course, params: PricingParams) => {
      const safeParams = clampPricingParams(params, {
        allowedFormats: course.allowedFormats,
        allowedDurations: course.allowedDurations,
        allowedSessionsPerWeek: course.allowedSessionsPerWeek,
      })

      setSelectedCourseId(course.id)
      setPricingParams(safeParams)
      setHasAppliedFromCalculator(true)

      booking.applyCourseSelection({
        courseId: course.id,
        classFormat: safeParams.classFormat,
        durationMonths: safeParams.durationMonths,
        sessionsPerWeek: safeParams.sessionsPerWeek,
      })

      const target = document.getElementById('daftar')
      if (target) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
      }
    },
    [booking],
  )

  const handleSelectFromDrawer = useCallback(
    (course: Course) => {
      const nextParams = clampPricingParams(
        course.id === selectedCourseId ? pricingParams : course.defaultParams,
        {
          allowedFormats: course.allowedFormats,
          allowedDurations: course.allowedDurations,
          allowedSessionsPerWeek: course.allowedSessionsPerWeek,
        },
      )
      handleApplyToBooking(course, nextParams)
    },
    [handleApplyToBooking, pricingParams, selectedCourseId],
  )

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-[100dvh] flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-accent-ink)]"
        >
          Langsung ke konten utama
        </a>

        <Navbar />

        <main id="konten-utama" className="flex-1">
          <HeroSection />
          <OfflineMethodSection />
          <PricingWorkbenchSection
            selectedCourseId={selectedCourseId}
            pricingParams={pricingParams}
            onSelectCourseId={handleSelectCourseId}
            onChangeParams={setPricingParams}
            onOpenSyllabus={setSyllabusCourse}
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
          onClose={() => setSyllabusCourse(null)}
          onSelectCourse={handleSelectFromDrawer}
        />
        </div>
      </MotionConfig>
    </LanguageProvider>
  )
}

export default App
