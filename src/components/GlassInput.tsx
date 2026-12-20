import { forwardRef, useEffect, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { Search, X } from 'lucide-react'
import { Only3GlassLayer } from './GlassLayer'
import { ONLY3_OPTICS } from '@/core/optics-presets'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export interface GlassInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  leadingIcon?: ReactNode
  clearable?: boolean
  onClear?: () => void
  error?: string
  invalid?: boolean
  size?: 'sm' | 'md' | 'lg'
  pill?: boolean
  wrapperClassName?: string
  /** Render optical WebGL2/SVG surface behind the field */
  optical?: boolean
}

/**
 * GlassInput (Type / Find) — frosted Liquid Glass text/search field whose clear
 * button buds out smoothly while there is text, and shakes on validation failure.
 */
export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(function GlassInput(
  {
    leadingIcon,
    clearable = true,
    onClear,
    error,
    invalid,
    size = 'md',
    pill = true,
    className,
    wrapperClassName,
    optical = true,
    value,
    onChange,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [focused, setFocused] = useState(false)
  const [shaking, setShaking] = useState(false)
  const hasValue = typeof value === 'string' ? value.length > 0 : Boolean(value)
  const isInvalid = Boolean(invalid || error)

  useEffect(() => {
    if (!isInvalid || reducedMotion) return
    setShaking(true)
    const id = window.setTimeout(() => setShaking(false), 380)
    return () => window.clearTimeout(id)
  }, [isInvalid, error, reducedMotion])

  const hClass = size === 'sm' ? 'h-8 text-[12px]' : size === 'lg' ? 'h-11 text-[14.5px]' : 'h-[34px] text-[13px]'

  return (
    <div className={cn('flex flex-col gap-1', wrapperClassName)}>
      <div
        data-glass-host={optical && !reducedTransparency ? '' : undefined}
        className={cn(
          'relative isolate flex items-center gap-2 px-3',
          hClass,
          pill ? 'rounded-full' : 'rounded-[11px]',
          reducedTransparency
            ? 'border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)]'
            : 'o3-material-surface border border-black/14 bg-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_rgba(15,23,42,0.06)] dark:border-white/18 dark:bg-white/[0.08]',
          focused && 'ring-2 ring-[var(--o3-accent)]/45 border-[var(--o3-accent)]/50',
          isInvalid && 'ring-2 ring-red-500/45 border-red-500/50',
          shaking && 'o3-shake',
          !reducedMotion && 'transition-[box-shadow,border-color,width,background-color] duration-200',
        )}
      >
        {optical && !reducedTransparency && (
          <Only3GlassLayer material="clear" blur={3} swell={false} optics={ONLY3_OPTICS.toolbar} svgRadius={pill ? 999 : 11} />
        )}
        {leadingIcon && (
          <span className="relative z-10 flex shrink-0 items-center text-[var(--o3-ink-muted)] [&_svg]:size-3.5">
            {leadingIcon}
          </span>
        )}
        <input
          ref={ref}
          value={value}
          onChange={onChange}
          onFocus={(e) => {
            setFocused(true)
            rest.onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            rest.onBlur?.(e)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && hasValue && onClear) {
              e.stopPropagation()
              onClear()
            }
            onKeyDown?.(e)
          }}
          className={cn(
            'relative z-10 w-full min-w-0 bg-transparent text-[var(--o3-ink)] placeholder:text-slate-500/75 dark:placeholder:text-slate-400/70 outline-none',
            className,
          )}
          {...rest}
        />
        {clearable && hasValue && (
          <button
            type="button"
            aria-label="清除输入"
            onClick={() => onClear?.()}
            className={cn(
              'relative z-10 inline-flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-full bg-black/15 text-[var(--o3-ink)] hover:bg-black/25 dark:bg-white/20 dark:hover:bg-white/30',
              !reducedMotion && 'transition-all duration-150 o3-rise',
            )}
          >
            <X className="size-3" />
          </button>
        )}
      </div>
      {error && (
        <span role="alert" className="o3-rise px-2.5 text-[11.5px] font-medium text-red-600 dark:text-red-400">
          {error}
        </span>
      )}
    </div>
  )
})

export function GlassSearchInput(props: Omit<GlassInputProps, 'leadingIcon' | 'type'>) {
  return <GlassInput type="search" leadingIcon={<Search aria-hidden="true" />} {...props} />
}
