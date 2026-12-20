import { useState } from 'react'
import { Check } from 'lucide-react'
import { GlassCounter } from '@/vendor/liquid-glass/glass-counter'
import { GlassButton } from './GlassButton'
import { GlassCard } from './GlassCard'
import { GlassTabs } from './GlassTabs'
import { cn } from '@/lib/cn'

/**
 * GlassPricingCard — clean Apple-neutral translucent plan card pairing GlassTabs
 * with rolling GlassCounter pricing figures.
 */
export function GlassPricingCard({
  className,
  onSelect,
}: {
  className?: string
  onSelect?: (cycle: 'monthly' | 'yearly') => void
}) {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('yearly')
  const price = cycle === 'yearly' ? 24 : 32

  return (
    <GlassCard preset="card" forceMaterial radius={24} className={cn('w-full max-w-[300px] p-5', className)}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold tracking-wide text-[var(--o3-accent)] uppercase">Studio</span>
            <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">专业版授权</h3>
          </div>
          {cycle === 'yearly' && (
            <span className="rounded-full bg-[#34C759]/12 px-2 py-0.5 text-[10.5px] font-semibold text-[#1E8E3E] dark:bg-[#30D158]/16 dark:text-[#6EE78E]">
              省 25%
            </span>
          )}
        </div>

        <GlassTabs<'monthly' | 'yearly'>
          aria-label="计费周期"
          value={cycle}
          onValueChange={setCycle}
          items={[
            { value: 'monthly', label: '按月' },
            { value: 'yearly', label: '按年' },
          ]}
          className="self-start"
        />

        <div className="flex items-baseline gap-1 text-[var(--o3-ink)] tabular-nums">
          <span className="text-[18px] font-medium opacity-70">¥</span>
          <span className="text-[38px] leading-none font-semibold tracking-[-0.04em]">
            <GlassCounter value={price} />
          </span>
          <span className="text-[12px] text-[var(--o3-ink-muted)]">/ 月</span>
        </div>

        <ul className="flex flex-col gap-2 border-t border-[var(--o3-hairline)] pt-3 text-[12px] text-[var(--o3-ink-muted)]">
          {['全部 WebGL2 与 SDF 光学组件', 'Figma / SwiftUI 双端设计令牌', '无限制商业项目复用'].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Check className="size-3.5 shrink-0 text-[#34C759]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <GlassButton variant="prominent" size="md" className="w-full" onClick={() => onSelect?.(cycle)}>
          选择{cycle === 'yearly' ? '年度' : '月度'}方案
        </GlassButton>
      </div>
    </GlassCard>
  )
}
