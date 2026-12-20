import { useState, type DragEvent } from 'react'
import {
  ArrowUp,
  AtSign,
  ChevronDown,
  FileText,
  Globe,
  Plus,
  Square,
  X,
} from 'lucide-react'
import {
  GlassBadge,
  GlassCard,
  GlassContextRing,
  GlassMenu,
  GlassPopover,
  GlassSearchInput,
  type GlassMenuEntry,
} from '@/components'
import { EFFORT_LABELS } from '@/data/mockPapers'
import { MathInline } from './MathText'
import type { ConversationItem, ModelOption, PaperItem, QuoteItem } from './types'
import { cn } from '@/lib/cn'

export interface ComposerBarProps {
  draft: string
  onDraftChange: (text: string) => void
  attachments: PaperItem[]
  allPapers: PaperItem[]
  quotes: QuoteItem[]
  relatedChats: ConversationItem[]
  allChats: ConversationItem[]
  currentChatId: string
  selectedModel: ModelOption
  allModels: ModelOption[]
  effort: ModelOption['defaultEffort']
  onSelectModel: (id: string) => void
  onSelectEffort: (effort: ModelOption['defaultEffort']) => void
  webMode: 'auto' | 'on' | 'off'
  onCycleWebMode: () => void
  usedTokens: number
  usingExtendedWindow: boolean
  onToggleExtendedWindow: (ext: boolean) => void
  omittedTurns: number
  sending: boolean
  onSend: () => void
  onStop: () => void
  onRemoveAttachment: (paperId: string) => void
  onAttachPaper: (paperId: string) => void
  onOpenPaper: (paper: PaperItem) => void
  onRemoveQuote: (quoteId: string) => void
  onAddRelatedChat: (chatId: string) => void
  onRemoveRelatedChat: (chatId: string) => void
  onOpenLibrary: () => void
  onOpenSettings: () => void
  onDropEquation: (payload: string) => void
}

