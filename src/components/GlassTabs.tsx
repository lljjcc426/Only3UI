import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassLens } from '@/core/glass-lens'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassTabItem<T extends string> {
  value: T
  label: ReactNode
  icon?: ReactNode
  badge?: ReactNode
}

export interface GlassTabsProps<T extends string> {
  items: readonly GlassTabItem<T>[]
  value: T
  onValueChange: (val: T) => void
  variant?: 'pill' | 'underline'
  orientation?: 'horizontal' | 'vertical'
  'aria-label': string
  className?: string
}

/**
 * GlassTabs (Travel) — flexible navigation tabs supporting both refractive pill lens
 * and macOS-clean sliding underline modes, horizontal or vertical.
 */
export function GlassTabs<T extends string>({
  items,
  value,
  onValueChange,
  variant = 'pill',
  orientation = 'horizontal',
  className,
  ...aria
}: GlassTabsProps<T>) {
  const { engine, reducedTransparency, reducedMotion } = useOnly3UI()
  const vertical = orientation === 'vertical'
  const listRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<{ x: number; y: number; w: number; h: number } | null>(null)

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLButtonElement>(`[data-tab-value="${value}"]`)
    if (!el || !listRef.current) return
    setIndicator({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight })
  }, [value, items.length, variant, orientation])

  if (variant === 'underline') {
    return (
      <div
        ref={listRef}
        role="tablist"
        aria-orientation={orientation}
        aria-label={aria['aria-label']}
        className={cn(
          'relative inline-flex gap-1 border-b border-[var(--o3-hairline)]',
          vertical && 'flex-col border-r border-b-0',
          className,
        )}
      >
        {indicator && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute rounded-full bg-[var(--o3-accent)]',
              !reducedMotion && 'transition-[transform,width,height] duration-300 [transition-timing-function:cubic-bezier(0.22,1.22,0.36,1)]',
            )}
            style={
              vertical
                ? { right: -1, width: 2.5, height: indicator.h - 8, transform: `translateY(${indicator.y + 4}px)` }
                : { bottom: -1, height: 2.5, width: indicator.w - 16, transform: `translateX(${indicator.x + 8}px)` }
            }
          />
        )}
        {items.map((item) => {
          const active = item.value === value
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              data-tab-value={item.value}
              aria-selected={active}
              onClick={() => onValueChange(item.value)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-[13px] whitespace-nowrap outline-none',
                'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]',
                active ? 'font-semibold text-[var(--o3-accent)]' : 'font-medium text-[var(--o3-ink-muted)] hover:text-[var(--o3-ink)]',
              )}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation={orientation}
      aria-label={aria['aria-label']}
      data-glass-host={!reducedTransparency ? '' : undefined}
      className={cn(
        'relative isolate inline-flex gap-1 p-1',
        vertical ? 'flex-col rounded-[20px]' : 'flex-row rounded-full',
        reducedTransparency
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-rail)]'
          : 'o3-material-surface bg-black/[0.05] dark:bg-white/[0.07]',
        className,
      )}
    >
      {!reducedTransparency && (
        <Only3GlassLayer material="clear" blur={3} swell={false} optics={ONLY3_OPTICS.toolbar} svgRadius={vertical ? 20 : 999} />
      )}
      {engine === 'webgl' && !reducedTransparency && <GlassLens value={value} orientation={orientation} />}
      {items.map((item) => {
        const active = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            data-tab-value={item.value}
            aria-selected={active}
            data-state={active ? 'active' : 'inactive'}
            onClick={() => onValueChange(item.value)}
            className={cn(
              'relative z-20 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] whitespace-nowrap outline-none',
              'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]',
              active ? 'font-semibold text-[var(--o3-accent)]' : 'font-medium text-[var(--o3-ink-muted)] hover:text-[var(--o3-ink)]',
            )}
          >
            {active && (
              <span
                aria-hidden="true"
                data-glass-highlight=""
                className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/60 bg-white/95 shadow-[0_1.5px_5px_rgba(15,23,42,0.1)] dark:border-white/20 dark:bg-white/18 [[data-glass-moving]_&]:opacity-0"
              />
            )}
            {item.icon}
            <span>{item.label}</span>
            {item.badge}
          </button>
        )
      })}
    </div>
  )
}
