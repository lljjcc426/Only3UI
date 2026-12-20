import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  side?: 'left' | 'right'
  title?: string
  width?: number
  children: ReactNode
}

/**
 * GlassDrawer (Slide) — edge-sliding Liquid Glass inspector drawer for macOS workspaces.
 */
export function GlassDrawer({
  open,
  onOpenChange,
  side = 'right',
  title,
  width = 360,
  children,
}: GlassDrawerProps) {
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
    <div className="fixed inset-0 z-[95] flex" role="dialog" aria-modal="true" aria-label={title ?? '侧边面板'}>
      <div
        className={cn('absolute inset-0 bg-slate-950/22 dark:bg-black/48', !reducedTransparency && 'backdrop-blur-[3px]')}
        onClick={() => onOpenChange(false)}
      />
      <div
        className={cn(
          'relative z-10 my-3 flex h-[calc(100%-24px)]',
          side === 'right' ? 'mr-3 ml-auto' : 'mr-auto ml-3',
          !reducedMotion && (side === 'right' ? 'o3-drawer-in-right' : 'o3-drawer-in-left'),
        )}
        style={{ width, maxWidth: 'calc(100vw - 24px)' }}
      >
        <GlassCard preset="sheet" radius={24} blur={18} className="flex h-full w-full flex-col overflow-hidden">
          {title && (
            <div className="flex h-13 shrink-0 items-center justify-between border-b border-[var(--o3-hairline)] px-4">
              <span className="text-[14px] font-semibold text-[var(--o3-ink)]">{title}</span>
              <button
                type="button"
                aria-label="关闭抽屉"
                onClick={() => onOpenChange(false)}
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
              >
                <X className="size-4" />
              </button>
            </div>
          )}
          <div className="o3-scroll flex-1 overflow-y-auto p-4">{children}</div>
        </GlassCard>
      </div>
    </div>,
    document.body,
  )
}
