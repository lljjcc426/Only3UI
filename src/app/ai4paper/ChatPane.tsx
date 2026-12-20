import { useEffect, useRef, useState } from 'react'
import {
  AlignLeft,
  ArrowUpLeft,
  AtSign,
  Check,
  ChevronDown,
  Copy,
  FileText,
  GitBranch,
  Layers,
  Library,
  Loader2,
  MoreHorizontal,
  PanelRightOpen,
  Paperclip,
  SquarePen,
  Target,
} from 'lucide-react'
import {
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassCard,
  GlassMenu,
  Only3Mark,
} from '@/components'
import { RichAnswer, MathInline } from './MathText'
import type { ConversationItem, PaperItem, QuoteItem } from './types'
import { cn } from '@/lib/cn'

export interface ChatPaneProps {
  chat: ConversationItem
  projectPaper: PaperItem | null
  hasOpenedPaper: boolean
  livePending: { status: string; elapsed: number; steps: string[]; partial: string } | null
  composerSlot: React.ReactNode
  onShowReader: () => void
  onNewChat: () => void
  onPickSuggestion: (prompt: string) => void
  onCitationClick: (page: number, paperIndex?: number) => void
  onJumpQuote: (quote: QuoteItem) => void
  onCopyAnswer: (text: string) => void
  onFork: () => void
  onArchive: () => void
  onOpenLibrary: () => void
}

