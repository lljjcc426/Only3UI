import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/cn'

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

/**
 * GlassCalendarWidget — compact macOS Liquid Glass monthly calendar with spring selection
 * pill, today indicator ring, and system-color event dots.
 */
export function GlassCalendarWidget({
  className,
  eventDays = [5, 11, 15, 20, 24],
}: {
  className?: string
  eventDays?: number[]
}) {
  const today = new Date()
  const [cursor, setCursor] = useState({ year: today.getFullYear(), month: today.getMonth() })
  const [selected, setSelected] = useState(today.getDate())

  const firstWeekday = new Date(cursor.year, cursor.month, 1).getDay()
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate()
  const isCurrentMonth = cursor.year === today.getFullYear() && cursor.month === today.getMonth()

  const shiftMonth = (delta: number) => {
    const d = new Date(cursor.year, cursor.month + delta, 1)
    setCursor({ year: d.getFullYear(), month: d.getMonth() })
  }

  return (
    <GlassCard preset="card" forceMaterial radius={24} className={cn('w-full max-w-[296px] p-4', className)}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[14px] font-semibold tracking-[-0.015em] text-[var(--o3-ink)] tabular-nums">
            {cursor.year} 年 {cursor.month + 1} 月
          </h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="上一月"
              onClick={() => shiftMonth(-1)}
              className="flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="下一月"
              onClick={() => shiftMonth(1)}
              className="flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 text-center text-[10.5px] font-medium text-[var(--o3-ink-muted)]">
          {WEEKDAYS.map((w) => (
            <span key={w} className="py-1">
              {w}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center text-[12px] tabular-nums">
          {Array.from({ length: firstWeekday }, (_, i) => (
            <span key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1
            const isSelected = day === selected
            const isToday = isCurrentMonth && day === today.getDate()
            const hasEvent = eventDays.includes(day)
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelected(day)}
                className={cn(
                  'relative mx-auto flex size-8 cursor-pointer flex-col items-center justify-center rounded-full font-medium transition-all duration-150',
                  isSelected
                    ? 'bg-[#007AFF] font-semibold text-white shadow-[0_2px_8px_rgba(0,122,255,0.32)] dark:bg-[#0A84FF]'
                    : isToday
                      ? 'ring-1 ring-[#007AFF] text-[#007AFF] dark:ring-[#0A84FF] dark:text-[#64B5FF]'
                      : 'text-[var(--o3-ink)] hover:bg-black/[0.06] dark:hover:bg-white/[0.1]',
                )}
              >
                <span>{day}</span>
                {hasEvent && (
                  <span
                    className={cn(
                      'absolute bottom-1 size-1 rounded-full',
                      isSelected ? 'bg-white' : 'bg-[#FF9500]',
                    )}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </GlassCard>
  )
}
