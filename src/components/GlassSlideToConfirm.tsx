import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import {
  GlassSlideToConfirm as WebGLSlideToConfirm,
  type GlassSlideToConfirmProps,
} from '@/vendor/liquid-glass/glass-slide-to-confirm'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type { GlassSlideToConfirmProps }

/**
 * GlassSlideToConfirm (Drag) — fused with bilalgursen/liquid-glass WebGL2 velocity-stretch
 * slide-to-confirm lens (with mirror & bare-track support), styled with Only3UI tokens.
 */
export function GlassSlideToConfirm(props: GlassSlideToConfirmProps) {
  const { engine, reducedTransparency } = useOnly3UI()
  const [done, setDone] = useState(false)

  if (!reducedTransparency && engine === 'webgl') {
    return (
      <WebGLSlideToConfirm
        fillClassName="bg-[#007AFF] text-white dark:bg-[#0A84FF]"
        {...props}
        className={cn(
          '[&_span]:text-[rgba(29,29,31,0.78)] dark:[&_span]:text-white/85',
          props.className,
        )}
      />
    )
  }

  return (
    <button
      type="button"
      disabled={props.disabled}
      onClick={async () => {
        await props.onConfirm()
        setDone(true)
        if (props.resetAfter) window.setTimeout(() => setDone(false), props.resetAfter)
      }}
      className={cn(
        'inline-flex h-12 min-w-[260px] cursor-pointer items-center justify-between gap-3 rounded-full border border-[var(--o3-glass-edge)] bg-[var(--o3-paper)] px-2 pr-5 text-[13.5px] font-semibold text-[var(--o3-ink)] shadow-sm',
        done && 'border-[#34C759] bg-[#34C759] text-white',
        props.className,
      )}
    >
      <span className={cn('inline-flex size-9 items-center justify-center rounded-full', done ? 'bg-white/25' : 'bg-[var(--o3-accent)] text-white')}>
        {done ? <Check className="size-4" /> : <ChevronRight className="size-4" />}
      </span>
      <span className="flex-1 text-center">{done ? props.successLabel ?? '已确认' : props.children}</span>
    </button>
  )
}
