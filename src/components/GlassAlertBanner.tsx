import type { ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

export type GlassAlertTone = 'info' | 'success' | 'warning' | 'error'

const TONE_MAP: Record<GlassAlertTone, { icon: ReactNode; color: string; bg: string; border: string }> = {
  info: {
    icon: <Info className="size-4" />,
    color: 'text-[#007AFF] dark:text-[#0A84FF]',
    bg: 'bg-[#007AFF]/[0.07] dark:bg-[#0A84FF]/[0.14]',
    border: 'border-[#007AFF]/22 dark:border-[#0A84FF]/30',
  },
  success: {
    icon: <CheckCircle2 className="size-4" />,
    color: 'text-[#248A3D] dark:text-[#30D158]',
    bg: 'bg-[#34C759]/[0.09] dark:bg-[#30D158]/[0.14]',
    border: 'border-[#34C759]/28 dark:border-[#30D158]/30',
  },
  warning: {
    icon: <AlertTriangle className="size-4" />,
    color: 'text-[#C93400] dark:text-[#FF9F0A]',
    bg: 'bg-[#FF9500]/[0.10] dark:bg-[#FF9F0A]/[0.14]',
    border: 'border-[#FF9500]/28 dark:border-[#FF9F0A]/30',
  },
  error: {
    icon: <XCircle className="size-4" />,
    color: 'text-[#D70015] dark:text-[#FF453A]',
    bg: 'bg-[#FF3B30]/[0.09] dark:bg-[#FF453A]/[0.14]',
    border: 'border-[#FF3B30]/25 dark:border-[#FF453A]/30',
  },
}

/**
 * GlassAlertBanner (Notify) — inline macOS frosted status callout banner.
 */
export function GlassAlertBanner({
  tone = 'info',
  title,
  description,
  action,
  onDismiss,
  className,
}: {
  tone?: GlassAlertTone
  title: string
  description?: string
  action?: ReactNode
  onDismiss?: () => void
  className?: string
}) {
  const t = TONE_MAP[tone]
  return (
    <div
      role="status"
      className={cn(
        'flex w-full items-start gap-3 rounded-[16px] border px-3.5 py-3 backdrop-blur-xl',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_14px_rgba(0,0,0,0.05)]',
        t.bg,
        t.border,
        className,
      )}
    >
      <span className={cn('mt-0.5 shrink-0', t.color)}>{t.icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-semibold text-[var(--o3-ink)]">{title}</div>
        {description && (
          <div className="mt-0.5 text-[12px] leading-[1.48] text-[var(--o3-ink-muted)]">{description}</div>
        )}
      </div>
      {action && <div className="shrink-0 self-center">{action}</div>}
      {onDismiss && (
        <button
          type="button"
          aria-label="关闭提示"
          onClick={onDismiss}
          className="cursor-pointer rounded-full p-0.5 text-[var(--o3-ink-muted)] hover:bg-black/8 hover:text-[var(--o3-ink)] dark:hover:bg-white/12"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  )
}
