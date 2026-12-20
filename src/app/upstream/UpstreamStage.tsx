import { Check, Copy } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export type UpstreamSource = 'bilalgursen' | 'samasante' | 'rdev'

const SOURCE_META: Record<UpstreamSource, { label: string; repo: string; colorClass: string }> = {
  bilalgursen: {
    label: 'bilalgursen/liquid-glass',
    repo: 'https://github.com/bilalgursen/liquid-glass',
    colorClass: 'bg-[#007AFF]/10 text-[#007AFF] dark:bg-[#0A84FF]/15 dark:text-[#64B5FF]',
  },
  samasante: {
    label: 'samasante/liquid-glass',
    repo: 'https://github.com/samasante/liquid-glass',
    colorClass: 'bg-[#34C759]/12 text-[#1E8E3E] dark:bg-[#30D158]/16 dark:text-[#6EE78E]',
  },
  rdev: {
    label: 'rdev/liquid-glass-react',
    repo: 'https://github.com/rdev/liquid-glass-react',
    colorClass: 'bg-[#FF9500]/12 text-[#C96C00] dark:bg-[#FF9F0A]/16 dark:text-[#FFC466]',
  },
}

/** 1 around the center of the grid, falling to 0 at the edge (matches liquidglass.onemorethink.dev). */
function fadeAt(col: number, row: number, cols: number, rows: number) {
  const distance = Math.hypot((col - (cols - 1) / 2) / (cols / 2), (row - (rows - 1) / 2) / (rows / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

export function FineGrid({ cols = 13, rows = 7, offsetY = 0 }: { cols?: number; rows?: number; offsetY?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2"
      style={{
        top: offsetY ? `calc(50% + ${offsetY}px)` : '50%',
        gridTemplateColumns: `repeat(${cols}, 40px)`,
      }}
    >
      {Array.from({ length: cols * rows }, (_, i) => (
        <span
          key={i}
          className="relative size-10"
          style={{ opacity: fadeAt(i % cols, Math.floor(i / cols), cols, rows) }}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-black/[0.09] dark:bg-white/[0.11]" />
          <span className="absolute inset-y-0 left-0 w-px bg-black/[0.09] dark:bg-white/[0.11]" />
        </span>
      ))}
    </div>
  )
}

export function UpstreamCard({
  source,
  verb,
  name,
  description,
  importSnippet,
  span = 1,
  stageClassName = '',
  children,
}: {
  source: UpstreamSource
  verb: string
  name: string
  description: string
  importSnippet: string
  span?: 1 | 2
  stageClassName?: string
  children: ReactNode
}) {
  const [copied, setCopied] = useState(false)
  const meta = SOURCE_META[source]

  const copyImport = () => {
    navigator.clipboard?.writeText(importSnippet).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section
      className={`flex flex-col overflow-hidden rounded-[22px] border border-[var(--o3-hairline)]/80 bg-[var(--o3-paper)] shadow-[0_1px_3px_rgba(0,0,0,0.03)] ${
        span === 2 ? 'lg:col-span-2' : ''
      }`}
    >
      <div
        className={`relative isolate flex min-h-[270px] flex-1 items-center justify-center overflow-hidden bg-[#F5F5F7] px-6 py-8 dark:bg-[#141416] ${stageClassName}`}
      >
        {children}
      </div>

      <footer className="flex flex-col gap-2 border-t border-[var(--o3-hairline)]/70 bg-[var(--o3-paper)] px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${meta.colorClass}`}>
              {meta.label}
            </span>
            <span className="shrink-0 rounded-full bg-black/[0.05] px-2 py-0.5 text-[10.5px] font-medium text-[var(--o3-ink-muted)] dark:bg-white/[0.08]">
              {verb}
            </span>
            <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--o3-ink)]">{name}</h3>
          </div>

          <button
            type="button"
            onClick={copyImport}
            className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--o3-hairline)] bg-black/[0.02] px-2.5 text-[11px] font-medium whitespace-nowrap text-[var(--o3-ink-muted)] transition-colors hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:bg-white/[0.04] dark:hover:bg-white/[0.09]"
            title={importSnippet}
          >
            {copied ? <Check className="size-3 text-[#34C759]" /> : <Copy className="size-3" />}
            {copied ? '已复制导入' : '复制导入'}
          </button>
        </div>
        <p className="text-[12.5px] leading-relaxed text-[var(--o3-ink-muted)]">{description}</p>
        <code className="truncate font-mono text-[11px] text-[var(--o3-ink-muted)]/80">{importSnippet}</code>
      </footer>
    </section>
  )
}
