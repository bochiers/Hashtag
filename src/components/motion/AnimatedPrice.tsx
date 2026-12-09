import { useEffect } from 'react'
import { motion, animate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

import { formatRupiah } from '@/lib/pricing'
import { cn } from '@/lib/utils'

export interface AnimatedPriceProps {
  value: number
  formatter?: (amount: number) => string
  className?: string
}

export function AnimatedPrice({
  value,
  formatter = formatRupiah,
  className,
}: AnimatedPriceProps) {
  const reduceMotion = useReducedMotion()
  const motionNumber = useMotionValue(value)
  const formatted = useTransform(motionNumber, (latest) => formatter(Math.round(latest)))

  useEffect(() => {
    if (reduceMotion) {
      motionNumber.set(value)
      return
    }

    const controls = animate(motionNumber, value, {
      duration: 0.28,
      ease: [0.23, 1, 0.32, 1],
    })

    return () => {
      controls.stop()
    }
  }, [motionNumber, reduceMotion, value])

  if (reduceMotion) {
    return <span className={cn('tabular-nums', className)}>{formatter(value)}</span>
  }

  return <motion.span className={cn('tabular-nums', className)}>{formatted}</motion.span>
}
