import { EyeOff, Layers, Moon, Package, SlidersHorizontal, Sparkles, Sun, Waves } from 'lucide-react'
import { GlassButton, GlassButtonGroup, GlassSegments, Only3Mark, useOnly3UI } from '@/components'

export type AppTab = 'library' | 'upstream' | 'workspace' | 'lab'

export function TopSwitcher({ tab, onTabChange }: { tab: AppTab; onTabChange: (t: AppTab) => void }) {
  const { resolvedTheme, setTheme, reducedTransparency, setReducedTransparency, reducedMotion, setReducedMotion } = useOnly3UI()

  return (
    <header className="relative z-40 flex h-[48px] shrink-0 items-center justify-between gap-3 border-b border-[var(--o3-hairline)]/60 px-4">
      <div className="flex items-center gap-2">
        <Only3Mark size={22} />
        <span className="text-[14px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">Only3UI</span>
        <span className="hidden rounded-full bg-black/[0.05] px-2 py-0.5 text-[10.5px] font-medium text-[var(--o3-ink-muted)] sm:inline dark:bg-white/[0.08]">
          Liquid Glass Kit
        </span>
      </div>

      <GlassSegments<AppTab>
        aria-label="主视图切换"
        size="sm"
        value={tab}
        onValueChange={onTabChange}
        options={[
          { value: 'library', label: '组件素材库', icon: <Layers className="size-3.5" /> },
          { value: 'upstream', label: '开源原版库', icon: <Package className="size-3.5" /> },
          { value: 'workspace', label: 'AI4Paper 拆分预览', icon: <Sparkles className="size-3.5" /> },
          { value: 'lab', label: '光学实验室', icon: <SlidersHorizontal className="size-3.5" /> },
        ]}
      />

      <GlassButtonGroup aria-label="显示与无障碍设置">
        <GlassButton
          variant={reducedTransparency ? 'prominent' : 'ghost'}
          size="icon-sm"
          optical={false}
          aria-pressed={reducedTransparency}
          title={reducedTransparency ? '恢复液态玻璃透明度' : '模拟减少透明度'}
          aria-label="切换减少透明度"
          onClick={() => setReducedTransparency(!reducedTransparency)}
        >
          <EyeOff />
        </GlassButton>
        <GlassButton
          variant={reducedMotion ? 'prominent' : 'ghost'}
          size="icon-sm"
          optical={false}
          aria-pressed={reducedMotion}
          title={reducedMotion ? '恢复弹性动效' : '模拟减弱动态效果'}
          aria-label="切换减弱动态效果"
          onClick={() => setReducedMotion(!reducedMotion)}
        >
          <Waves />
        </GlassButton>
        <GlassButton
          variant="ghost"
          size="icon-sm"
          optical={false}
          title={resolvedTheme === 'dark' ? '切换浅色外观' : '切换深色外观'}
          aria-label="切换深浅色"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          {resolvedTheme === 'dark' ? <Sun /> : <Moon />}
        </GlassButton>
      </GlassButtonGroup>
    </header>
  )
}
