import { useState } from 'react'
import { Bell, Calendar, CheckCircle2, ChevronUp, RotateCcw, X } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

interface StackNotice {
  id: string
  app: string
  title: string
  body: string
  time: string
  tone: 'blue' | 'green' | 'orange'
}

const DEFAULT_NOTICES: StackNotice[] = [
  { id: 'n1', app: '构建通知', title: 'Only3UI 打包完成', body: 'dist/ 生成耗时 1.6s，零 TypeScript 错误。', time: '刚刚', tone: 'green' },
  { id: 'n2', app: '日历', title: '组件评审会议', body: '14:30 · Studio 会议室，含 3 项动效验收。', time: '12 分钟前', tone: 'orange' },
  { id: 'n3', app: '消息', title: 'Design System 更新', body: '已同步 macOS 26 语义色板与原版玻璃物理引擎。', time: '1 小时前', tone: 'blue' },
]

/**
 * GlassNotificationStack — macOS Notification Center inspired collapsible stack with
 * depth scaling, quick expand/collapse, and dismiss/restore controls.
 */
export function GlassNotificationStack({ className }: { className?: string }) {
  const [items, setItems] = useState<StackNotice[]>(DEFAULT_NOTICES)
  const [expanded, setExpanded] = useState(false)

  if (items.length === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          setItems(DEFAULT_NOTICES)
          setExpanded(false)
        }}
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--o3-hairline)] bg-[var(--o3-paper)] px-4 text-[12.5px] font-medium text-[var(--o3-ink)] shadow-sm hover:bg-black/[0.04] dark:hover:bg-white/[0.08]"
      >
        <RotateCcw className="size-3.5" />
        恢复 3 条示例通知
      </button>
    )
  }

  return (
    <div className={cn('flex w-full max-w-[330px] flex-col gap-2', className)}>
      {expanded && (
        <div className="flex items-center justify-between px-1">
          <span className="text-[11.5px] font-semibold text-[var(--o3-ink-muted)]">{items.length} 条通知</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-full bg-black/[0.06] px-2.5 text-[10.5px] font-medium text-[var(--o3-ink)] hover:bg-black/[0.11] dark:bg-white/[0.12]"
            >
              <ChevronUp className="size-3" />
              收起
            </button>
            <button
              type="button"
              onClick={() => setItems([])}
              className="inline-flex h-6 cursor-pointer items-center rounded-full bg-black/[0.06] px-2.5 text-[10.5px] font-medium text-[var(--o3-ink-muted)] hover:bg-black/[0.11] hover:text-[var(--o3-ink)] dark:bg-white/[0.12]"
            >
              清除
            </button>
          </div>
        </div>
      )}

      <div
        className={cn('relative flex flex-col', expanded ? 'gap-2' : 'pb-6')}
        onClick={() => {
          if (!expanded) setExpanded(true)
        }}
      >
        {items.map((item, idx) => {
          const isBack = !expanded && idx > 0
          const Icon = item.tone === 'green' ? CheckCircle2 : item.tone === 'orange' ? Calendar : Bell
          const toneBg =
            item.tone === 'green'
              ? 'bg-[#34C759]/14 text-[#1E8E3E] dark:text-[#6EE78E]'
              : item.tone === 'orange'
                ? 'bg-[#FF9500]/14 text-[#C96C00] dark:text-[#FFC466]'
                : 'bg-[#007AFF]/14 text-[#007AFF] dark:text-[#64B5FF]'
          return (
            <div
              key={item.id}
              className={cn(
                'transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1.15,0.36,1)]',
                !expanded && idx === 0 && 'relative z-30 cursor-pointer',
                isBack && 'pointer-events-none absolute inset-x-0 top-0',
              )}
              style={
                !expanded
                  ? {
                      transform: `translateY(${idx * 10}px) scale(${1 - idx * 0.045})`,
                      opacity: Math.max(0.45, 1 - idx * 0.24),
                      zIndex: 30 - idx,
                    }
                  : undefined
              }
            >
              <GlassCard
                preset="popover"
                forceMaterial
                radius={18}
                className="bg-white/90 px-3.5 py-2.5 dark:bg-[#23252B]/92"
              >
                <div className="flex items-start gap-2.5">
                  <span className={cn('mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full', toneBg)}>
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12px] font-semibold text-[var(--o3-ink)]">{item.title}</span>
                      <span className="shrink-0 text-[10px] text-[var(--o3-ink-muted)]">{item.time}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--o3-ink-muted)]">{item.body}</p>
                  </div>
                  {expanded && (
                    <button
                      type="button"
                      aria-label="忽略"
                      onClick={(e) => {
                        e.stopPropagation()
                        setItems((prev) => prev.filter((x) => x.id !== item.id))
                      }}
                      className="cursor-pointer rounded-full p-1 text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
                    >
                      <X className="size-3" />
                    </button>
                  )}
                </div>
              </GlassCard>
            </div>
          )
        })}
      </div>
    </div>
  )
}
