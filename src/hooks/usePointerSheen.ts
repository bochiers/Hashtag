import { type PointerEvent as ReactPointerEvent, useCallback } from 'react'

import { useFinePointer } from '@/hooks/useFinePointer'

interface NetworkInformationLike {
  saveData?: boolean
}

function readSaveData(): boolean {
  if (typeof navigator === 'undefined') return false
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection
  return connection?.saveData === true
}

/**
 * Handler untuk utility `.pointer-sheen` (src/index.css): menulis `--spot-x` / `--spot-y`
 * langsung pada elemen target (bukan :root) tanpa React state. Nonaktif pada touch,
 * reduced-motion, dan `saveData`.
 */
export function usePointerSheen() {
  const enabled = useFinePointer() && !readSaveData()

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!enabled) return
      const el = event.currentTarget
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
      el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    },
    [enabled],
  )

  return { enabled, onPointerMove: enabled ? onPointerMove : undefined }
}
