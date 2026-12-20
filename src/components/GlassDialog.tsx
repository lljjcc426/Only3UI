import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  width?: number | string
  className?: string
  ariaLabel?: string
}

/**
 * GlassDialog (Rise) — macOS modal sheet floating above a dimmed translucent backdrop.
 * Supports Escape dismissal and reduced-motion/transparency fallbacks.
 */
export function GlassDialog({
  open,
  onOpenChange,
  children,
  width = 680,
  className,
  ariaLabel = '对话框',
}: GlassDialogProps) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div
        className={cn(
          'absolute inset-0 bg-slate-950/28 dark:bg-black/52',
          !reducedTransparency && 'backdrop-blur-[6px]',
        )}
        onClick={() => onOpenChange(false)}
      />
      <div
        className={cn('relative z-10 w-full', !reducedMotion && 'o3-rise')}
        style={{ maxWidth: width }}
      >
        <GlassCard preset="sheet" forceMaterial radius={24} className={cn('overflow-hidden', className)}>
          {children}
        </GlassCard>
      </div>
    </div>,
    document.body,
  )
}
