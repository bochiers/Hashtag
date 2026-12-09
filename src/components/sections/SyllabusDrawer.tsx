import { Check } from '@phosphor-icons/react'

import { Badge, Button, Dialog } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getSiteContent } from '@/data/siteContent'
import { formatRupiah } from '@/lib/pricing'
import type { Course } from '@/types/course'

export interface SyllabusDrawerProps {
  course: Course | null
  open: boolean
  onClose: () => void
  onSelectCourse: (course: Course) => void
}

export function SyllabusDrawer({
  course,
  open,
  onClose,
  onSelectCourse,
}: SyllabusDrawerProps) {
  const { lang } = useLanguage()
  const { syllabusDrawer } = getSiteContent(lang)

  if (!course) {
    return null
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      variant="drawer"
      closeLabel={syllabusDrawer.closePanelAriaLabel}
      title={`${syllabusDrawer.titlePrefix}${course.name}${syllabusDrawer.titleSuffix}`}
      description={`${course.levelLabel} · ${course.sessionDurationMinutes} ${syllabusDrawer.minutesPerSessionText}`}
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-[var(--color-muted)]">{syllabusDrawer.baseRateLabel}</p>
            <p className="font-mono text-base font-medium tabular-nums text-[var(--color-ink)]">
              {formatRupiah(course.basePricePerSession)} / {syllabusDrawer.sessionUnit}
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            className="whitespace-nowrap"
            onClick={() => {
              onSelectCourse(course)
              onClose()
            }}
          >
            {syllabusDrawer.selectCta}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {course.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {course.skills.map((skill) => (
              <Badge key={skill} variant="neutral">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-accent)]/15 bg-[var(--color-accent-soft)]/70 p-4 space-y-1.5">
          <p className="text-xs font-semibold text-[var(--color-accent)]">
            {syllabusDrawer.outcomeTitle}
          </p>
          {course.outcomes.map((outcome) => (
            <p key={outcome} className="text-sm leading-relaxed text-[var(--color-ink)]">
              {outcome}
            </p>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[var(--color-ink)]">
            {syllabusDrawer.moduleListTitle}
          </h3>
          <ol className="space-y-3">
            {course.syllabus.map((mod, idx) => (
              <li
                key={mod.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs font-mono font-medium text-[var(--color-accent-ink)]">
                      {idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-[var(--color-ink)]">
                      {mod.title}
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-[var(--color-muted)] whitespace-nowrap">
                    {mod.sessions} {syllabusDrawer.moduleSessionUnit}
                  </span>
                </div>

                <ul className="space-y-1.5 pl-8">
                  {mod.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-muted)]"
                    >
                      <Check
                        size={14}
                        weight="bold"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="pl-8 text-xs leading-relaxed text-[var(--color-ink)]">
                  {syllabusDrawer.moduleOutcomePrefix} {mod.outcome}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Dialog>
  )
}
