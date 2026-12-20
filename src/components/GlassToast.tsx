import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { CheckCircle2, Info, Loader2, X, AlertTriangle } from 'lucide-react'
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
 * GlassToastProvider (Arrive) — stacked floating Liquid Glass notifications modeled after
 * macOS Notification Center cards with subtle frosted rise and quick dismiss.
 */
export function GlassToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const { reducedMotion } = useOnly3UI()

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const push = useCallback(
    (toast: Omit<ToastItem, 'id'>, durationMs = 3400) => {
      const id = `o3-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setItems((prev) => [{ ...toast, id }, ...prev].slice(0, 4))
      if (toast.kind !== 'loading' && durationMs > 0) {
        window.setTimeout(() => dismiss(id), durationMs)
      }
      return id
    },
    [dismiss],
  )

  const clear = useCallback(() => setItems([]), [])

  return (
    <ToastContext.Provider value={{ push, dismiss, clear }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-5 bottom-5 z-[120] flex w-[320px] flex-col gap-2"
      >
        {items.map((item) => {
          const icon =
            item.kind === 'success' ? (
              <CheckCircle2 className="size-4 text-emerald-500" />
            ) : item.kind === 'warning' ? (
              <AlertTriangle className="size-4 text-amber-500" />
            ) : item.kind === 'loading' ? (
              <Loader2 className="size-4 animate-spin text-[var(--o3-accent)]" />
            ) : (
              <Info className="size-4 text-[var(--o3-accent)]" />
            )
          return (
            <div
              key={item.id}
              className={cn('pointer-events-auto', !reducedMotion && 'o3-toast-in')}
            >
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
                    onClick={() => dismiss(item.id)}
                    className="cursor-pointer rounded-full p-1 text-slate-500 hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:text-slate-300/80 dark:hover:bg-white/[0.12] dark:hover:text-white"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              </GlassCard>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useGlassToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useGlassToast must be used inside <GlassToastProvider>')
  return ctx
}
