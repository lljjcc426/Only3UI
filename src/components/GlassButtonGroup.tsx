import { type KeyboardEvent, type ReactNode, useRef } from 'react'
import { Only3GlassLayer, type GlassOptics } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassButtonGroupProps {
  children: ReactNode
  orientation?: 'horizontal' | 'vertical'
  optics?: GlassOptics
  className?: string
  'aria-label'?: string
}

/**
 * GlassButtonGroup (Share) — related toolbar controls sharing a single body of Liquid Glass.
 * Supports ArrowLeft/ArrowRight roving focus just like macOS native toolbars.
 */
export function GlassButtonGroup({
  children,
  orientation = 'horizontal',
  optics = ONLY3_OPTICS.toolbar,
  className,
  ...aria
}: GlassButtonGroupProps) {
  const { reducedTransparency } = useOnly3UI()
  const ref = useRef<HTMLDivElement>(null)

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const prevKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'
    const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
    if (e.key !== prevKey && e.key !== nextKey) return
    const items = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
    if (items.length < 2) return
    const idx = items.indexOf(document.activeElement as HTMLButtonElement)
    if (idx === -1) return
    e.preventDefault()
    const nextIdx = (idx + (e.key === nextKey ? 1 : -1) + items.length) % items.length
    items[nextIdx]?.focus()
  }

  return (
    <div
      ref={ref}
      role="toolbar"
      aria-orientation={orientation}
      aria-label={aria['aria-label']}
      data-glass-host=""
      onKeyDown={handleKeyDown}
      className={cn(
        'relative isolate inline-flex items-center p-[3px]',
        orientation === 'vertical' ? 'flex-col rounded-[20px]' : 'flex-row rounded-full',
        reducedTransparency
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] shadow-sm'
          : 'o3-material-surface',
        className,
      )}
    >
      {!reducedTransparency && (
        <Only3GlassLayer material="clear" blur={4} swell={false} optics={optics} svgRadius={999} />
      )}
      <div
        className={cn(
          'relative z-10 flex items-center gap-[1px]',
          orientation === 'vertical' ? 'flex-col' : 'flex-row',
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function GlassButtonGroupDivider({ orientation = 'horizontal' }: { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'shrink-0 bg-black/[0.11] dark:bg-white/[0.14]',
        orientation === 'vertical' ? 'my-1 h-px w-4' : 'mx-1 h-3.5 w-px',
      )}
    />
  )
}
