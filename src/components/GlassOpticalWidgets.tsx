import { useMemo, useRef, type ReactNode } from 'react'
import { Glass, glassValue, type GlassOptics as SamasanteOptics } from '@/vendor/samasante-liquid-glass'
import LiquidGlass from '@/vendor/rdev-liquid-glass'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassRefractPanelProps {
  backdrop: ReactNode
  behind?: string
  optics?: Partial<SamasanteOptics>
  radius?: number
  className?: string
  children: ReactNode
}

/**
 * GlassRefractPanel — Only3UI styled wrapper around samasante/liquid-glass cross-browser
 * SDF SVG displacement panel. Falls back to solid surface when reducedTransparency is enabled.
 */
export function GlassRefractPanel({
  backdrop,
  behind = '#1C1C1E',
  optics,
  radius = 24,
  className,
  children,
}: GlassRefractPanelProps) {
  const { reducedTransparency } = useOnly3UI()

  if (reducedTransparency) {
    return (
      <div className={cn('relative overflow-hidden rounded-[18px] border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] p-5', className)}>
        {children}
      </div>
    )
  }

  return (
    <div className={cn('relative overflow-hidden rounded-[18px]', className)}>
      {backdrop}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-5">
        <Glass
          refract={backdrop}
          behind={behind}
          radius={radius}
          className="pointer-events-auto flex flex-col gap-1.5 rounded-[24px] px-6 py-5 text-white shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
          optics={{
            strength: 0.08,
            frost: 1.2,
            dispersion: 0.4,
            depth: 0.42,
            curvature: 0.48,
            bend: 0.55,
            bendWidth: 0.16,
            specular: 0.9,
            brightness: 0.08,
            ...optics,
          }}
        >
          {children}
        </Glass>
      </div>
    </div>
  )
}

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

export interface GlassElasticPillProps {
  mode?: 'standard' | 'polar' | 'prominent' | 'shader'
  displacementScale?: number
  aberrationIntensity?: number
  elasticity?: number
  overLight?: boolean
  backdrop?: ReactNode
  className?: string
  children: ReactNode
}

/**
 * GlassElasticPill — Only3UI styled wrapper around rdev/liquid-glass-react elastic
 * chromatic-aberration capsule.
 */
export function GlassElasticPill({
  mode = 'standard',
  displacementScale = 60,
  aberrationIntensity = 2,
  elasticity = 0.18,
  overLight = false,
  backdrop,
  className,
  children,
}: GlassElasticPillProps) {
  const { reducedTransparency } = useOnly3UI()
  const stageRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={stageRef} className={cn('relative overflow-hidden rounded-[18px]', className)}>
      {backdrop}
      {reducedTransparency ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] px-7 py-3 text-[14px] font-semibold text-[var(--o3-ink)] shadow-md">
          {children}
        </div>
      ) : (
        <LiquidGlass
          mouseContainer={stageRef}
          mode={mode}
          displacementScale={displacementScale}
          aberrationIntensity={aberrationIntensity}
          elasticity={elasticity}
          blurAmount={0.08}
          saturation={145}
          cornerRadius={999}
          padding="14px 28px"
          overLight={overLight}
          style={{ position: 'absolute', top: '50%', left: '50%' }}
        >
          {children}
        </LiquidGlass>
      )}
    </div>
  )
}
