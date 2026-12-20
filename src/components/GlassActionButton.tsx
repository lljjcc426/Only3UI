import { useState, type ReactNode } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import {
  GlassActionButton as UpstreamActionButton,
  type GlassActionSweep,
} from '@/vendor/liquid-glass/glass-action-button'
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
  resetKey?: unknown
  /** Optional full-screen Distortion Waves sweep transition from bilalgursen/liquid-glass */
  sweep?: boolean | GlassActionSweep
  disabled?: boolean
  className?: string
}

/**
 * GlassActionButton (Merge) — fused with bilalgursen/liquid-glass WebGL2 gooey droplet merge,
 * letter-by-letter swap, and optional sweepPage wave; styled in Only3UI Apple system colors.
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
  resetKey,
  sweep,
  disabled = false,
  className,
}: GlassActionButtonProps) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [fbState, setFbState] = useState<'idle' | 'loading' | 'success'>('idle')

  if (reducedTransparency) {
    const label = fbState === 'loading' ? loadingLabel : fbState === 'success' ? successLabel : idleLabel
    return (
      <button
        type="button"
        disabled={disabled || fbState === 'loading'}
        onClick={async () => {
          setFbState('loading')
          await onAction()
          setFbState('success')
          if (resetDelayMs > 0) window.setTimeout(() => setFbState('idle'), resetDelayMs)
        }}
        className={cn(
          'inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border px-4 text-[13px] font-medium shadow-sm',
          fbState === 'success'
            ? 'border-[#34C759] bg-[#34C759] text-white'
            : variant === 'prominent'
              ? 'border-[#007AFF] bg-[#007AFF] text-white'
              : 'border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] text-[var(--o3-ink)]',
          className,
        )}
      >
        {fbState === 'loading' ? <Loader2 className="size-3.5 animate-spin" /> : fbState === 'success' ? <Check className="size-3.5" /> : idleIcon ?? <ArrowRight className="size-3.5" />}
        <span>{label}</span>
      </button>
    )
  }

  return (
    <UpstreamActionButton
      size={size}
      material={variant === 'prominent' ? 'tinted' : 'clear'}
      pendingLabel={loadingLabel}
      successLabel={successLabel}
      errorLabel={errorLabel}
      resetAfter={resetDelayMs}
      resetKey={resetKey}
      sweep={reducedMotion ? undefined : sweep}
      disabled={disabled}
      icon={idleIcon ?? <ArrowRight />}
      onAction={onAction}
      className={cn(
        variant === 'prominent' &&
          'bg-[#007AFF] text-white transition-colors duration-300 data-[state=success]:bg-[#34C759] data-[state=success]:text-white dark:bg-[#0A84FF] dark:data-[state=success]:bg-[#30D158]',
        variant === 'clear' &&
          'text-[var(--o3-ink)] data-[state=success]:bg-[#34C759] data-[state=success]:text-white',
        className,
      )}
    >
      {idleLabel}
    </UpstreamActionButton>
  )
}
