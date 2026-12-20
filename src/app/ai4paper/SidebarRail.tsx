import { useMemo, useState } from 'react'
import {
  Archive,
  BookOpen,
  ChevronRight,
  FileText,
  Folder as FolderIcon,
  FolderPlus,
  GitBranch,
  Library,
  MessageSquare,
  MoreHorizontal,
  Pin,
  Plus,
  RotateCcw,
  Settings,
  SquarePen,
  Star,
} from 'lucide-react'
import {
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassMenu,
  GlassSearchInput,
  GlassShortcut,
  Only3Mark,
  type GlassMenuEntry,
} from '@/components'
import type { ConversationItem, Folder, PaperItem, ShelfView } from './types'
import { cn } from '@/lib/cn'

export interface SidebarRailProps {
  papers: PaperItem[]
  folders: Folder[]
  conversations: ConversationItem[]
  activeChatId: string
  activeShelf: ShelfView | null
  hasOpenedPaper: boolean
  codexLoggedIn: boolean
  onSelectChat: (id: string) => void
  onNewChat: (projectId?: string | null) => void
  onSelectShelf: (shelf: ShelfView | null) => void
  onOpenPaper: (paper: PaperItem) => void
  onOpenSettings: () => void
  onCreateFolder: () => void
  onChatAction: (chat: ConversationItem, action: 'archive' | 'pin' | 'unread' | 'fork' | 'rename' | 'delete' | 'cite') => void
}

