import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassPopoverProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger: ReactNode
  children: ReactNode
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'bottom'
  width?: number | string
  className?: string
  contentClassName?: string
}

/**
 * GlassPopover (Unfold) — anchored floating Liquid Glass surface with Escape & click-outside dismissal.
 */
export function GlassPopover({
  open,
  onOpenChange,
  trigger,
  children,
  align = 'end',
  side = 'bottom',
  width = 280,
  className,
  contentClassName,
}: GlassPopoverProps) {
  const { reducedMotion } = useOnly3UI()
  const rootRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(open)

  useEffect(() => {
    if (open) setMounted(true)
    else setMounted(false)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        onOpenChange(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  const alignClass =
    align === 'start' ? 'left-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0'
  const sideClass = side === 'top' ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+8px)]'

  return (
    <div ref={rootRef} className={cn('relative inline-flex', className)}>
      {trigger}
      {mounted && (
        <div
          className={cn(
            'absolute z-50',
            sideClass,
            alignClass,
            !reducedMotion && 'o3-rise',
          )}
          style={{ width }}
        >
          <GlassCard preset="popover" radius={18} blur={10} className={cn('p-3.5', contentClassName)}>
            {children}
          </GlassCard>
        </div>
      )}
    </div>
  )
}
