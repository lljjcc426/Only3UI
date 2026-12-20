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
}

/**
 * GlassCard (Hold) — frosted Liquid Glass container whose rim gently refracts what slides behind.
 * Automatically downgrades to a quiet crisp solid surface when reduced transparency is active.
 */
export function GlassCard({
  children,
  material = 'clear',
  preset = 'card',
  tint,
  blur = 4,
  live = false,
  optics,
  radius = 24,
  className,
  contentClassName,
  style,
  ...rest
}: GlassCardProps) {
  const { reducedTransparency } = useOnly3UI()
  const resolvedOptics = optics ?? ONLY3_OPTICS[preset]
  const corners = className && /(^|\s)!?rounded-/.test(className) ? '' : ''

  return (
    <div
      data-glass-host=""
      className={cn(
        'relative isolate',
        corners,
        reducedTransparency
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] shadow-[0_2px_10px_rgba(15,23,42,0.06)]'
          : 'o3-material-surface',
        className,
      )}
      style={{ borderRadius: radius, ...style }}
      {...rest}
    >
      {!reducedTransparency && (
        <Only3GlassLayer
          material={material}
          tint={tint}
          blur={blur}
          live={live}
          swell={false}
          optics={resolvedOptics}
          svgRadius={radius}
        />
      )}
      <div className={cn('relative z-10 h-full w-full', contentClassName)}>{children}</div>
    </div>
  )
}
