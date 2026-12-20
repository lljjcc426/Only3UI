import { useState, type ReactNode } from 'react'
import { ArrowRight, Check, Loader2, X } from 'lucide-react'
import { Only3GlassLayer, GlassSwap } from './GlassLayer'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type GlassActionState = 'idle' | 'loading' | 'success' | 'error'

export interface GlassActionButtonProps {
  idleLabel: string
  loadingLabel?: string
  successLabel?: string
  errorLabel?: string
  idleIcon?: ReactNode
  onAction: () => Promise<void> | void
  variant?: 'clear' | 'prominent'
  size?: 'sm' | 'md' | 'lg'
  resetDelayMs?: number
  disabled?: boolean
  className?: string
}

/**
 * GlassActionButton (Merge) — async action control whose trailing droplet merges
 * into the pill body during execution and expands back cleanly on completion.
 */
export function GlassActionButton({
  idleLabel,
  loadingLabel = '处理中…',
  successLabel = '已完成',
  errorLabel = '失败，请重试',
  idleIcon,
  onAction,
  variant = 'prominent',
  size = 'md',
  resetDelayMs = 2200,
  disabled = false,
  className,
}: GlassActionButtonProps) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [state, setState] = useState<GlassActionState>('idle')
  const [pulse, setPulse] = useState(0)

  const heightClass =
    size === 'sm' ? 'h-8 text-[12.5px] px-4' : size === 'lg' ? 'h-11 text-[14.5px] px-5.5' : 'h-9 text-[13px] px-4.5'
  const dropletClass = size === 'sm' ? 'size-8' : size === 'lg' ? 'size-11' : 'size-9'

  const handleClick = async () => {
    if (disabled || state === 'loading') return
    setState('loading')
    try {
      await onAction()
      setState('success')
      setPulse((p) => p + 1)
    } catch {
      setState('error')
    } finally {
      window.setTimeout(() => setState('idle'), resetDelayMs)
    }
  }

  const label =
    state === 'loading' ? loadingLabel : state === 'success' ? successLabel : state === 'error' ? errorLabel : idleLabel
  const merged = state !== 'idle'
  const toneClass =
    state === 'success'
      ? 'bg-emerald-600 text-white border-emerald-400/40'
      : state === 'error'
        ? 'bg-red-600 text-white border-red-400/40'
        : variant === 'prominent'
          ? 'bg-[#007AFF] text-white border-white/28 dark:bg-[#0A84FF]'
          : 'bg-white/85 text-neutral-900 border-black/12 dark:bg-white/14 dark:text-white dark:border-white/20'

  return (
    <div className={cn('inline-flex shrink-0 items-center', !reducedMotion && 'transition-[gap] duration-250', merged ? 'gap-0' : 'gap-1.5', className)}>
      <button
        type="button"
        disabled={disabled || state === 'loading'}
        onClick={handleClick}
        data-glass-host=""
        className={cn(
          'relative inline-flex w-auto shrink-0 cursor-pointer items-center justify-center rounded-full border font-medium whitespace-nowrap select-none outline-none',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_20px_rgba(15,23,42,0.12)]',
          'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)] focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-55',
          !reducedMotion && 'transition-[background-color,border-color,transform] duration-200 active:scale-[0.97]',
          heightClass,
          toneClass,
        )}
      >
        {!reducedTransparency && (
          <Only3GlassLayer
            material={variant === 'prominent' || state !== 'idle' ? 'tinted' : 'clear'}
            pulse={pulse}
            svgRadius={999}
          />
        )}
        <span className="relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap">
          {state === 'loading' && <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />}
          {state === 'success' && <Check className="size-3.5" aria-hidden="true" />}
          {state === 'error' && <X className="size-3.5" aria-hidden="true" />}
          <GlassSwap>{label}</GlassSwap>
        </span>
      </button>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled || state === 'loading'}
        onClick={handleClick}
        data-glass-host={!merged ? '' : undefined}
        className={cn(
          'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_18px_rgba(15,23,42,0.12)] outline-none',
          !reducedMotion && 'transition-[width,opacity,transform,margin] duration-250 ease-out',
          merged
            ? 'pointer-events-none -ml-3 w-0 scale-50 border-transparent opacity-0'
            : cn(dropletClass, 'scale-100 opacity-100', toneClass),
        )}
      >
        {!merged && !reducedTransparency && (
          <Only3GlassLayer material={variant === 'prominent' ? 'tinted' : 'clear'} svgRadius={999} />
        )}
        <span className="relative z-10 flex items-center justify-center">{idleIcon ?? <ArrowRight className="size-3.5" />}</span>
      </button>
    </div>
  )
}
