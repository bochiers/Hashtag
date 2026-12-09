import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

import { cn } from '@/lib/utils'

export interface ScrollProgressBarProps {
  className?: string
}

export function ScrollProgressBar({ className }: ScrollProgressBarProps) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent',
        className,
      )}
    >
      <motion.div
        style={{
          scaleX: reduceMotion ? scrollYProgress : smoothProgress,
          transformOrigin: '0% 50%',
        }}
        className="h-full w-full bg-[var(--color-accent)] will-change-transform"
      />
    </div>
  )
}
