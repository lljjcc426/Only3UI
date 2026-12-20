import { useRef, useState, type ReactNode } from 'react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSplitPaneProps {
  left: ReactNode
  right: ReactNode
  defaultRatio?: number
  minRatio?: number
  maxRatio?: number
  className?: string
}

/**
 * GlassSplitPane (Resize) — macOS-style split view with a subtle hover-revealed capsule handle.
 */
export function GlassSplitPane({
  left,
  right,
  defaultRatio = 0.45,
  minRatio = 0.25,
  maxRatio = 0.75,
  className,
}: GlassSplitPaneProps) {
  const { reducedMotion } = useOnly3UI()
  const [ratio, setRatio] = useState(defaultRatio)
  const [dragging, setDragging] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={rootRef}
      onPointerMove={(e) => {
        if (!dragging || !rootRef.current) return
        const rect = rootRef.current.getBoundingClientRect()
        if (rect.width <= 0) return
        setRatio(Math.max(minRatio, Math.min(maxRatio, (e.clientX - rect.left) / rect.width)))
      }}
      onPointerUp={() => setDragging(false)}
      className={cn('relative flex h-full w-full overflow-hidden', dragging && 'select-none', className)}
    >
      <div className="h-full min-w-0 overflow-hidden" style={{ width: `${ratio * 100}%` }}>
        {left}
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={Math.round(ratio * 100)}
        onPointerDown={(e) => {
          setDragging(true)
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        className="group flex w-3 shrink-0 cursor-col-resize items-center justify-center"
      >
        <span
          className={cn(
            'h-10 w-[3.5px] rounded-full',
            !reducedMotion && 'transition-[height,background-color] duration-150',
            dragging
              ? 'h-16 bg-[var(--o3-accent)]'
              : 'bg-black/[0.14] group-hover:h-14 group-hover:bg-[var(--o3-accent)]/75 dark:bg-white/[0.18]',
          )}
        />
      </div>
      <div className="h-full min-w-0 flex-1 overflow-hidden">{right}</div>
    </div>
  )
}
