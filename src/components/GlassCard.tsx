import type { HTMLAttributes, ReactNode } from 'react'
import { Only3GlassLayer, type GlassMaterial, type GlassOptics } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  material?: GlassMaterial
  preset?: keyof typeof ONLY3_OPTICS
  tint?: number
  blur?: number
  live?: boolean
  optics?: GlassOptics
  radius?: number
  contentClassName?: string
  /** Force crisp live CSS backdrop-filter glass (ideal for full-height sheets & drawers over scrolling pages) */
  forceMaterial?: boolean
}

const DEFAULT_TINT: Record<keyof typeof ONLY3_OPTICS, number> = {
  chrome: 0.58,
  toolbar: 0.36,
  card: 0.34,
  popover: 0.68,
  sheet: 0.76,
}

/**
 * GlassCard (Hold) — Apple-native translucent Liquid Glass surface with persistent
 * layered elevation shadow and specular 1px bevel rim (never stripped by data-glass-ready).
 */
export function GlassCard({
  children,
  material = 'clear',
  preset = 'card',
  tint,
  blur = 2,
  live = false,
  optics,
  radius = 24,
  className,
  contentClassName,
  forceMaterial = false,
  style,
  ...rest
}: GlassCardProps) {
  const { reducedTransparency } = useOnly3UI()
  const resolvedOptics = optics ?? ONLY3_OPTICS[preset]
  const resolvedTint = tint ?? DEFAULT_TINT[preset]

  return (
    <div
      data-glass-host={!forceMaterial && !reducedTransparency ? '' : undefined}
      className={cn(
        'relative isolate',
        reducedTransparency
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] shadow-[0_2px_10px_rgba(0,0,0,0.08)]'
          : forceMaterial
            ? 'o3-sheet-glass'
            : 'o3-material-surface',
        className,
      )}
      style={{ borderRadius: radius, ...style }}
      {...rest}
    >
      {/* Persistent drop shadow under WebGL canvas (data-glass-ready clears host box-shadow) */}
      {!reducedTransparency && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            zIndex: -2,
            boxShadow:
              preset === 'sheet'
                ? '0 26px 70px rgba(0,0,0,0.22), 0 6px 18px rgba(0,0,0,0.10)'
                : preset === 'popover'
                  ? '0 18px 46px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08)'
                  : '0 14px 34px rgba(0,0,0,0.12), 0 3px 10px rgba(0,0,0,0.06)',
          }}
        />
      )}

      {!reducedTransparency && (
        <Only3GlassLayer
          material={material}
          tint={resolvedTint}
          blur={blur}
          live={live}
          swell={false}
          forceMaterial={forceMaterial}
          optics={resolvedOptics}
          svgRadius={radius}
        />
      )}

      {/* Persistent Apple-style specular rim highlight & crisp edge hairline */}
      {!reducedTransparency && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/70 dark:border-white/18"
          style={{
            zIndex: 25,
            boxShadow:
              'inset 0 1px 0.5px rgba(255,255,255,0.82), inset 0 -0.75px 0.5px rgba(255,255,255,0.34), 0 0 0 0.5px rgba(0,0,0,0.08)',
          }}
        />
      )}

      <div className={cn('relative z-10 h-full w-full', contentClassName)}>{children}</div>
    </div>
  )
}
