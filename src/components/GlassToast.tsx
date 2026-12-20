import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, Info, Loader2, X } from 'lucide-react'
import { GlassToaster, createToaster } from '@/vendor/liquid-glass/glass-toast'
import { GlassCard } from './GlassCard'
import { useOnly3UI } from '@/core/provider'
import { cn } from '@/lib/cn'

export type ToastKind = 'info' | 'success' | 'warning' | 'loading'

export interface ToastItem {
  id: string
  title: string
  description?: string
  kind?: ToastKind
}

interface ToastContextValue {
  push: (toast: Omit<ToastItem, 'id'>, durationMs?: number) => string
  dismiss: (id: string) => void
  clear: () => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

/**
 * GlassToastProvider (Arrive / Gather) — fused with bilalgursen/liquid-glass GlassToaster
 * (page-lean gatherPage ripple + stacked expandable deck). Automatically switches to crisp
 * high-contrast solid cards when reducedTransparency is active.
 */
export function GlassToastProvider({ children }: { children: ReactNode }) {
  const { reducedTransparency, reducedMotion } = useOnly3UI()
  const [toaster] = useState(() => createToaster())
  const [fallbackItems, setFallbackItems] = useState<ToastItem[]>([])

  const dismissFallback = useCallback((id: string) => {
    setFallbackItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const dismiss = useCallback(
    (id: string) => {
      toaster.dismiss(id)
      dismissFallback(id)
    },
    [toaster, dismissFallback],
  )

  const push = useCallback(
    (item: Omit<ToastItem, 'id'>, durationMs = 3800) => {
      if (reducedTransparency) {
        const id = `o3-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
        setFallbackItems((prev) => [{ ...item, id }, ...prev].slice(0, 4))
        if (item.kind !== 'loading' && durationMs > 0) {
          window.setTimeout(() => dismissFallback(id), durationMs)
        }
        return id
      }
      const type =
        item.kind === 'success' ? 'success' : item.kind === 'warning' ? 'warning' : item.kind === 'loading' ? 'loading' : 'info'
      return String(
        toaster(item.title, {
          description: item.description,
          type,
          duration: item.kind === 'loading' ? 12000 : durationMs,
        }),
      )
    },
    [reducedTransparency, toaster, dismissFallback],
  )

  const clear = useCallback(() => {
    toaster.dismiss()
    setFallbackItems([])
  }, [toaster])

  const value = useMemo(() => ({ push, dismiss, clear }), [push, dismiss, clear])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {!reducedTransparency ? (
        <GlassToaster
          toaster={toaster}
          title="通知"
          labels={{ less: '收起', clear: '清除' }}
          gather={!reducedMotion}
          side="top"
          align="end"
          offset={16}
        />
      ) : (
        <div
          aria-live="polite"
          className="pointer-events-none fixed right-5 bottom-5 z-[120] flex w-[320px] flex-col gap-2"
        >
          {fallbackItems.map((item) => {
            const icon =
              item.kind === 'success' ? (
                <CheckCircle2 className="size-4 text-[#34C759]" />
              ) : item.kind === 'warning' ? (
                <AlertTriangle className="size-4 text-[#FF9500]" />
              ) : item.kind === 'loading' ? (
                <Loader2 className="size-4 animate-spin text-[var(--o3-accent)]" />
              ) : (
                <Info className="size-4 text-[var(--o3-accent)]" />
              )
            return (
              <div key={item.id} className={cn('pointer-events-auto')}>
                <GlassCard preset="popover" radius={16} blur={14} className="px-3.5 py-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0">{icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-semibold text-[var(--o3-ink)]">{item.title}</div>
                      {item.description && (
                        <div className="mt-0.5 text-[11.5px] leading-[1.4] text-[var(--o3-ink-muted)]">
                          {item.description}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label="关闭通知"
                      onClick={() => dismissFallback(item.id)}
                      className="cursor-pointer rounded-full p-1 text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.12]"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                </GlassCard>
              </div>
            )
          })}
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useGlassToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useGlassToast must be used inside <GlassToastProvider>')
  return ctx
}
