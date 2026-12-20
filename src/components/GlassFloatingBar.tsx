import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

/**
 * GlassFloatingBar (Contextual) — iPadOS / macOS floating batch-action pill
 * that springs into place when items are selected.
 */
export function GlassFloatingBar({
  count,
  onClear,
  actions,
  className,
}: {
  count: number
  onClear?: () => void
  actions: ReactNode
  className?: string
}) {
  if (count <= 0) return null
  return (
    <GlassCard
      preset="popover"
      forceMaterial
      radius={999}
      className={cn('o3-rise inline-flex items-center', className)}
      contentClassName="flex items-center gap-2 px-3 py-1.5"
    >
      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--o3-accent)] px-1.5 font-mono text-[11.5px] font-semibold text-white tabular-nums">
        {count}
      </span>
      <span className="text-[12.5px] font-medium text-[var(--o3-ink)] whitespace-nowrap">项已选</span>
      <span className="mx-1 h-4 w-px bg-[var(--o3-hairline)]" aria-hidden="true" />
      <div className="flex items-center gap-1">{actions}</div>
      {onClear && (
        <button
          type="button"
          aria-label="清空选择"
          onClick={onClear}
          className="ml-1 inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.12]"
        >
          <X className="size-3.5" />
        </button>
      )}
    </GlassCard>
  )
}
