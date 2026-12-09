import { useEffect, useState } from 'react'
import { type MotionValue, motionValue, useReducedMotion } from 'motion/react'

export interface PointerMotionState {
  /** Posisi kursor ternormalisasi dari pusat viewport (-1..1). */
  x: MotionValue<number>
  y: MotionValue<number>
  /** True hanya pada perangkat hover:hover + pointer:fine dan reduced-motion nonaktif. */
  enabled: boolean
}

const sharedX = motionValue(0)
const sharedY = motionValue(0)

let subscriberCount = 0
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let rafId: number | null = null
let lastTime = 0
let isListening = false

function clampUnit(value: number): number {
  return Math.max(-1, Math.min(1, value))
}

function stopLoop() {
  if (rafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
  lastTime = 0
}

function tick(now: number) {
  if (lastTime === 0) {
    lastTime = now
  }
  const dt = Math.min(0.05, (now - lastTime) / 1000)
  lastTime = now

  const alpha = 1 - Math.exp(-10 * dt)
  currentX += (targetX - currentX) * alpha
  currentY += (targetY - currentY) * alpha

  if (Math.abs(targetX - currentX) < 0.0008 && Math.abs(targetY - currentY) < 0.0008) {
    currentX = targetX
    currentY = targetY
    sharedX.set(currentX)
    sharedY.set(currentY)
    stopLoop()
    return
  }

  sharedX.set(currentX)
  sharedY.set(currentY)
  rafId = window.requestAnimationFrame(tick)
}

function kickLoop() {
  if (rafId === null && typeof window !== 'undefined') {
    lastTime = 0
    rafId = window.requestAnimationFrame(tick)
  }
}

function handlePointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
    return
  }
  const width = window.innerWidth || 1
  const height = window.innerHeight || 1
  targetX = clampUnit(((event.clientX / width) - 0.5) * 2)
  targetY = clampUnit(((event.clientY / height) - 0.5) * 2)
  kickLoop()
}

function handlePointerLeave() {
  targetX = 0
  targetY = 0
  kickLoop()
}

function attachSharedListeners() {
  if (isListening || typeof window === 'undefined') {
    return
  }
  isListening = true
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('blur', handlePointerLeave)
  document.documentElement.addEventListener('mouseleave', handlePointerLeave)
}

function detachSharedListeners() {
  if (!isListening || typeof window === 'undefined') {
    return
  }
  isListening = false
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('blur', handlePointerLeave)
  document.documentElement.removeEventListener('mouseleave', handlePointerLeave)
  stopLoop()
  targetX = 0
  targetY = 0
  currentX = 0
  currentY = 0
  sharedX.set(0)
  sharedY.set(0)
}

function readFinePointerCapability(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function usePointerMotion(): PointerMotionState {
  const reduceMotion = useReducedMotion()
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(readFinePointerCapability)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const syncPointer = () => setHasFinePointer(mediaQuery.matches)
    syncPointer()
    mediaQuery.addEventListener('change', syncPointer)
    return () => {
      mediaQuery.removeEventListener('change', syncPointer)
    }
  }, [])

  const enabled = hasFinePointer && !reduceMotion

  useEffect(() => {
    if (!enabled) {
      return
    }
    subscriberCount += 1
    attachSharedListeners()

    return () => {
      subscriberCount = Math.max(0, subscriberCount - 1)
      if (subscriberCount === 0) {
        detachSharedListeners()
      }
    }
  }, [enabled])

  return {
    x: sharedX,
    y: sharedY,
    enabled,
  }
}
