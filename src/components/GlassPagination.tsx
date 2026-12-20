import { ChevronLeft, ChevronRight } from 'lucide-react'
import { GlassButton } from './GlassButton'
import { cn } from '@/lib/cn'

export interface GlassPaginationProps {
  page: number
  totalPages: number
  onPageChange: (next: number) => void
  className?: string
}

/**
 * GlassPagination — Apple-native frosted pagination pill with prev/next circles
 * and crisp active page pill.
 */
export function GlassPagination({ page, totalPages, onPageChange, className }: GlassPaginationProps) {
  const buildPages = (): (number | 'ellipsis-l' | 'ellipsis-r')[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const out: (number | 'ellipsis-l' | 'ellipsis-r')[] = [1]
    if (page > 3) out.push('ellipsis-l')
    const start = Math.max(2, page - 1)
    const end = Math.min(totalPages - 1, page + 1)
    for (let i = start; i <= end; i++) out.push(i)
    if (page < totalPages - 2) out.push('ellipsis-r')
    out.push(totalPages)
    return out
  }

  return (
    <nav aria-label="分页导航" className={cn('inline-flex items-center gap-2', className)}>
      <GlassButton
        variant="clear"
        size="icon-sm"
        aria-label="上一页"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
      >
        <ChevronLeft />
      </GlassButton>

      <div className="o3-material-surface inline-flex items-center gap-0.5 rounded-full p-1">
        {buildPages().map((entry) => {
          if (typeof entry !== 'number') {
            return (
              <span key={entry} className="px-1.5 text-[11.5px] text-[var(--o3-ink-muted)]">
                …
              </span>
            )
          }
          const active = entry === page
          return (
            <button
              key={entry}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onPageChange(entry)}
              className={cn(
                'flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-full px-2 text-[12px] font-medium tabular-nums transition-all duration-150',
                active
                  ? 'bg-[#007AFF] font-semibold text-white shadow-[0_1px_4px_rgba(0,122,255,0.32)] dark:bg-[#0A84FF]'
                  : 'text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]',
              )}
            >
              {entry}
            </button>
          )
        })}
      </div>

      <GlassButton
        variant="clear"
        size="icon-sm"
        aria-label="下一页"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
      >
        <ChevronRight />
      </GlassButton>
    </nav>
  )
}
