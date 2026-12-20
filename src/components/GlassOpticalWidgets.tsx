import { useMemo, useRef, type ReactNode } from 'react'
import { Glass, glassValue } from '@/vendor/samasante-liquid-glass'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassLoupeProps {
  size?: number
  className?: string
  children: ReactNode
}

/**
 * GlassLoupe — zero-rerender pointer-following refractive dome powered by
 * samasante/liquid-glass glassValue() signals with opaque backing to prevent ghosted text.
 */
export function GlassLoupe({ size = 108, className, children }: GlassLoupeProps) {
  const { resolvedTheme, reducedTransparency } = useOnly3UI()
  const cx = useMemo(() => glassValue(0.66), [])
  const cy = useMemo(() => glassValue(0.46), [])
  const boxRef = useRef<HTMLDivElement>(null)
  const bgHex = resolvedTheme === 'dark' ? '#1C1C1E' : '#F7F7F9'

  if (reducedTransparency) {
    return (
      <div className={cn('relative overflow-hidden rounded-[18px] border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)]', className)}>
        {children}
      </div>
    )
  }

  return (
    <div
      ref={boxRef}
      onPointerMove={(e) => {
        const rect = boxRef.current?.getBoundingClientRect()
        if (!rect || rect.width === 0 || rect.height === 0) return
        cx.set(Math.max(0.14, Math.min(0.86, (e.clientX - rect.left) / rect.width)))
        cy.set(Math.max(0.2, Math.min(0.8, (e.clientY - rect.top) / rect.height)))
      }}
      onPointerLeave={() => {
        cx.set(0.66)
        cy.set(0.46)
      }}
      style={{ backgroundColor: bgHex }}
      className={cn('relative cursor-crosshair overflow-hidden rounded-[18px] border border-[var(--o3-hairline)] select-none', className)}
    >
      <Glass
        refract={children}
        behind={bgHex}
        size={size}
        radius={size / 2}
        pixelUnits
        center={{ x: cx, y: cy }}
        optics={{
          strength: 0.055,
          depth: 0.85,
          curvature: 0.68,
          dispersion: 0.35,
          frost: 0,
          specular: 0.72,
          brightness: 0,
          bend: 0.35,
        }}
        className="h-full w-full"
      >
        {children}
      </Glass>
    </div>
  )
}
