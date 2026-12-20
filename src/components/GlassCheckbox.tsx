import { Check } from 'lucide-react'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassCheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
  className?: string
}

/**
 * GlassCheckbox (Tick) — rounded square capped with specular Liquid Glass bevel at rest.
 */
export function GlassCheckbox({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
  className,
}: GlassCheckboxProps) {
  const { reducedMotion } = useOnly3UI()

  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-start gap-2.5 select-none',
        disabled && 'cursor-not-allowed opacity-45',
        className,
      )}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onCheckedChange(!checked)}
        className={cn(
          'relative mt-[1px] inline-flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] border outline-none',
          'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)] focus-visible:ring-offset-2',
          !reducedMotion && 'transition-[background-color,border-color,transform,box-shadow] duration-150 active:scale-90',
          checked
            ? 'border-[#007AFF]/80 bg-[#007AFF] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_8px_rgba(0,122,255,0.28)] dark:bg-[#0A84FF]'
            : 'border-black/18 bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/25 dark:bg-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]',
        )}
      >
        <Check
          className={cn(
            'size-3 stroke-[2.8]',
            !reducedMotion && 'transition-[opacity,transform] duration-150',
            checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
          )}
          aria-hidden="true"
        />
      </button>
      {(label || description) && (
        <span className="flex flex-col leading-snug">
          {label && <span className="text-[13px] font-medium text-[var(--o3-ink)]">{label}</span>}
          {description && <span className="text-[11.5px] text-[var(--o3-ink-muted)]">{description}</span>}
        </span>
      )}
    </label>
  )
}
