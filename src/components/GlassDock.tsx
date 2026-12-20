import { useRef, useState, type ReactNode } from 'react'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassDockItem {
  id: string
  label: string
  icon: ReactNode
  active?: boolean
  badge?: number
  onClick: () => void
}

/**
 * GlassDock (Float) — macOS-native magnifying floating glass dock.
 * Moving the pointer across items smoothly elevates and scales neighboring icons on spring physics.
 */
export function GlassDock({ items, className }: { items: GlassDockItem[]; className?: string }) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const dockRef = useRef<HTMLDivElement>(null)

  const scaleFor = (idx: number) => {
    if (reducedMotion || hoverIdx === null) return 1
    const dist = Math.abs(idx - hoverIdx)
    if (dist === 0) return 1.38
    if (dist === 1) return 1.18
    if (dist === 2) return 1.06
    return 1
  }

  return (
    <div
      ref={dockRef}
      onMouseLeave={() => setHoverIdx(null)}
      data-glass-host={!reducedTransparency ? '' : undefined}
      className={cn(
        'relative isolate inline-flex items-end gap-1.5 rounded-[22px] px-2.5 py-2',
        reducedTransparency
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] shadow-md'
          : 'o3-material-surface bg-white/62 dark:bg-white/[0.08]',
        className,
      )}
    >
      {!reducedTransparency && (
        <Only3GlassLayer material="clear" blur={8} swell={false} optics={ONLY3_OPTICS.toolbar} svgRadius={22} />
      )}
      {items.map((item, idx) => {
        const s = scaleFor(idx)
        return (
          <div key={item.id} className="relative z-10 flex flex-col items-center">
            {hoverIdx === idx && (
              <span className="o3-rise o3-material-surface pointer-events-none absolute -top-9 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-[var(--o3-ink)]">
                {item.label}
              </span>
            )}
            <button
              type="button"
              aria-label={item.label}
              onMouseEnter={() => setHoverIdx(idx)}
              onClick={item.onClick}
              style={{
                transform: `translateY(${(1 - s) * 14}px) scale(${s})`,
                transformOrigin: 'bottom center',
              }}
              className={cn(
                'relative flex size-10 cursor-pointer items-center justify-center rounded-[13px] border border-white/55 bg-gradient-to-b from-white/95 to-slate-100/80 text-[var(--o3-ink)] shadow-[0_4px_12px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] outline-none dark:border-white/20 dark:from-white/18 dark:to-white/8 [&_svg]:size-5',
                'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]',
                !reducedMotion && 'transition-transform duration-200 [transition-timing-function:cubic-bezier(0.22,1.25,0.36,1)]',
                item.active && 'text-[var(--o3-accent)] ring-1 ring-[var(--o3-accent)]/40',
              )}
            >
              {item.icon}
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9.5px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </button>
            <span
              className={cn(
                'mt-1 size-1 rounded-full transition-opacity',
                item.active ? 'bg-[var(--o3-accent)] opacity-100' : 'opacity-0',
              )}
            />
          </div>
        )
      })}
    </div>
  )
}
