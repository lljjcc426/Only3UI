import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { GlassLens } from '@/core/glass-lens'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSegmentOption<T extends string> {
  value: T
  label?: ReactNode
  icon?: ReactNode
  title?: string
  'aria-label'?: string
}

export interface GlassSegmentsProps<T extends string> {
  options: readonly GlassSegmentOption<T>[]
  value: T
  onValueChange: (value: T) => void
  'aria-label': string
  size?: 'xs' | 'sm' | 'md'
  itemWidth?: number
  className?: string
}

const HEIGHT_CLASS = {
  xs: 'h-[26px] text-[11.5px]',
  sm: 'h-7 text-[12.5px]',
  md: 'h-8 text-[13px]',
}

/**
 * GlassSegments (Travel) — macOS-native segmented control matching AI4Paper's GlassSegments
 * interaction: the track stays fixed, dragging scrubs the refractive glass lens smoothly
 * across options, and selection commits only on pointer release.
 */
export function GlassSegments<T extends string>({
  options,
  value,
  onValueChange,
  size = 'sm',
  itemWidth,
  className,
  ...aria
}: GlassSegmentsProps<T>) {
  const { engine, reducedTransparency, reducedMotion } = useOnly3UI()
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragPos, setDragPos] = useState<number | null>(null)
  const isDraggingRef = useRef(false)
  const pointerDownXRef = useRef<number | null>(null)

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value))
  const displayIndex = dragPos !== null ? Math.round(dragPos) : selectedIndex
  const count = options.length
  const useWebGL = engine === 'webgl' && !reducedTransparency

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const next = (selectedIndex + (e.key === 'ArrowRight' ? 1 : -1) + count) % count
    onValueChange(options[next].value)
  }

  const pointerToIndex = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return selectedIndex
    const rel = (clientX - rect.left - 3) / (rect.width - 6)
    return Math.max(0, Math.min(count - 1, rel * count - 0.5))
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownXRef.current = e.clientX
    isDraggingRef.current = false
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerDownXRef.current === null || (e.buttons & 1) === 0) return
    if (!isDraggingRef.current && Math.abs(e.clientX - pointerDownXRef.current) > 5) {
      isDraggingRef.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (isDraggingRef.current) {
      setDragPos(pointerToIndex(e.clientX))
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      const targetIdx = Math.max(0, Math.min(count - 1, Math.round(pointerToIndex(e.clientX))))
      if (targetIdx !== selectedIndex) onValueChange(options[targetIdx].value)
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    pointerDownXRef.current = null
    isDraggingRef.current = false
    setDragPos(null)
  }

  return (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={aria['aria-label']}
      tabIndex={0}
      data-glass-host=""
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerDownXRef.current = null
        isDraggingRef.current = false
        setDragPos(null)
      }}
      className={cn(
        'relative isolate inline-flex shrink-0 items-center rounded-full p-[3px] select-none outline-none',
        'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]',
        reducedTransparency
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-rail)]'
          : 'bg-black/[0.06] dark:bg-white/[0.08] o3-material-surface',
        className,
      )}
    >
      {!reducedTransparency && (
        <Only3GlassLayer material="clear" blur={3} swell={false} optics={ONLY3_OPTICS.toolbar} svgRadius={999} />
      )}
      {useWebGL && dragPos === null && (
        <GlassLens value={value} orientation="horizontal" />
      )}
      {itemWidth && (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-[3px] left-[3px] z-10 rounded-full',
            'bg-gradient-to-b from-white to-white/85 dark:from-white/24 dark:to-white/12',
            'border border-white/55 dark:border-white/22',
            'shadow-[0_1.5px_5px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]',
            !reducedMotion && dragPos === null && 'transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1.25,0.36,1)]',
          )}
          style={{
            width: itemWidth,
            height: 'calc(100% - 6px)',
            transform: `translateX(${(dragPos ?? selectedIndex) * itemWidth}px) scale(${dragPos !== null && !reducedMotion ? '1.08, 1.05' : '1, 1'})`,
          }}
        />
      )}
      {options.map((opt, idx) => {
        const active = idx === displayIndex
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={opt.value === value}
            aria-label={opt['aria-label'] ?? (typeof opt.label === 'string' ? opt.label : opt.value)}
            title={opt.title ?? (typeof opt.label === 'string' ? opt.label : undefined)}
            data-state={opt.value === value ? 'active' : 'inactive'}
            onClick={() => {
              if (!isDraggingRef.current && opt.value !== value) onValueChange(opt.value)
            }}
            style={itemWidth ? { width: itemWidth } : undefined}
            className={cn(
              'relative z-20 inline-flex cursor-pointer items-center justify-center gap-1 rounded-full font-medium whitespace-nowrap outline-none',
              itemWidth ? 'px-0' : 'px-3',
              HEIGHT_CLASS[size],
              active
                ? 'text-[var(--o3-accent)] font-semibold'
                : 'text-[var(--o3-ink-muted)] hover:text-[var(--o3-ink)]',
              !reducedMotion && 'transition-colors duration-150',
            )}
          >
            {!itemWidth && opt.value === value && (
              <span
                aria-hidden="true"
                data-glass-highlight=""
                className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/55 bg-gradient-to-b from-white to-white/86 shadow-[0_1.5px_4px_rgba(15,23,42,0.11)] dark:border-white/22 dark:from-white/24 dark:to-white/12 [[data-glass-moving]_&]:opacity-0"
              />
            )}
            {opt.icon}
            {opt.label}
            {idx > 0 && idx !== displayIndex && idx - 1 !== displayIndex && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 h-3 w-px bg-black/[0.11] dark:bg-white/[0.13]"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
