import type { ReactNode } from 'react'
import { GlassSelect as UpstreamSelect } from '@/vendor/liquid-glass/glass-select'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassSelectOption<T extends string> {
  value: T
  label: string
  hint?: string
  icon?: ReactNode
  disabled?: boolean
}

export interface GlassSelectProps<T extends string> {
  options: readonly GlassSelectOption<T>[]
  value: T
  onValueChange: (value: T) => void
  label?: string
  placeholder?: string
  className?: string
  width?: number | string
}

/**
 * GlassSelect (Stretch) — fused with bilalgursen/liquid-glass WebGL2 stretching-neck
 * GlassPopup dropdown, styled with Only3UI tokens and accessible solid fallback.
 */
export function GlassSelect<T extends string>({
  options,
  value,
  onValueChange,
  label = '选项',
  placeholder = '请选择…',
  className,
  width = 230,
}: GlassSelectProps<T>) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()

  if (reducedTransparency) {
    return (
      <label className={cn('inline-flex flex-col gap-1.5 text-[12px] font-medium text-[var(--o3-ink-muted)]', className)} style={{ width }}>
        <span>{label}</span>
        <select
          value={value}
          onChange={(e) => onValueChange(e.target.value as T)}
          className="h-10 rounded-full border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] px-4 text-[13.5px] font-medium text-[var(--o3-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    )
  }

  return (
    <div style={{ width }} className={cn('inline-block', className)}>
      <UpstreamSelect
        label={label}
        placeholder={placeholder}
        tempo={reducedMotion ? 'quick' : undefined}
        value={value}
        onValueChange={(next) => {
          if (next != null) onValueChange(next as T)
        }}
        options={options.map((opt) => ({
          value: opt.value,
          disabled: opt.disabled,
          label: (
            <span className="inline-flex items-center gap-2">
              {opt.icon && <span className="inline-flex size-4 items-center justify-center opacity-75 [&_svg]:size-3.5">{opt.icon}</span>}
              <span>{opt.label}</span>
              {opt.hint && <span className="text-[11px] opacity-55">{opt.hint}</span>}
            </span>
          ),
        }))}
        className="w-full"
      />
    </div>
  )
}
