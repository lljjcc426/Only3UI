import { useMemo, useState } from 'react'
import {
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  FileText,
  Folder as FolderIcon,
  Languages,
  LayoutGrid,
  List,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react'
import {
  GlassBadge,
  GlassButton,
  GlassCounter,
  GlassMenu,
  GlassSearchInput,
  GlassSegments,
} from '@/components'
import type { Folder, PaperItem, ReaderMode, ShelfView } from './types'
import { cn } from '@/lib/cn'

export interface LibrarySheetProps {
  shelf: ShelfView
  papers: PaperItem[]
  folders: Folder[]
  onBack: () => void
  onOpenEdition: (paper: PaperItem, mode: ReaderMode) => void
  onToggleStar: (paperId: string) => void
  onAttachPaper: (paperId: string) => void
  onImportDemo: () => void
}

export function LibrarySheet({
  shelf,
  papers,
  folders,
  onBack,
  onOpenEdition,
  onToggleStar,
  onAttachPaper,
  onImportDemo,
}: LibrarySheetProps) {
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid')
  const [sortBy, setSortBy] = useState<'added' | 'title' | 'pages'>('added')

  const shelfTitle =
    shelf === 'all'
      ? '我的书库'
      : shelf === 'starred'
        ? '星标论文'
        : shelf === 'archived'
          ? '已归档'
          : folders.find((f) => f.id === shelf)?.name ?? '文件夹'

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return papers
      .filter((p) => {
        if (shelf === 'archived') return p.archived
        if (p.archived) return false
        if (shelf === 'starred' && !p.starred) return false
        if (shelf !== 'all' && shelf !== 'starred' && p.folderId !== shelf) return false
        if (!q) return true
        return `${p.title} ${p.authors} ${p.filename}`.toLowerCase().includes(q)
      })
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title)
        if (sortBy === 'pages') return b.pageCount - a.pageCount
        return a.addedAt < b.addedAt ? 1 : -1
      })
  }, [papers, shelf, search, sortBy])

  const sortLabel = sortBy === 'added' ? '最近添加' : sortBy === 'title' ? '标题' : '页数'

  return (
    <div className="flex h-full w-full flex-col bg-[var(--o3-paper)]">
      {/* Unified Library Header */}
      <header className="flex h-[54px] shrink-0 items-center gap-2.5 border-b border-[var(--o3-hairline)] px-4">
        <GlassButton variant="clear" size="icon" aria-label="返回对话" title="返回对话" onClick={onBack} className="[&_svg]:-translate-x-[0.5px]">
          <ChevronLeft />
        </GlassButton>
        <div className="min-w-0">
          <h2 className="m-0 truncate text-[14.5px] font-semibold text-[var(--o3-ink)]">{shelfTitle}</h2>
          <div className="flex items-center gap-1 text-[11px] text-[var(--o3-ink-muted)] tabular-nums">
            <GlassCounter value={filtered.length} follow />
            <span>篇论文</span>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <GlassMenu
            align="end"
            width={148}
            items={[
              { id: 'added', label: '最近添加', checked: sortBy === 'added', onSelect: () => setSortBy('added') },
              { id: 'title', label: '标题排序', checked: sortBy === 'title', onSelect: () => setSortBy('title') },
              { id: 'pages', label: '按页数', checked: sortBy === 'pages', onSelect: () => setSortBy('pages') },
            ]}
            trigger={(_open, toggle) => (
              <GlassButton variant="clear" size="sm" icon={<ArrowUpDown />} onClick={toggle}>
                {sortLabel}
              </GlassButton>
            )}
          />
          <GlassSegments
            aria-label="书库视图"
            size="sm"
            value={viewMode}
            onValueChange={setViewMode}
            options={[
              { value: 'list', icon: <List className="size-3.5" />, 'aria-label': '列表视图' },
              { value: 'grid', icon: <LayoutGrid className="size-3.5" />, 'aria-label': '封面视图' },
            ]}
          />
          <GlassSearchInput
            size="sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch('')}
            placeholder="标题、作者或文件名"
            wrapperClassName="w-[190px]"
          />
          <GlassButton variant="prominent" size="sm" icon={<Plus />} onClick={onImportDemo}>
            导入 PDF
          </GlassButton>
        </div>
      </header>

      {/* Content */}
      <div className="o3-scroll flex-1 overflow-y-auto px-5 pt-5 pb-12">
        {filtered.length === 0 ? (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 text-center">
            <FileText className="size-10 text-[var(--o3-accent)] opacity-75" />
            <div className="text-[16px] font-semibold text-[var(--o3-ink)]">没有匹配的论文</div>
            <div className="text-[12.5px] text-[var(--o3-ink-muted)]">换个标题、作者或文件名试试，或者导入新的 PDF。</div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((paper) => {
              const folder = folders.find((f) => f.id === paper.folderId)
              const complete = paper.translatedCount > 0 && paper.translatedCount >= paper.totalBlocks
              return (
                <article
                  key={paper.id}
                  className="group flex flex-col gap-2.5 rounded-[20px] bg-black/[0.03] p-3 transition-all hover:bg-black/[0.045] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:bg-white/[0.035] dark:hover:bg-white/[0.055]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenEdition(paper, 'parallel')}
                    className="relative flex aspect-[4/3] w-full cursor-pointer flex-col items-start justify-between overflow-hidden rounded-[13px] bg-white p-4 text-left shadow-[0_3px_12px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.06] transition-transform duration-200 group-hover:scale-[1.015] dark:bg-[#1e2026] dark:ring-white/[0.08]"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-1.5"
                      style={{ background: paper.accent }}
                    />
                    <div className="flex w-full items-center justify-between text-[10px] font-medium text-[var(--o3-ink-muted)]">
                      <span>{paper.venue}</span>
                      <span>{paper.year}</span>
                    </div>
                    <div className="font-serif text-[14.5px] leading-[1.32] font-semibold text-[var(--o3-ink)] line-clamp-3">
                      {paper.title}
                    </div>
                    <div className="flex w-full flex-col gap-1.5">
                      <div className="h-[2px] w-full rounded bg-black/[0.08] dark:bg-white/[0.08]" />
                      <div className="h-[2px] w-4/5 rounded bg-black/[0.06] dark:bg-white/[0.06]" />
                      <div className="flex items-center justify-between text-[10px] text-[var(--o3-ink-subtle)]">
                        <span>{paper.authors}</span>
                        <span>{paper.pageCount} 页</span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-start justify-between gap-2 px-0.5">
                    <div className="min-w-0">
                      <h3 className="m-0 truncate text-[13.5px] font-semibold text-[var(--o3-ink)]">{paper.shortTitle}</h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--o3-ink-muted)]">
                        {folder && (
                          <span className="inline-flex items-center gap-0.5 text-[var(--o3-accent)]">
                            <FolderIcon className="size-3" />
                            {folder.name}
                          </span>
                        )}
                        <span>读至 {paper.lastPage} / {paper.pageCount} 页</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={paper.starred ? '取消星标' : '添加星标'}
                      onClick={() => onToggleStar(paper.id)}
                      className={cn(
                        'shrink-0 cursor-pointer rounded-full p-1 hover:bg-black/[0.06] dark:hover:bg-white/[0.1]',
                        paper.starred ? 'text-amber-500' : 'text-[var(--o3-ink-subtle)]',
                      )}
                    >
                      <Star className={cn('size-4', paper.starred && 'fill-current')} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 px-0.5">
                    <EditionPill label="PDF" icon={<FileText />} saved onClick={() => onOpenEdition(paper, 'pdf')} />
                    <EditionPill label="AI 重排" icon={<Sparkles />} saved={paper.reflowReady} onClick={() => onOpenEdition(paper, 'original')} />
                    <EditionPill
                      label={complete ? '已译全文' : paper.translatedCount > 0 ? `已译 ${paper.translatedCount}/${paper.totalBlocks}` : 'AI 翻译'}
                      icon={complete ? <CheckCircle2 /> : <Languages />}
                      saved={paper.translatedCount > 0}
                      onClick={() => onOpenEdition(paper, 'parallel')}
                    />
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-[var(--o3-hairline)]">
            {filtered.map((paper) => {
              const complete = paper.translatedCount > 0 && paper.translatedCount >= paper.totalBlocks
              return (
                <div
                  key={paper.id}
                  className="flex items-center gap-3.5 rounded-[12px] px-2.5 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                >
                  <div
                    className="flex h-[58px] w-[44px] shrink-0 flex-col justify-between rounded-[7px] border border-black/[0.08] bg-white p-1.5 shadow-2xs dark:border-white/[0.1] dark:bg-[#1e2026]"
                    style={{ borderTop: `3px solid ${paper.accent}` }}
                  >
                    <div className="h-[2px] w-full bg-black/15 dark:bg-white/20" />
                    <div className="h-[2px] w-3/4 bg-black/10 dark:bg-white/15" />
                    <div className="text-[7px] font-medium text-[var(--o3-ink-subtle)]">{paper.pageCount}p</div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenEdition(paper, 'parallel')}
                        className="cursor-pointer truncate text-left text-[13.5px] font-semibold text-[var(--o3-ink)] hover:text-[var(--o3-accent)]"
                      >
                        {paper.title}
                      </button>
                      {paper.isExample && <GlassBadge tone="teal">示例</GlassBadge>}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--o3-ink-muted)]">
                      {paper.authors} · {paper.venue}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <EditionPill label="PDF" icon={<FileText />} saved onClick={() => onOpenEdition(paper, 'pdf')} />
                      <EditionPill label="AI 重排" icon={<Sparkles />} saved={paper.reflowReady} onClick={() => onOpenEdition(paper, 'original')} />
                      <EditionPill
                        label={complete ? '已译全文' : 'AI 翻译'}
                        icon={complete ? <CheckCircle2 /> : <Languages />}
                        saved={paper.translatedCount > 0}
                        onClick={() => onOpenEdition(paper, 'parallel')}
                      />
                    </div>
                  </div>
                  <GlassButton variant="subtle" size="xs" onClick={() => onAttachPaper(paper.id)}>
                    添加到对话
                  </GlassButton>
                  <button
                    type="button"
                    aria-label="切换星标"
                    onClick={() => onToggleStar(paper.id)}
                    className={cn('cursor-pointer p-1', paper.starred ? 'text-amber-500' : 'text-[var(--o3-ink-subtle)]')}
                  >
                    <Star className={cn('size-4', paper.starred && 'fill-current')} />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function EditionPill({
  label,
  icon,
  saved,
  onClick,
}: {
  label: string
  icon: React.ReactNode
  saved: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-[23px] cursor-pointer items-center gap-1 rounded-full px-2 text-[11px] font-medium transition-colors [&_svg]:size-3',
        saved
          ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)] hover:brightness-95'
          : 'bg-black/[0.05] text-[var(--o3-ink-muted)] hover:bg-black/[0.09] dark:bg-white/[0.08]',
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}
