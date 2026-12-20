import type { ReactNode } from 'react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

export function GlassPanel({
  children,
  className,
  radius = 20,
  blur = 8,
  preset = 'chrome',
}: {
  children: ReactNode
  className?: string
  radius?: number
  blur?: number
  preset?: 'chrome' | 'toolbar' | 'card' | 'popover' | 'sheet'
}) {
  return (
    <GlassCard preset={preset} radius={radius} blur={blur} className={cn('flex flex-col', className)}>
      {children}
    </GlassCard>
  )
}

export function GlassShortcut({ keys, className }: { keys: string; className?: string }) {
  return (
    <kbd
      className={cn(
        'inline-flex items-center rounded-[5px] border border-black/[0.08] bg-black/[0.04] px-1.5 py-[1px] font-mono text-[10px] text-[var(--o3-ink-muted)] dark:border-white/[0.12] dark:bg-white/[0.06]',
        className,
      )}
    >
      {keys}
    </kbd>
  )
}
