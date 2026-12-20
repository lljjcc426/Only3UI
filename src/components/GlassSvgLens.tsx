import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { createLensMapGenerator, DISPERSION_SPREAD } from '@/core/svg-displacement'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSvgLensProps {
  children: ReactNode
  /** Enable interactive optical loupe tracking the pointer */
  enabled?: boolean
  /** Diameter of the floating lens in px */
  size?: number
  /** Chromatic dispersion strength (0..1) */
  dispersion?: number
  /** Displacement strength multiplier */
  strength?: number
  /** Optional magnification scale hint inside the lens overlay */
  magnify?: number
  /** Show a resting lens centered at fractional coordinates before hover (e.g. Gallery demo) */
  restingCenter?: { x: number; y: number } | null
  className?: string
  /** Optional caption shown softly inside lens ring */
  label?: string
}

/**
 * Tier-2 live-DOM optical loupe powered by rounded-rect SDF SVG <feDisplacementMap>
 * (adapted MIT from samasante/liquid-glass). Moves smoothly at 60fps over live text & math.
 */
export function GlassSvgLens({
  children,
  enabled = true,
  size = 152,
  dispersion = 0.55,
  strength = 0.085,
  magnify = 1.18,
  restingCenter = null,
  className,
  label,
}: GlassSvgLensProps) {
  const { reducedTransparency, reducedMotion, engine } = useOnly3UI()
  const containerRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const rawId = useId()
  const filterId = `o3-loupe-${rawId.replace(/:/g, '')}`

  const mapUri = useMemo(() => {
    if (typeof document === 'undefined' || reducedTransparency || !enabled) return null
    try {
      const gen = createLensMapGenerator(192)
      const uri = gen.generate({
        lensHalfWidth: size / 2,
        lensHalfHeight: size / 2,
        borderRadius: size / 2,
        depth: 0.72,
        clipToShape: true,
        softEdge: true,
        curvature: 0.65,
        bend: 0.34,
        bendWidth: 0.18,
      })
      gen.dispose()
      return uri
    } catch {
      return null
    }
  }, [size, reducedTransparency, enabled])

  useEffect(() => {
    if (!enabled) setPos(null)
  }, [enabled])

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const scale = Math.round(strength * size * 2.1)
  const spread = dispersion * DISPERSION_SPREAD
  const showResting = enabled && !pos && Boolean(restingCenter)
  const lensStyle = pos
    ? { left: pos.x - size / 2, top: pos.y - size / 2 }
    : showResting && restingCenter
      ? { left: `calc(${restingCenter.x * 100}% - ${size / 2}px)`, top: `calc(${restingCenter.y * 100}% - ${size / 2}px)` }
      : null

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos(null)}
      className={cn('relative overflow-hidden', enabled && !restingCenter && 'cursor-none', className)}
    >
      {children}
      {enabled && mapUri && !reducedTransparency && (
        <svg className="pointer-events-none fixed h-0 w-0 opacity-0" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
              <feImage href={mapUri} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="dispMap" />
              <feDisplacementMap in="SourceGraphic" in2="dispMap" scale={scale * (1 + spread)} xChannelSelector="R" yChannelSelector="G" result="rD" />
              <feDisplacementMap in="SourceGraphic" in2="dispMap" scale={scale} xChannelSelector="R" yChannelSelector="G" result="gD" />
              <feDisplacementMap in="SourceGraphic" in2="dispMap" scale={scale * (1 - spread)} xChannelSelector="R" yChannelSelector="G" result="bD" />
              <feColorMatrix in="rD" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rC" />
              <feColorMatrix in="gD" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="gC" />
              <feColorMatrix in="bD" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bC" />
              <feBlend in="rC" in2="gC" mode="screen" result="rg" />
              <feBlend in="rg" in2="bC" mode="screen" />
            </filter>
          </defs>
        </svg>
      )}
      {lensStyle && (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute z-30 rounded-full',
            !reducedMotion && 'transition-opacity duration-150',
          )}
          style={{
            width: size,
            height: size,
            ...lensStyle,
            backdropFilter:
              reducedTransparency || engine === 'material' || !mapUri
                ? 'blur(1.5px) saturate(140%)'
                : `url(#${filterId}) saturate(150%) brightness(${1.02 + (magnify - 1) * 0.1})`,
            WebkitBackdropFilter: 'blur(2px) saturate(145%)',
            background: reducedTransparency
              ? 'rgba(31, 95, 224, 0.10)'
              : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.34), rgba(255,255,255,0.04) 56%, rgba(15,23,42,0.07) 100%)',
            boxShadow:
              'inset 0 2px 3px rgba(255,255,255,0.82), inset 0 -2px 4px rgba(31,95,224,0.22), 0 0 0 1px rgba(255,255,255,0.65), 0 14px 32px rgba(15,23,42,0.20)',
          }}
        >
          <span className="pointer-events-none absolute inset-[2px] rounded-full border border-black/10 dark:border-white/25" />
          {label && (
            <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/72 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-white backdrop-blur-sm">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