export function ChatPane({
  chat,
  projectPaper,
  hasOpenedPaper,
  livePending,
  composerSlot,
  onShowReader,
  onNewChat,
  onPickSuggestion,
  onCitationClick,
  onJumpQuote,
  onCopyAnswer,
  onFork,
  onArchive,
  onOpenLibrary,
}: ChatPaneProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [chat.messages.length, livePending?.partial])

  return (
    <div className="relative flex h-full min-w-0 flex-1 flex-col">
      {/* Unified quiet top bar */}
      <header className="flex h-[50px] shrink-0 items-center gap-3 px-4">
        <div className="min-w-0 flex-1">
          {projectPaper && (
            <div className="truncate text-[11px] text-[var(--o3-ink-muted)]">{projectPaper.shortTitle}</div>
          )}
          <div className="flex items-center gap-2">
            <h1 className="m-0 truncate text-[14.5px] font-semibold text-[var(--o3-ink)]">
              {chat.archived ? '已归档 · ' : ''}
              {chat.title}
            </h1>
            {chat.branchedFrom && (
              <GlassBadge tone="indigo" icon={<GitBranch />}>
                分叉
              </GlassBadge>
            )}
          </div>
        </div>
        <GlassButtonGroup aria-label="对话操作">
          {!hasOpenedPaper && projectPaper && (
            <GlassButton variant="ghost" size="icon-sm" optical={false} title="显示原文" aria-label="显示原文" onClick={onShowReader}>
              <PanelRightOpen />
            </GlassButton>
          )}
          <GlassMenu
            align="end"
            width={176}
            items={[
              { id: 'fork', label: '分叉对话', icon: <GitBranch />, disabled: chat.messages.length === 0, onSelect: onFork },
              { id: 'archive', label: chat.archived ? '取消归档' : '归档', onSelect: onArchive },
            ]}
            trigger={(_open, toggle) => (
              <GlassButton variant="ghost" size="icon-sm" optical={false} title="更多操作" aria-label="对话操作" onClick={toggle}>
                <MoreHorizontal />
              </GlassButton>
            )}
          />
          <GlassButton
            variant="ghost"
            size="icon-sm"
            optical={false}
            title={projectPaper ? '在此论文下新建对话  ⇧⌘N' : '新对话  ⌘N'}
            aria-label="新对话"
            onClick={onNewChat}
          >
            <SquarePen />
          </GlassButton>
        </GlassButtonGroup>
      </header>

      {/* Scrollable transcript or welcome */}
      <div ref={scrollRef} className="o3-scroll flex-1 overflow-y-auto px-5 pb-4">
        {chat.messages.length === 0 && !livePending ? (
          <WelcomeState
            hasPaper={Boolean(projectPaper)}
            onPickSuggestion={onPickSuggestion}
            onOpenLibrary={onOpenLibrary}
          />
        ) : (
          <div className="mx-auto flex w-full max-w-[710px] flex-col gap-6 pt-3 pb-4">
            {chat.messages.map((msg) =>
              msg.role === 'user' ? (
                  <div key={msg.id} className="flex flex-col items-end gap-1.5">
                    {msg.papers && msg.papers.length > 0 && (
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {msg.papers.map((ref, idx) => (
                          <button
                            key={`${ref.id}-${idx}`}
                            type="button"
                            onClick={() => onCitationClick(ref.page, idx + 1)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-500/22 bg-red-500/[0.07] px-2.5 py-1 text-[11px] font-medium text-[var(--o3-ink)] hover:bg-red-500/[0.12] dark:border-red-400/28 dark:bg-red-500/14 dark:text-slate-100"
                          >
                            <FileText className="size-3 text-red-500 dark:text-red-400" />
                            <span>{ref.title}</span>
                            {ref.excerpt && <span className="text-[var(--o3-ink-muted)]">· 节选</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  {msg.relatedChatIds && msg.relatedChatIds.length > 0 && (
                    <div className="flex items-center gap-1 text-[11px] text-[var(--o3-accent)]">
                      <AtSign className="size-3" />
                      <span>已授权本轮读取关联会话</span>
                    </div>
                  )}
                  {msg.quotes && msg.quotes.length > 0 && (
                    <div className="flex w-full max-w-[520px] flex-col gap-1.5">
                      {msg.quotes.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onJumpQuote(q)}
                          className="flex cursor-pointer items-center gap-2.5 rounded-[13px] border border-[var(--o3-accent-border)] bg-[var(--o3-accent-soft)]/70 px-3 py-2 text-left hover:brightness-97 dark:hover:brightness-110"
                        >
                          <span className="h-7 w-[3px] shrink-0 rounded-full bg-[var(--o3-accent)]" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[var(--o3-accent)]">
                              <span>第 {q.page} 页</span>
                              {q.equationNumber && <span>公式 ({q.equationNumber})</span>}
                              <span className="text-[var(--o3-ink-muted)]">{q.paperTitle}</span>
                            </div>
                            <div className="mt-0.5 text-[12.5px] text-[var(--o3-ink)]">
                              {q.selectedSymbol ? (
                                <span className="font-serif text-[16px] font-medium">{q.selectedSymbol}</span>
                              ) : q.equationLatex ? (
                                <MathInline latex={q.equationLatex} className="text-[12px]" />
                              ) : (
                                q.text
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="max-w-[85%] rounded-[18px] rounded-tr-[6px] bg-[var(--o3-accent-soft)] px-3.5 py-2.5 text-[14.5px] leading-[1.58] text-[var(--o3-ink)]">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <AssistantBubble
                  key={msg.id}
                  model={msg.model ?? 'GPT-5.4'}
                  text={msg.text}
                  activity={msg.activity}
                  onCopy={() => onCopyAnswer(msg.text)}
                  onFork={onFork}
                  onCitationClick={onCitationClick}
                />
              ),
            )}

            {livePending && (
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <Only3Mark size={20} />
                  <span className="text-[12.5px] font-semibold text-[var(--o3-ink)]">GPT-5.4 · 高</span>
                  <span className="ml-auto font-mono text-[11px] text-[var(--o3-ink-muted)] tabular-nums">
                    {livePending.elapsed.toFixed(1)} 秒
                  </span>
                </div>
                <div className="rounded-[14px] border border-[var(--o3-hairline)] bg-black/[0.025] px-3 py-2.5 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2 text-[12px] text-[var(--o3-ink-muted)]">
                    <Loader2 className="size-3.5 animate-spin text-[var(--o3-accent)]" />
                    <span>{livePending.status}</span>
                  </div>
                  <div className="mt-2 flex flex-col gap-1 pl-5 text-[11.5px] text-[var(--o3-ink-subtle)]">
                    {livePending.steps.map((s, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <Check className="size-3 text-emerald-500" />
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {livePending.partial && <RichAnswer text={livePending.partial} onCitationClick={onCitationClick} />}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Glass Composer Dock */}
      <div className="shrink-0 px-4 pt-1 pb-4">{composerSlot}</div>
    </div>
  )
}

function AssistantBubble({
  model,
  text,
  activity,
  onCopy,
  onFork,
  onCitationClick,
}: {
  model: string
  text: string
  activity?: ConversationItem['messages'][number]['activity']
  onCopy: () => void
  onFork: () => void
  onCitationClick: (page: number, paperIndex?: number) => void
}) {
  const [openTrace, setOpenTrace] = useState(false)
  const [copied, setCopied] = useState(false)

  return (
    <div className="group flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <Only3Mark size={20} />
        <span className="text-[12.5px] font-semibold text-[var(--o3-ink)]">{model}</span>
        <div className="ml-auto flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            onClick={onFork}
            title="从这条回答分叉"
            aria-label="从这条回答分叉"
            className="inline-flex size-6.5 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
          >
            <GitBranch className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              onCopy()
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1400)
            }}
            title="复制原始 Markdown / LaTeX"
            aria-label="复制回答"
            className="inline-flex size-6.5 cursor-pointer items-center justify-center rounded-full text-[var(--o3-ink-muted)] hover:bg-black/[0.06] hover:text-[var(--o3-ink)] dark:hover:bg-white/[0.1]"
          >
            {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
          </button>
        </div>
      </div>

      {activity && (
        <div className="rounded-[13px] border border-[var(--o3-hairline)] bg-black/[0.02] px-3 py-1.5 dark:bg-white/[0.035]">
          <button
            type="button"
            onClick={() => setOpenTrace((v) => !v)}
            className="flex w-full cursor-pointer items-center gap-1.5 text-left text-[11.5px] font-medium text-[var(--o3-ink-muted)] hover:text-[var(--o3-ink)]"
          >
            <ChevronDown className={cn('size-3.5 transition-transform duration-150', !openTrace && '-rotate-90')} />
            <span>处理过程 · {activity.seconds} 秒</span>
            <span className="ml-auto font-mono text-[10.5px] text-[var(--o3-ink-subtle)] tabular-nums">
              缓存命中 {Math.round((activity.cachedTokens / Math.max(1, activity.inputTokens)) * 100)}%
            </span>
          </button>
          {openTrace && (
            <div className="mt-2 flex flex-col gap-1.5 border-t border-[var(--o3-hairline)] pt-2 pb-1 text-[11.5px] text-[var(--o3-ink-muted)]">
              {activity.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <Check className="mt-[2px] size-3 shrink-0 text-emerald-500" />
                  <span>{step}</span>
                </div>
              ))}
              <div className="mt-1 flex flex-wrap gap-3 font-mono text-[10.5px] text-[var(--o3-ink-subtle)] tabular-nums">
                <span>首段文字 {(activity.firstTextMs / 1000).toFixed(1)}s</span>
                <span>输入 {activity.inputTokens.toLocaleString()}</span>
                <span>缓存 {activity.cachedTokens.toLocaleString()}</span>
                <span>输出 {activity.outputTokens.toLocaleString()}</span>
                {activity.searchTokens && (
                  <span>联网检索 {activity.searchTokens.input + activity.searchTokens.output} tokens</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <RichAnswer text={text} onCitationClick={onCitationClick} />
    </div>
  )
}

function WelcomeState({
  hasPaper,
  onPickSuggestion,
  onOpenLibrary,
}: {
  hasPaper: boolean
  onPickSuggestion: (prompt: string) => void
  onOpenLibrary: () => void
}) {
  const suggestions = [
    {
      label: '概括论文的核心观点',
      icon: <AlignLeft className="size-4 text-[var(--o3-accent)]" />,
      prompt: '这篇文章要解决什么问题？请用通俗的语言概括核心观点，并标出依据所在的页码。',
    },
    {
      label: '逐步讲解研究方法',
      icon: <Layers className="size-4 text-teal-600 dark:text-teal-400" />,
      prompt: '请一步一步解释文章的方法。用一个简单例子讲清楚输入、过程和结果。',
    },
    {
      label: '分析结论和局限',
      icon: <Target className="size-4 text-amber-600 dark:text-amber-400" />,
      prompt: '文中的证据能支持哪些结论？有哪些限制和没被验证的推断？请结合原文说明。',
    },
  ]

  return (
    <div className="flex h-full min-h-[340px] flex-col items-center justify-center px-4 text-center">
      <Only3Mark size={56} className="mb-3.5 drop-shadow-[0_10px_22px_rgba(31,95,224,0.22)]" />
      <h2 className="m-0 text-[22px] font-semibold tracking-[-0.02em] text-[var(--o3-ink)]">
        {hasPaper ? '想先了解哪一部分？' : '今天想读什么？'}
      </h2>
      <p className="mt-2 max-w-[320px] text-[13px] text-[var(--o3-ink-muted)]">
        {hasPaper ? '划选右侧文字、公式或单个符号，拖到下方输入框提问' : '拖入 PDF，或从书库挑选一篇论文'}
      </p>

      {hasPaper ? (
        <GlassCard preset="card" radius={20} blur={10} className="mt-6 w-full max-w-[320px] p-1.5">
          <div className="flex flex-col gap-0.5">
            {suggestions.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => onPickSuggestion(s.prompt)}
                className="flex h-[40px] cursor-pointer items-center gap-2.5 rounded-[14px] px-3 text-left text-[13px] text-[var(--o3-ink)] transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
              >
                {s.icon}
                <span className="flex-1">{s.label}</span>
                <ArrowUpLeft className="size-3.5 text-[var(--o3-ink-subtle)]" />
              </button>
            ))}
          </div>
        </GlassCard>
      ) : (
        <div className="mt-6 flex items-center gap-2.5">
          <GlassButton variant="prominent" icon={<Paperclip />} onClick={onOpenLibrary}>
            添加 PDF
          </GlassButton>
          <GlassButton variant="clear" icon={<Library />} onClick={onOpenLibrary}>
            从书库选择
          </GlassButton>
        </div>
      )}
    </div>
  )
}