export function SidebarRail({
  papers,
  folders,
  conversations,
  activeChatId,
  activeShelf,
  codexLoggedIn,
  onSelectChat,
  onNewChat,
  onSelectShelf,
  onOpenPaper,
  onOpenSettings,
  onCreateFolder,
  onChatAction,
}: SidebarRailProps) {
  const [archivedMode, setArchivedMode] = useState(false)
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['paper-uad', 'paper-par', 'paper-example']))

  const visiblePapers = papers.filter((p) => !p.archived)
  const q = query.trim().toLowerCase()

  const grouped = useMemo(() => {
    const filtered = conversations
      .filter((c) => {
        if (archivedMode) return Boolean(c.archived)
        if (c.archived && !q) return false
        return true
      })
      .sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1
        return a.updatedAt < b.updatedAt ? 1 : -1
      })
    const map = new Map<string | null, ConversationItem[]>()
    for (const c of filtered) {
      const list = map.get(c.projectId) ?? []
      list.push(c)
      map.set(c.projectId, list)
    }
    return map
  }, [conversations, archivedMode, q])

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const chatMenuEntries = (item: ConversationItem): GlassMenuEntry[] => [
    { id: 'archive', label: item.archived ? '取消归档' : '归档', icon: <Archive />, onSelect: () => onChatAction(item, 'archive') },
    { id: 'pin', label: item.pinned ? '取消置顶' : '置顶', icon: <Pin />, onSelect: () => onChatAction(item, 'pin') },
    { id: 'unread', label: item.unread ? '标记已读' : '标记未读', icon: <MessageSquare />, onSelect: () => onChatAction(item, 'unread') },
    { type: 'separator', id: 's1' },
    { id: 'fork', label: '分叉', icon: <GitBranch />, disabled: item.messages.length === 0, onSelect: () => onChatAction(item, 'fork') },
    { id: 'cite', label: '引用到当前对话', disabled: item.id === activeChatId || item.messages.length === 0, onSelect: () => onChatAction(item, 'cite') },
    { id: 'rename', label: '重命名', onSelect: () => onChatAction(item, 'rename') },
    { type: 'separator', id: 's2' },
    { id: 'delete', label: '删除对话', destructive: true, onSelect: () => onChatAction(item, 'delete') },
  ]

  const isNewChatActive = activeShelf === null && conversations.find((c) => c.id === activeChatId)?.messages.length === 0

  return (
    <GlassCard preset="chrome" radius={20} blur={16} tint={0.62} className="h-full w-full overflow-hidden" contentClassName="flex min-h-0 flex-col">
      {/* Brand header (room for traffic lights handled by parent chrome bar) */}
      <div className="flex items-center gap-2 px-4 pt-3.5 pb-2.5">
        <Only3Mark size={24} className="shrink-0 drop-shadow-[0_2px_6px_rgba(31,95,224,0.28)]" />
        <span className="text-[15.5px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">AI4Paper</span>
        <GlassBadge tone="accent" className="ml-auto px-1.5 py-[1px] text-[10px]">
          Only3
        </GlassBadge>
      </div>

      {/* Primary navigation */}
      <div className="flex flex-col gap-0.5 px-2.5">
        <NavRow
          icon={<SquarePen className="size-3.5" />}
          label="新对话"
          active={isNewChatActive}
          trailing={<GlassShortcut keys="⌘N" />}
          onClick={() => onNewChat(null)}
        />
        <NavRow
          icon={<Library className="size-3.5" />}
          label="我的书库"
          active={activeShelf === 'all'}
          trailing={<span className="text-[11px] text-[var(--o3-ink-muted)] tabular-nums">{visiblePapers.length}</span>}
          onClick={() => onSelectShelf('all')}
        />
        <NavRow
          icon={<Star className="size-3.5" />}
          label="星标论文"
          active={activeShelf === 'starred'}
          onClick={() => onSelectShelf('starred')}
        />
      </div>

      {/* Scrollable projects & folders */}
      <div
        className="o3-scroll mt-2 flex-1 overflow-y-auto px-2.5 pb-4"
        style={{
          maskImage: 'linear-gradient(to bottom, black 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 92%, transparent 100%)',
        }}
      >
        <div className="flex items-center justify-between px-2 pt-2 pb-1 text-[11px] font-semibold text-[var(--o3-ink-muted)]">
          <span>文件夹</span>
          <button
            type="button"
            onClick={onCreateFolder}
            aria-label="新建文件夹"
            className="cursor-pointer rounded-md p-0.5 hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.09]"
          >
            <FolderPlus className="size-3.5" />
          </button>
        </div>
        <div className="flex flex-col gap-0.5">
          {folders.map((folder) => {
            const count = visiblePapers.filter((p) => p.folderId === folder.id).length
            return (
              <NavRow
                key={folder.id}
                icon={<FolderIcon className="size-3.5" />}
                label={folder.name}
                active={activeShelf === folder.id}
                trailing={<span className="text-[11px] text-[var(--o3-ink-muted)] tabular-nums">{count}</span>}
                onClick={() => onSelectShelf(folder.id)}
              />
            )
          })}
        </div>

        {/* Projects header + archive switch */}
        <div className="mt-3 mb-2 flex items-center justify-between px-2 text-[11px] font-semibold text-[var(--o3-ink-muted)]">
          <span>{archivedMode ? '已归档会话' : '论文项目'}</span>
          <button
            type="button"
            title={archivedMode ? '返回论文项目' : '查看已归档会话'}
            aria-label={archivedMode ? '返回论文项目' : '查看已归档会话'}
            onClick={() => {
              setArchivedMode((v) => !v)
              setQuery('')
            }}
            className={cn(
              'inline-flex size-5 cursor-pointer items-center justify-center rounded-md hover:bg-black/[0.07] dark:hover:bg-white/[0.1]',
              archivedMode && 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]',
            )}
          >
            {archivedMode ? <RotateCcw className="size-3" /> : <Archive className="size-3" />}
          </button>
        </div>

        <GlassSearchInput
          optical={false}
          size="sm"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          placeholder="搜索论文或对话"
          aria-label="搜索论文或对话"
          wrapperClassName="mb-2"
        />

        <div className="flex flex-col gap-1">
          {visiblePapers.map((paper) => {
            const threads = (grouped.get(paper.id) ?? []).filter(
              (t) =>
                !q ||
                paper.title.toLowerCase().includes(q) ||
                paper.shortTitle.toLowerCase().includes(q) ||
                t.title.toLowerCase().includes(q),
            )
            if (archivedMode && threads.length === 0) return null
            if (!archivedMode && q && threads.length === 0 && !paper.title.toLowerCase().includes(q)) return null
            const isOpen = expanded.has(paper.id) || Boolean(q) || archivedMode
            const isCurrentProject = activeShelf === null && conversations.find((c) => c.id === activeChatId)?.projectId === paper.id
            return (
              <div key={paper.id} className="flex flex-col">
                <div className="group flex items-center gap-0.5 rounded-[10px] pr-1 hover:bg-black/[0.045] dark:hover:bg-white/[0.06]">
                  <button
                    type="button"
                    aria-label={isOpen ? '收起' : '展开'}
                    onClick={() => toggleExpand(paper.id)}
                    className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--o3-ink-muted)]"
                  >
                    <ChevronRight className={cn('size-3 transition-transform duration-150', isOpen && 'rotate-90')} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!expanded.has(paper.id)) toggleExpand(paper.id)
                      onOpenPaper(paper)
                    }}
                    className={cn(
                      'flex h-7 min-w-0 flex-1 cursor-pointer items-center gap-1.5 text-left text-[12.5px]',
                      isCurrentProject ? 'font-semibold text-[var(--o3-accent)]' : 'font-medium text-[var(--o3-ink)]',
                    )}
                    title={paper.title}
                  >
                    <FileText className="size-3.5 shrink-0 opacity-75" />
                    <span className="truncate">{paper.shortTitle}</span>
                    {threads.length > 0 && (
                      <span className="ml-auto text-[10.5px] font-normal text-[var(--o3-ink-subtle)] tabular-nums">
                        {threads.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label={`在 ${paper.shortTitle} 下新建对话`}
                    title="在此论文下新建对话  ⇧⌘N"
                    onClick={() => onNewChat(paper.id)}
                    className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--o3-ink-muted)] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/[0.08] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.12]"
                  >
                    <Plus className="size-3" />
                  </button>
                </div>

                {isOpen && threads.length > 0 && (
                  <div className="mt-0.5 ml-2.5 flex flex-col gap-0.5 border-l border-black/[0.09] pl-2 dark:border-white/[0.12]">
                    {threads.map((thread) => {
                      const active = activeShelf === null && thread.id === activeChatId
                      const icon = thread.archived ? (
                        <Archive className="size-3" />
                      ) : thread.pinned ? (
                        <Pin className="size-3" />
                      ) : thread.branchedFrom ? (
                        <GitBranch className="size-3" />
                      ) : (
                        <MessageSquare className="size-3" />
                      )
                      return (
                        <div key={thread.id} className="group/item relative flex items-center">
                          <button
                            type="button"
                            onClick={() => onSelectChat(thread.id)}
                            className={cn(
                              'flex h-[28px] w-full min-w-0 cursor-pointer items-center gap-1.5 rounded-[9px] px-2 pr-6 text-left text-[12px] transition-colors',
                              active
                                ? 'bg-[var(--o3-accent-soft)] font-medium text-[var(--o3-accent)]'
                                : 'text-[var(--o3-ink-muted)] hover:bg-black/[0.045] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.06]',
                            )}
                          >
                            <span className="shrink-0 opacity-85">{icon}</span>
                            <span className="min-w-0 flex-1 truncate">{thread.title}</span>
                            {thread.unread && <span className="size-1.5 shrink-0 rounded-full bg-[var(--o3-accent)]" />}
                          </button>
                          <div className="absolute right-0.5 opacity-0 transition-opacity group-hover/item:opacity-100 focus-within:opacity-100">
                            <GlassMenu
                              align="start"
                              width={182}
                              items={chatMenuEntries(thread)}
                              trigger={(_open, toggle) => (
                                <button
                                  type="button"
                                  aria-label="会话操作"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    toggle()
                                  }}
                                  className="inline-flex size-5 cursor-pointer items-center justify-center rounded-md text-[var(--o3-ink-muted)] hover:bg-black/[0.08] dark:hover:bg-white/[0.12]"
                                >
                                  <MoreHorizontal className="size-3" />
                                </button>
                              )}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
          {archivedMode && Array.from(grouped.values()).flat().length === 0 && (
            <div className="px-2 py-4 text-center text-[11.5px] text-[var(--o3-ink-subtle)]">暂无已归档会话</div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mx-3 mt-1 border-t border-[var(--o3-hairline)]" />
      <div className="flex flex-col gap-0.5 p-2.5">
        <NavRow
          icon={<BookOpen className="size-3.5" />}
          label="阅读示例"
          active={false}
          onClick={() => {
            const ex = papers.find((p) => p.isExample)
            if (ex) onOpenPaper(ex)
          }}
        />
        <GlassButton
          variant="ghost"
          size="sm"
          optical={false}
          onClick={onOpenSettings}
          className="w-full justify-start rounded-[10px] px-2.5 font-normal"
        >
          <Settings className="size-3.5 text-[var(--o3-ink-muted)]" />
          <span className="flex-1 text-left text-[12.5px]">模型设置</span>
          <span
            title={codexLoggedIn ? 'ChatGPT Codex 已连接' : '未连接模型'}
            className={cn(
              'size-2 rounded-full',
              codexLoggedIn ? 'bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]' : 'bg-amber-500',
            )}
          />
          <ChevronRight className="size-3 text-[var(--o3-ink-subtle)]" />
        </GlassButton>
      </div>
    </GlassCard>
  )
}

function NavRow({
  icon,
  label,
  active,
  trailing,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  active: boolean
  trailing?: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-[31px] w-full cursor-pointer items-center gap-2 rounded-[10px] px-2.5 text-left text-[12.5px] transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)]',
        active
          ? 'bg-[var(--o3-accent-soft)] font-semibold text-[var(--o3-accent)]'
          : 'font-normal text-[var(--o3-ink)] hover:bg-black/[0.045] dark:hover:bg-white/[0.06]',
      )}
    >
      <span className={cn('shrink-0', active ? 'text-[var(--o3-accent)]' : 'text-[var(--o3-ink-muted)]')}>{icon}</span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {trailing}
    </button>
  )
}
