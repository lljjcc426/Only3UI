import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { GlassSlideToConfirm as WebGLSlideToConfirm, type GlassSlideToConfirmProps } from '@/core/glass-slide-to-confirm'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type { GlassSlideToConfirmProps }

/**
 * GlassSlideToConfirm (Drag) — wraps the MIT WebGL2 refracting slide-to-confirm lens
 * (bilalgursen/liquid-glass) with automatic reduced-transparency accessible fallback.
 */
export function GlassSlideToConfirm(props: GlassSlideToConfirmProps) {
  const { engine, reducedTransparency } = useOnly3UI()
  const [done, setDone] = useState(false)

  if (!reducedTransparency && engine === 'webgl') {
    return <WebGLSlideToConfirm {...props} />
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
        done && 'bg-emerald-600 text-white border-emerald-500',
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
