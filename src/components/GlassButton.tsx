import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { Only3GlassLayer, GlassSwap, type GlassMaterial, type GlassOptics } from './GlassLayer'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type GlassButtonVariant = 'clear' | 'tinted' | 'prominent' | 'subtle' | 'ghost' | 'danger'
export type GlassButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon-sm' | 'icon'

export interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlassButtonVariant
  size?: GlassButtonSize
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  loading?: boolean
  tint?: number
  pull?: boolean
  optics?: GlassOptics
  /** Render true WebGL2/SVG lens layer (defaults true for clear/tinted/prominent) */
  optical?: boolean
}

const SIZE_CLASSES: Record<GlassButtonSize, string> = {
  xs: 'h-7 px-2.5 text-[12px] gap-1 [&_svg]:size-3.5',
  sm: 'h-8 px-3.5 text-[12.5px] gap-1.5 [&_svg]:size-3.5',
  md: 'h-9 px-4 text-[13px] gap-1.5 [&_svg]:size-4',
  lg: 'h-11 px-5 text-[14px] gap-2 [&_svg]:size-[18px]',
  'icon-sm': 'size-7 p-0 [&_svg]:size-3.5',
  icon: 'size-8.5 p-0 [&_svg]:size-4',
}

const FALLBACK_CLASSES: Record<GlassButtonVariant, string> = {
  clear:
    'border border-black/10 bg-white/75 text-neutral-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_10px_rgba(15,23,42,0.06)] backdrop-blur-md hover:bg-white/90 dark:border-white/15 dark:bg-white/10 dark:text-neutral-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] dark:hover:bg-white/16 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted:
    'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)] border border-[var(--o3-accent-border)] hover:brightness-95 dark:hover:brightness-110',
  prominent:
    'bg-[#007AFF] text-white border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_6px_18px_rgba(0,122,255,0.26)] hover:bg-[#0066D6] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF]',
  subtle:
    'bg-black/[0.045] text-[var(--o3-ink)] hover:bg-black/[0.08] active:bg-black/[0.11] dark:bg-white/[0.07] dark:hover:bg-white/[0.12] dark:active:bg-white/[0.16]',
  ghost:
    'bg-transparent text-[var(--o3-ink)] hover:bg-black/[0.055] active:bg-black/[0.1] dark:hover:bg-white/[0.08] dark:active:bg-white/[0.14]',
  danger:
    'bg-[#FF3B30] text-white border border-white/22 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_16px_rgba(255,59,48,0.24)] hover:bg-[#E03126] dark:bg-[#FF453A]',
}

/**
 * GlassButton (Press) — Apple-native Liquid Glass button with optional gel pull,
 * press flash, GlassSwap blur transitions, and accessible solid fallback.
 */
export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton(
  {
    variant = 'clear',
    size = 'md',
    icon,
    iconPosition = 'start',
    loading = false,
    tint,
    pull = true,
    optics,
    optical,
    className,
    children,
    disabled,
    type = 'button',
    ...rest
  },
  ref,
) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const useLens = optical ?? (variant === 'clear' || variant === 'prominent' || variant === 'danger')
  const material: GlassMaterial = variant === 'prominent' || variant === 'danger' ? 'tinted' : 'clear'
  const isDisabled = disabled || loading
  const corners = className && /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      data-glass-host={useLens ? '' : undefined}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap select-none outline-none [&_svg]:shrink-0',
        'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
        loading ? 'cursor-wait opacity-92' : 'disabled:cursor-not-allowed disabled:opacity-45',
        !reducedMotion && 'transition-[transform,background-color,box-shadow,opacity] duration-150 active:scale-[0.965]',
        corners,
        SIZE_CLASSES[size],
        reducedTransparency && variant === 'clear'
          ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] text-[var(--o3-ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
          : FALLBACK_CLASSES[variant],
        className,
      )}
      {...rest}
    >
      {useLens && !reducedTransparency && (
        <Only3GlassLayer material={material} tint={tint} pull={pull} optics={optics} svgRadius={999} />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {loading ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          icon && iconPosition === 'start' && <GlassSwap>{icon}</GlassSwap>
        )}
        {children !== undefined && children !== null && <GlassSwap>{children}</GlassSwap>}
        {!loading && icon && iconPosition === 'end' && <GlassSwap>{icon}</GlassSwap>}
      </span>
    </button>
  )
})
