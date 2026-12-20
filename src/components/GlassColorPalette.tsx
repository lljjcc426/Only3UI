import { Check } from 'lucide-react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export const APPLE_SYSTEM_SWATCHES = [
  { id: 'blue', label: 'System Blue', hex: '#007AFF' },
  { id: 'teal', label: 'System Teal', hex: '#30B0C7' },
  { id: 'green', label: 'System Green', hex: '#34C759' },
  { id: 'orange', label: 'System Orange', hex: '#FF9500' },
  { id: 'red', label: 'System Red', hex: '#FF3B30' },
  { id: 'pink', label: 'System Pink', hex: '#FF2D55' },
  { id: 'graphite', label: 'Graphite', hex: '#6E6E73' },
] as const

export interface GlassColorPaletteProps {
  value: string
  onChange: (hex: string) => void
  className?: string
}

/**
 * GlassColorPalette (Pick) — macOS System Preferences-style accent color picker
 * with crisp glass selection ring.
 */
export function GlassColorPalette({ value, onChange, className }: GlassColorPaletteProps) {
  const { reducedMotion } = useOnly3UI()
  return (
    <div
      role="radiogroup"
      aria-label="系统强调色"
      className={cn(
        'o3-material-surface inline-flex items-center gap-2 rounded-full px-3 py-2',
        className,
      )}
    >
      {APPLE_SYSTEM_SWATCHES.map((swatch) => {
        const active = value.toLowerCase() === swatch.hex.toLowerCase()
        return (
          <button
            key={swatch.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={swatch.label}
            title={swatch.label}
            onClick={() => onChange(swatch.hex)}
            className={cn(
              'relative flex size-6 cursor-pointer items-center justify-center rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_1px_3px_rgba(0,0,0,0.2)] outline-none',
              !reducedMotion && 'transition-transform duration-150 hover:scale-110 active:scale-95',
              active && 'ring-2 ring-black/25 ring-offset-2 ring-offset-white dark:ring-white/45 dark:ring-offset-[#1c1c1e]',
            )}
            style={{ backgroundColor: swatch.hex }}
          >
            {active && <Check className="size-3 stroke-[3] text-white drop-shadow-xs" aria-hidden="true" />}
          </button>
        )
      })}
    </div>
  )
}
