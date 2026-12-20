import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type GlassBadgeTone = 'neutral' | 'accent' | 'indigo' | 'teal' | 'amber' | 'danger' | 'success'

const TONE_CLASS: Record<GlassBadgeTone, string> = {
  neutral: 'bg-black/[0.055] text-[var(--o3-ink-muted)] border-black/[0.06] dark:bg-white/[0.08] dark:border-white/[0.09]',
  accent: 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)] border-[var(--o3-accent-border)]',
  indigo: 'bg-indigo-500/12 text-indigo-600 border-indigo-500/20 dark:text-indigo-300',
  teal: 'bg-teal-500/12 text-teal-700 border-teal-500/20 dark:text-teal-300',
  amber: 'bg-amber-500/14 text-amber-700 border-amber-500/25 dark:text-amber-300',
  danger: 'bg-red-500/12 text-red-700 border-red-500/20 dark:text-red-300',
  success: 'bg-emerald-500/12 text-emerald-700 border-emerald-500/22 dark:text-emerald-300',
}

export interface GlassBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: GlassBadgeTone
  icon?: ReactNode
  dot?: boolean
}

/**
 * GlassBadge (Flow) — compact macOS pill indicator for paper tags, model states, and excerpts.
 */
export function GlassBadge({
  tone = 'neutral',
  icon,
  dot,
  className,
  children,
  ...rest
}: GlassBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-[2px] text-[11px] leading-[1.35] font-medium whitespace-nowrap backdrop-blur-sm',
        TONE_CLASS[tone],
        className,
      )}
      {...rest}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {icon && <span className="flex items-center [&_svg]:size-3">{icon}</span>}
      {children}
    </span>
  )
}
