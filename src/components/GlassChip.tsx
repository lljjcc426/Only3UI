import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassChipProps {
  children: ReactNode
  icon?: ReactNode
  tone?: 'neutral' | 'accent' | 'indigo' | 'teal'
  onRemove?: () => void
  onClick?: () => void
  className?: string
}

const CHIP_TONES = {
  neutral: 'border-black/[0.09] bg-white/75 text-[var(--o3-ink)] dark:border-white/[0.14] dark:bg-white/[0.08]',
  accent: 'border-[var(--o3-accent-border)] bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]',
  indigo: 'border-indigo-500/25 bg-indigo-500/12 text-indigo-700 dark:text-indigo-300',
  teal: 'border-teal-500/25 bg-teal-500/12 text-teal-700 dark:text-teal-300',
}

/**
 * GlassChip (Tag) — interactive pill for citations, @session references, and attached papers.
 */
export function GlassChip({ children, icon, tone = 'neutral', onRemove, onClick, className }: GlassChipProps) {
  const { reducedMotion } = useOnly3UI()
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium backdrop-blur-md',
        !reducedMotion && 'transition-[transform,background-color] duration-150',
        onClick && 'cursor-pointer hover:brightness-95 active:scale-[0.97]',
        onRemove && 'pr-1',
        CHIP_TONES[tone],
        className,
      )}
      onClick={onClick}
    >
      {icon && <span className="flex shrink-0 items-center [&_svg]:size-3.5">{icon}</span>}
      <span className="max-w-[180px] truncate">{children}</span>
      {onRemove && (
        <button
          type="button"
          aria-label="移除标签"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className="inline-flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/15"
        >
          <X className="size-3" />
        </button>
      )}
    </span>
  )
}

export function GlassAvatar({
  initials,
  status = 'online',
  size = 36,
  className,
}: {
  initials: string
  status?: 'online' | 'busy' | 'offline' | 'none'
  size?: number
  className?: string
}) {
  const dotColor =
    status === 'online' ? 'bg-emerald-500' : status === 'busy' ? 'bg-amber-500' : 'bg-slate-400'
  return (
    <div
      className={cn(
        'o3-material-surface relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/25 font-semibold text-[var(--o3-ink)]',
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
      {status !== 'none' && (
        <span
          className={cn(
            'absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-[var(--o3-paper)]',
            dotColor,
          )}
        />
      )}
    </div>
  )
}
