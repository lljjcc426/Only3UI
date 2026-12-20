import { useState, type ReactNode } from 'react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassTooltipProps {
  label: string
  shortcut?: string
  side?: 'top' | 'bottom'
  children: ReactNode
  className?: string
}

/**
 * GlassTooltip (Hover) — crisp macOS frosted tooltip pill with optional keyboard shortcut badge.
 */
export function GlassTooltip({
  label,
  shortcut,
  side = 'top',
  children,
  className,
}: GlassTooltipProps) {
  const { reducedMotion } = useOnly3UI()
  const [open, setOpen] = useState(false)

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={cn(
            'o3-material-surface pointer-events-none absolute left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-[var(--o3-ink)] shadow-lg',
            side === 'top' ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+8px)]',
            !reducedMotion && 'o3-rise',
          )}
        >
          <span>{label}</span>
          {shortcut && (
            <kbd className="rounded bg-black/[0.07] px-1 py-[0.5px] font-mono text-[10px] text-[var(--o3-ink-muted)] dark:bg-white/[0.14]">
              {shortcut}
            </kbd>
          )}
        </span>
      )}
    </span>
  )
}