export function ComposerBar({
  draft,
  onDraftChange,
  attachments,
  allPapers,
  quotes,
  relatedChats,
  allChats,
  currentChatId,
  selectedModel,
  allModels,
  effort,
  onSelectModel,
  onSelectEffort,
  webMode,
  onCycleWebMode,
  usedTokens,
  usingExtendedWindow,
  onToggleExtendedWindow,
  omittedTurns,
  sending,
  onSend,
  onStop,
  onRemoveAttachment,
  onAttachPaper,
  onOpenPaper,
  onRemoveQuote,
  onAddRelatedChat,
  onRemoveRelatedChat,
  onOpenLibrary,
  onOpenSettings,
  onDropEquation,
}: ComposerBarProps) {
  const [focused, setFocused] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [chatPickerOpen, setChatPickerOpen] = useState(false)
  const [chatSearch, setChatSearch] = useState('')

  const canSend = draft.trim().length > 0 || quotes.length > 0 || attachments.length > 0

  const addMenuEntries: GlassMenuEntry[] = [
    { id: 'lib', label: '从书库选择论文…', onSelect: onOpenLibrary },
    { type: 'separator', id: 's-add' },
    { type: 'label', id: 'l-add', text: '快速附加论文' },
    ...allPapers
      .filter((p) => !p.archived && !attachments.some((a) => a.id === p.id))
      .map((p) => ({
        id: `attach-${p.id}`,
        label: p.shortTitle,
        hint: `${p.pageCount} 页`,
        icon: <FileText />,
        onSelect: () => onAttachPaper(p.id),
      })),
  ]

  const modelMenuEntries: GlassMenuEntry[] = [
    { type: 'label', id: 'm-lbl', text: '模型选择' },
    ...allModels.map((m) => ({
      id: m.id,
      label: m.name,
      hint: m.provider,
      checked: m.id === selectedModel.id,
      onSelect: () => onSelectModel(m.id),
    })),
    { type: 'separator', id: 'm-sep' },
    { id: 'm-cfg', label: '模型设置…', shortcut: '⌘,', onSelect: onOpenSettings },
  ]

  const effortMenuEntries: GlassMenuEntry[] = [
    { type: 'label', id: 'e-lbl', text: '推理强度' },
    ...selectedModel.efforts.map((lv) => ({
      id: lv,
      label: EFFORT_LABELS[lv] + (lv === selectedModel.defaultEffort ? '（默认）' : ''),
      hint: lv === 'low' ? '优先快速回答' : '按需联网查证',
      checked: lv === effort,
      onSelect: () => onSelectEffort(lv),
    })),
  ]

  const candidateChats = allChats.filter(
    (c) =>
      c.id !== currentChatId &&
      c.messages.length > 0 &&
      !relatedChats.some((r) => r.id === c.id) &&
      c.title.toLowerCase().includes(chatSearch.trim().toLowerCase()),
  )

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const eqData = e.dataTransfer.getData('application/x-only3-quote')
    if (eqData) onDropEquation(eqData)
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className="mx-auto w-full max-w-[740px]"
    >
      <GlassCard
        preset="chrome"
        radius={24}
        blur={16}
        tint={0.72}
        className={cn(
          'p-3 transition-[box-shadow,border-color] duration-200',
          focused && 'ring-2 ring-[var(--o3-accent)]/38',
          dragOver && 'ring-2 ring-dashed ring-[var(--o3-accent)]',
        )}
      >
        <div className="flex flex-col gap-2">
          {/* @Session Recall Chips */}
          {relatedChats.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {relatedChats.map((chat) => (
                <GlassBadge key={chat.id} tone="accent" icon={<AtSign />} className="pr-1">
                  <span className="max-w-[160px] truncate">{chat.title}</span>
                  <button
                    type="button"
                    aria-label="移除会话引用"
                    onClick={() => onRemoveRelatedChat(chat.id)}
                    className="ml-0.5 cursor-pointer rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/15"
                  >
                    <X className="size-2.5" />
                  </button>
                </GlassBadge>
              ))}
            </div>
          )}

          {/* Attached Paper Cards */}
          {attachments.length > 0 && (
            <div className="o3-scroll flex gap-2 overflow-x-auto pb-0.5">
              {attachments.map((paper, idx) => (
                <div
                  key={paper.id}
                  className="flex max-w-[230px] shrink-0 items-center gap-1 rounded-[12px] border border-[var(--o3-accent-border)] bg-[var(--o3-accent-soft)] py-1.5 pr-1 pl-2"
                >
                  <button
                    type="button"
                    onClick={() => onOpenPaper(paper)}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-red-500/12 text-red-600 dark:text-red-400">
                      <FileText className="size-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-medium text-[var(--o3-ink)]">{paper.shortTitle}</div>
                      <div className="text-[10.5px] text-[var(--o3-ink-muted)]">
                        {attachments.length > 1 ? `P${idx + 1}` : paper.isExample ? '示例' : 'PDF'} · {paper.pageCount} 页 · 节选
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label="移除附件，保留阅读窗口"
                    onClick={() => onRemoveAttachment(paper.id)}
                    className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/10 hover:text-[var(--o3-ink)] dark:hover:bg-white/15"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Dropped / Selected Quote Cards */}
          {quotes.length > 0 && (
            <div className="o3-scroll flex max-h-[128px] flex-col gap-1.5 overflow-y-auto">
              {quotes.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center gap-2 rounded-[12px] border border-[var(--o3-accent-border)] bg-[var(--o3-accent-soft)]/70 py-1.5 pr-1.5 pl-2.5"
                >
                  <span className="h-7 w-[3px] shrink-0 rounded-full bg-[var(--o3-accent)]" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-medium">
                      <span className="text-[var(--o3-accent)]">第 {q.page} 页</span>
                      {q.equationNumber && <span className="text-[var(--o3-accent)]">公式 ({q.equationNumber})</span>}
                      {q.isTranslation && <span className="text-[var(--o3-ink-muted)]">译文</span>}
                      <span className="truncate text-[var(--o3-ink-muted)]">{q.paperTitle}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[12px] text-[var(--o3-ink)]">
                      {q.selectedSymbol ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="rounded-md bg-[var(--o3-accent-soft)] px-1.5 py-0.5 font-serif text-[13.5px] italic font-semibold text-[var(--o3-accent)]">
                            {q.selectedSymbol}
                          </span>
                          <span className="text-[11px] text-[var(--o3-ink-muted)]">已附完整公式与符号上下文</span>
                        </span>
                      ) : q.equationLatex ? (
                        <MathInline latex={q.equationLatex} className="text-[11.5px]" />
                      ) : (
                        q.text
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="移除引用"
                    onClick={() => onRemoveQuote(q.id)}
                    className="inline-flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-500 hover:bg-black/10 hover:text-[var(--o3-ink)] dark:text-slate-300/80 dark:hover:bg-white/15 dark:hover:text-white"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Auto-growing input */}
          <textarea
            rows={2}
            value={draft}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => onDraftChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                if (canSend && !sending) onSend()
              }
            }}
            placeholder={
              dragOver
                ? '松开鼠标，将公式或选段添加到对话…'
                : quotes.length > 0
                  ? '针对引用内容提问…'
                  : attachments.length > 0
                    ? '针对论文提问，或从右侧拖入公式与符号…'
                    : '输入问题或从书库添加论文…'
            }
            aria-label="输入问题"
            className="w-full resize-none bg-transparent px-1 py-0.5 text-[14px] leading-[1.55] text-[var(--o3-ink)] placeholder:text-[var(--o3-ink-subtle)] outline-none"
          />

          {/* Controls row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <GlassMenu
              side="top"
              align="start"
              width={236}
              items={addMenuEntries}
              trigger={(_open, toggle) => (
                <button
                  type="button"
                  onClick={toggle}
                  aria-label="添加论文"
                  title="添加论文"
                  className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full bg-black/[0.06] text-[var(--o3-ink)] hover:bg-black/[0.1] dark:bg-white/[0.1] dark:hover:bg-white/[0.16]"
                >
                  <Plus className="size-4" />
                </button>
              )}
            />

            <GlassMenu
              side="top"
              align="start"
              width={220}
              items={modelMenuEntries}
              trigger={(_open, toggle) => (
                <button
                  type="button"
                  onClick={toggle}
                  className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[12px] font-medium text-[var(--o3-ink-muted)] hover:bg-black/[0.05] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.08]"
                >
                  <span>{selectedModel.name}</span>
                  <ChevronDown className="size-3 opacity-70" />
                </button>
              )}
            />

            <GlassMenu
              side="top"
              align="start"
              width={210}
              items={effortMenuEntries}
              trigger={(_open, toggle) => (
                <button
                  type="button"
                  onClick={toggle}
                  className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[12px] font-medium text-[var(--o3-ink-muted)] hover:bg-black/[0.05] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.08]"
                >
                  <span>{EFFORT_LABELS[effort]}</span>
                  <ChevronDown className="size-3 opacity-70" />
                </button>
              )}
            />

            <button
              type="button"
              onClick={onCycleWebMode}
              title={`联网策略：${webMode === 'auto' ? '由模型按需决定' : webMode === 'on' ? '本轮允许联网' : '本轮离线'}`}
              className={cn(
                'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[11.5px] font-medium transition-colors',
                webMode === 'on'
                  ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]'
                  : webMode === 'off'
                    ? 'bg-black/[0.04] text-[var(--o3-ink-subtle)] dark:bg-white/[0.06]'
                    : 'text-[var(--o3-ink-muted)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]',
              )}
            >
              <Globe className="size-3.5" />
              <span>{webMode === 'auto' ? '自动联网' : webMode === 'on' ? '联网' : '离线'}</span>
            </button>

            <div className="ml-auto flex items-center gap-1">
              <GlassPopover
                open={chatPickerOpen}
                onOpenChange={setChatPickerOpen}
                side="top"
                align="end"
                width={290}
                trigger={
                  <button
                    type="button"
                    onClick={() => setChatPickerOpen((v) => !v)}
                    aria-label="引用其他会话"
                    title="引用其他会话（包括已归档）"
                    className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
                  >
                    <AtSign className="size-3.5" />
                  </button>
                }
              >
                <div className="flex flex-col gap-2">
                  <GlassSearchInput
                    optical={false}
                    size="sm"
                    value={chatSearch}
                    onChange={(e) => setChatSearch(e.target.value)}
                    onClear={() => setChatSearch('')}
                    placeholder="搜索会话，包括已归档"
                  />
                  <div className="o3-scroll flex max-h-[180px] flex-col gap-0.5 overflow-y-auto">
                    {candidateChats.length === 0 ? (
                      <div className="py-3 text-center text-[11.5px] text-[var(--o3-ink-subtle)]">没有可引用的会话</div>
                    ) : (
                      candidateChats.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            onAddRelatedChat(c.id)
                            setChatPickerOpen(false)
                          }}
                          className="flex w-full cursor-pointer flex-col rounded-[10px] px-2.5 py-1.5 text-left hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                        >
                          <span className="truncate text-[12px] font-medium text-[var(--o3-ink)]">
                            {c.archived ? '已归档 · ' : ''}
                            {c.title}
                          </span>
                          <span className="text-[10.5px] text-[var(--o3-ink-muted)]">{c.updatedAt}</span>
                        </button>
                      ))
                    )}
                  </div>
                  <p className="m-0 text-[10.5px] text-[var(--o3-ink-subtle)]">仅本轮允许模型读取所选会话的消息和引文。</p>
                </div>
              </GlassPopover>

              <GlassContextRing
                usedTokens={usedTokens}
                capacityTokens={selectedModel.baseWindow}
                extendedCapacity={selectedModel.extendedWindow}
                usingExtended={usingExtendedWindow}
                onToggleExtended={onToggleExtendedWindow}
                omittedTurns={omittedTurns}
              />

              <button
                type="button"
                disabled={!canSend && !sending}
                onClick={() => (sending ? onStop() : onSend())}
                aria-label={sending ? '停止生成' : '发送'}
                title={sending ? '停止生成' : '发送 ↩  换行 ⇧↩'}
                className={cn(
                  'inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-white transition-all outline-none',
                  'focus-visible:ring-2 focus-visible:ring-[var(--o3-accent)] focus-visible:ring-offset-2',
                  canSend || sending
                    ? 'bg-[#007AFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_14px_rgba(0,122,255,0.32)] hover:bg-[#0066D6] dark:bg-[#0A84FF] active:scale-95'
                    : 'cursor-not-allowed bg-black/20 dark:bg-white/20',
                )}
              >
                {sending ? <Square className="size-3 fill-current" /> : <ArrowUp className="size-4 stroke-[2.3]" />}
              </button>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
