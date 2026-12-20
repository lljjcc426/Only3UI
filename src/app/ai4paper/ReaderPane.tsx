import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  GripHorizontal,
  Languages,
  Lightbulb,
  List,
  MoreHorizontal,
  Quote,
  Scan,
  Search,
  Star,
  Type,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import {
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupDivider,
  GlassCard,
  GlassMenu,
  GlassPopover,
  GlassSegments,
  GlassSlider,
  GlassSvgLens,
} from '@/components'
import { MathInline } from './MathText'
import type { PaperBlock, PaperItem, QuoteItem, ReaderMode } from './types'
import { cn } from '@/lib/cn'

export interface ReaderPaneProps {
  paper: PaperItem
  mode: ReaderMode
  onModeChange: (mode: ReaderMode) => void
  page: number
  onPageChange: (page: number) => void
  onClose: () => void
  onToggleStar: () => void
  onAddQuote: (quote: QuoteItem) => void
  onAttachPaper: () => void
  onNotify: (title: string, desc?: string) => void
}

export function ReaderPane({
  paper,
  mode,
  onModeChange,
  page,
  onPageChange,
  onClose,
  onToggleStar,
  onAddQuote,
  onAttachPaper,
  onNotify,
}: ReaderPaneProps) {
  const [emphasis, setEmphasis] = useState(false)
  const [loupe, setLoupe] = useState(false)
  const [clipMode, setClipMode] = useState(false)
  const [clipRect, setClipRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const clipStart = useRef<{ x: number; y: number } | null>(null)
  const [showOverlayLabels, setShowOverlayLabels] = useState(true)
  const [latexView, setLatexView] = useState<Record<string, boolean>>({})
  const [selectedQuote, setSelectedQuote] = useState<QuoteItem | null>(null)
  const [appearanceOpen, setAppearanceOpen] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)
  const [fontSize, setFontSize] = useState(17)
  const [leading, setLeading] = useState(1.55)
  const [colWidth, setColWidth] = useState(640)
  const [showReturn, setShowReturn] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const headings = paper.blocks.filter((b) => b.role === 'heading' || b.role === 'subheading')
  const hasTranslation = paper.translatedCount > 0 || mode === 'chinese'

  useEffect(() => {
    setSelectedQuote(null)
    setClipMode(false)
    setClipRect(null)
  }, [paper.id, mode])

  const jumpToBlock = (block: PaperBlock) => {
    onPageChange(block.page)
    setTocOpen(false)
    setShowReturn(true)
    const el = scrollRef.current?.querySelector(`[data-block-id="${block.id}"]`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleQuoteConfirm = () => {
    if (!selectedQuote) return
    onAddQuote(selectedQuote)
    setSelectedQuote(null)
  }

  const modeOptions: { value: ReaderMode; label: string }[] = hasTranslation
    ? [
        { value: 'pdf', label: 'PDF' },
        { value: 'original', label: '重排' },
        { value: 'parallel', label: '双语' },
        { value: 'chinese', label: '译文' },
      ]
    : [
        { value: 'pdf', label: 'PDF' },
        { value: 'original', label: '重排' },
        { value: 'parallel', label: '双语' },
      ]

  const isReflow = mode !== 'pdf'

  return (
    <div className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden rounded-[20px] border border-[var(--o3-hairline)] bg-[var(--o3-paper)] shadow-[0_6px_26px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_34px_rgba(0,0,0,0.42)]">
      {/* Top quiet header */}
      <header className="flex h-[46px] shrink-0 items-center gap-2 border-b border-[var(--o3-hairline)] px-3.5">
        <span className="truncate text-[13.5px] font-medium text-[var(--o3-ink)]" title={paper.title}>
          {paper.shortTitle}
        </span>
        {paper.isExample && <GlassBadge tone="accent">示例</GlassBadge>}
        <span className="ml-auto font-mono text-[11px] text-[var(--o3-ink-muted)] tabular-nums">
          {page} / {paper.pageCount}
        </span>
        <GlassButtonGroup aria-label="论文操作">
          {!paper.isExample && (
            <GlassButton
              variant="ghost"
              size="icon-sm"
              optical={false}
              aria-label="切换星标"
              onClick={onToggleStar}
              className={paper.starred ? 'text-amber-500' : ''}
            >
              <Star className={cn(paper.starred && 'fill-current')} />
            </GlassButton>
          )}
          <GlassMenu
            align="end"
            width={186}
            items={[
              { id: 'attach', label: '添加到当前对话', onSelect: onAttachPaper },
              {
                id: 're-reflow',
                label: '重新识别排版…',
                onSelect: () => onNotify('本机重新识别排版（演示）', '实际 macOS 应用会保留相同段落的译文'),
              },
              {
                id: 'preview',
                label: '用系统预览打开',
                onSelect: () => onNotify('演示模式', '请在 macOS 原生 AI4Paper 中调用 Preview.app'),
              },
            ]}
            trigger={(_open, toggle) => (
              <GlassButton variant="ghost" size="icon-sm" optical={false} aria-label="更多" onClick={toggle}>
                <MoreHorizontal />
              </GlassButton>
            )}
          />
          <GlassButton variant="ghost" size="icon-sm" optical={false} aria-label="收起原文" onClick={onClose}>
            <X />
          </GlassButton>
        </GlassButtonGroup>
      </header>

      {/* Main reading viewport with true sticky frosted ReadingBar */}
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {/* Sticky frosted glass toolbar (prevents scrolled prose from bleeding behind pills) */}
        <div className="o3-sticky-bar z-30 flex h-[50px] shrink-0 items-center justify-between gap-2 px-3">
          <div className="pointer-events-auto">
            <GlassSegments
              aria-label="阅读模式"
              size="xs"
              itemWidth={42}
              value={mode}
              onValueChange={onModeChange}
              options={modeOptions}
            />
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {mode === 'pdf' ? (
              <GlassButtonGroup aria-label="PDF 工具">
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  aria-label="上一页"
                  disabled={page <= 1}
                  onClick={() => onPageChange(Math.max(1, page - 1))}
                >
                  <ChevronLeft />
                </GlassButton>
                <span className="px-1 font-mono text-[11px] text-[var(--o3-ink-muted)] tabular-nums">
                  {page}/{paper.pageCount}
                </span>
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  aria-label="下一页"
                  disabled={page >= paper.pageCount}
                  onClick={() => onPageChange(Math.min(paper.pageCount, page + 1))}
                >
                  <ChevronRight />
                </GlassButton>
                <GlassButtonGroupDivider />
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  title="框选图表或公式"
                  aria-label="框选图表或公式"
                  onClick={() => setClipMode((v) => !v)}
                  className={clipMode ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]' : ''}
                >
                  <Scan />
                </GlassButton>
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  title="SVG 折射放大镜"
                  aria-label="SVG 折射放大镜"
                  onClick={() => setLoupe((v) => !v)}
                  className={loupe ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]' : ''}
                >
                  <Search />
                </GlassButton>
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  title="放大"
                  aria-label="放大"
                  onClick={() => setFontSize((s) => Math.min(22, s + 1))}
                >
                  <ZoomIn />
                </GlassButton>
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  title="缩小"
                  aria-label="缩小"
                  onClick={() => setFontSize((s) => Math.max(13, s - 1))}
                >
                  <ZoomOut />
                </GlassButton>
              </GlassButtonGroup>
            ) : (
              <GlassButtonGroup aria-label="重排阅读工具">
                {headings.length > 0 && (
                  <GlassPopover
                    open={tocOpen}
                    onOpenChange={setTocOpen}
                    side="bottom"
                    align="end"
                    width={240}
                    trigger={
                      <GlassButton
                        variant="ghost"
                        size="xs"
                        optical={false}
                        icon={<List />}
                        onClick={() => setTocOpen((v) => !v)}
                      >
                        目录
                      </GlassButton>
                    }
                  >
                    <div className="flex flex-col gap-1">
                      <div className="px-2 pb-1 text-[11px] font-semibold text-[var(--o3-ink-muted)]">章节目录</div>
                      {headings.map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => jumpToBlock(h)}
                          className="flex cursor-pointer items-center justify-between gap-2 rounded-[9px] px-2 py-1.5 text-left text-[12px] text-[var(--o3-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                        >
                          <span className={cn('truncate', h.role === 'subheading' && 'pl-3 text-[var(--o3-ink-muted)]')}>
                            {mode === 'original' ? h.original : h.translation ?? h.original}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--o3-ink-subtle)]">{h.page}</span>
                        </button>
                      ))}
                    </div>
                  </GlassPopover>
                )}
                <GlassMenu
                  align="end"
                  width={196}
                  items={[
                    { id: 't-all', label: 'AI 翻译全文…', icon: <Languages />, onSelect: () => onNotify('AI 翻译流程', '正式版将分批翻译并核对数字与受保护公式标记') },
                    { id: 't-fig', label: '翻译图表与重排公式…', onSelect: () => onNotify('图表与公式补齐', '将发送未处理图表裁图并定位中文标注') },
                    { type: 'separator', id: 't-sep' },
                    { id: 't-orig', label: '重排原文', checked: mode === 'original', onSelect: () => onModeChange('original') },
                    { id: 't-par', label: '双语对照', checked: mode === 'parallel', onSelect: () => onModeChange('parallel') },
                    { id: 't-zh', label: '仅看译文', checked: mode === 'chinese', onSelect: () => onModeChange('chinese') },
                  ]}
                  trigger={(_open, toggle) => (
                    <GlassButton variant="ghost" size="xs" optical={false} icon={<Languages />} onClick={toggle}>
                      翻译
                    </GlassButton>
                  )}
                />
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  title="重点高亮"
                  aria-label="重点高亮"
                  onClick={() => setEmphasis((v) => !v)}
                  className={emphasis ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]' : ''}
                >
                  <Lightbulb />
                </GlassButton>
                <GlassButton
                  variant="ghost"
                  size="icon-sm"
                  optical={false}
                  title="SVG 折射放大镜（检查公式下标与图注）"
                  aria-label="SVG 折射放大镜"
                  onClick={() => setLoupe((v) => !v)}
                  className={loupe ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]' : ''}
                >
                  <Search />
                </GlassButton>
                <GlassPopover
                  open={appearanceOpen}
                  onOpenChange={setAppearanceOpen}
                  side="bottom"
                  align="end"
                  width={236}
                  trigger={
                    <GlassButton
                      variant="ghost"
                      size="icon-sm"
                      optical={false}
                      title="文字排版"
                      aria-label="文字排版"
                      onClick={() => setAppearanceOpen((v) => !v)}
                    >
                      <Type />
                    </GlassButton>
                  }
                >
                  <div className="flex flex-col gap-3">
                    <GlassSlider label="字号" unit="px" min={13} max={22} step={1} value={fontSize} onChange={setFontSize} />
                    <GlassSlider label="行距" min={1.2} max={2.0} step={0.05} value={leading} onChange={setLeading} formatValue={(v) => v.toFixed(2)} />
                    <GlassSlider label="栏宽" unit="px" min={420} max={780} step={20} value={colWidth} onChange={setColWidth} />
                    <button
                      type="button"
                      onClick={() => {
                        setFontSize(17)
                        setLeading(1.55)
                        setColWidth(640)
                      }}
                      className="cursor-pointer self-start text-[11.5px] font-medium text-[var(--o3-accent)] hover:underline"
                    >
                      恢复默认
                    </button>
                  </div>
                </GlassPopover>
              </GlassButtonGroup>
            )}
          </div>
        </div>

        {/* Scrollable reading content wrapped in optional Tier-2 SVG SDF loupe */}
        <GlassSvgLens enabled={loupe} size={156} label="SDF 光学镜" className="min-h-0 flex-1 w-full">
          <div ref={scrollRef} className={cn('o3-scroll h-full overflow-y-auto px-6 pt-6', selectedQuote ? 'pb-36' : 'pb-16')}>
            {mode === 'pdf' ? (
              <div
                className={cn(
                  'relative mx-auto max-w-[600px] rounded-[6px] border border-black/[0.08] bg-white p-8 text-[#1a1a1f] shadow-[0_8px_32px_rgba(15,23,42,0.12)] dark:border-white/[0.12]',
                  clipMode && 'cursor-crosshair select-none',
                )}
                onPointerDown={(e) => {
                  if (!clipMode) return
                  const rect = e.currentTarget.getBoundingClientRect()
                  const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top }
                  clipStart.current = pt
                  setClipRect({ x: pt.x, y: pt.y, w: 0, h: 0 })
                  e.currentTarget.setPointerCapture(e.pointerId)
                }}
                onPointerMove={(e) => {
                  if (!clipMode || !clipStart.current) return
                  const rect = e.currentTarget.getBoundingClientRect()
                  const cx = e.clientX - rect.left
                  const cy = e.clientY - rect.top
                  setClipRect({
                    x: Math.min(clipStart.current.x, cx),
                    y: Math.min(clipStart.current.y, cy),
                    w: Math.abs(cx - clipStart.current.x),
                    h: Math.abs(cy - clipStart.current.y),
                  })
                }}
                onPointerUp={() => {
                  if (!clipMode || !clipRect || clipRect.w < 18) {
                    clipStart.current = null
                    return
                  }
                  clipStart.current = null
                  setClipMode(false)
                  setClipRect(null)
                  onAddQuote({
                    id: `clip-${Date.now()}`,
                    paperId: paper.id,
                    paperTitle: paper.shortTitle,
                    page,
                    isImage: true,
                    text: `框选区域（第 ${page} 页 · ${Math.round(clipRect.w)}×${Math.round(clipRect.h)}）`,
                  })
                }}
              >
                {clipMode && (
                  <div className="pointer-events-none absolute top-2.5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[var(--o3-accent-border)] bg-white/92 px-3 py-1 text-[11.5px] font-medium text-[var(--o3-accent)] shadow-sm">
                    拖动框选图表或公式，松开添加到对话
                  </div>
                )}
                {clipRect && (
                  <div
                    className="pointer-events-none absolute z-20 rounded border-[1.5px] border-[var(--o3-accent)] bg-[var(--o3-accent)]/12"
                    style={{ left: clipRect.x, top: clipRect.y, width: clipRect.w, height: clipRect.h }}
                  />
                )}
                <div className="mb-4 flex items-center justify-between border-b border-black/10 pb-2 font-serif text-[10px] tracking-wide text-black/50 uppercase">
                  <span>{paper.venue}</span>
                  <span>Page {page} of {paper.pageCount}</span>
                </div>
                <h2 className="m-0 mb-3 text-center font-serif text-[20px] leading-[1.3] font-bold text-black">
                  {paper.title}
                </h2>
                <p className="mb-5 text-center font-serif text-[11.5px] text-black/65">{paper.authors}</p>
                <div className="grid grid-cols-2 gap-5 font-serif text-[11px] leading-[1.52] text-black/85">
                  {paper.blocks
                    .filter((b) => b.role === 'body' || b.role === 'formula')
                    .slice(0, 4)
                    .map((b) => (
                      <div key={b.id}>
                        {b.role === 'formula' && b.latex ? (
                          <div className="my-2 rounded border border-black/8 bg-black/[0.02] p-2 text-center">
                            <MathInline latex={b.latex} />
                          </div>
                        ) : (
                          <p className="m-0">{b.original}</p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ) : (
              <article
                className={cn(
                  'mx-auto font-[var(--o3-typography-serif)] text-[var(--o3-ink)]',
                  mode === 'chinese' && 'o3-chinese-only',
                )}
                style={{
                  maxWidth: colWidth,
                  fontSize,
                  lineHeight: leading,
                  fontFamily: 'var(--o3-typography-serif)',
                }}
              >
                {paper.blocks.map((block) => {
                  const showOriginal = mode !== 'chinese' || !block.translation
                  const showZh = mode !== 'original' && Boolean(block.translation)

                  if (block.role === 'title') {
                    return (
                      <div key={block.id} data-block-id={block.id} className="mb-4">
                        {showOriginal && (
                          <h1 className="m-0 text-[1.42em] leading-[1.32] font-normal tracking-[0.005em]">
                            {block.original}
                          </h1>
                        )}
                        {showZh && (
                          <div className={cn('o3-bilingual-zh text-[var(--o3-ink)]', showOriginal && 'mt-2.5')}>
                            {block.translation}
                          </div>
                        )}
                      </div>
                    )
                  }

                  if (block.role === 'author') {
                    return (
                      <details key={block.id} className="mb-6 rounded-[10px] border border-[var(--o3-hairline)] bg-black/[0.02] px-3 py-2 font-sans text-[12px] dark:bg-white/[0.03]">
                        <summary className="cursor-pointer font-semibold text-[var(--o3-ink-muted)] select-none">
                          Author 信息
                        </summary>
                        <div className="mt-1.5 whitespace-pre-line text-[var(--o3-ink-muted)]">{block.original}</div>
                      </details>
                    )
                  }

                  if (block.role === 'heading' || block.role === 'subheading') {
                    return (
                      <div key={block.id} data-block-id={block.id} className="mt-7 mb-3">
                        {showOriginal && (
                          <h2 className={cn('m-0 leading-[1.38] font-bold', block.role === 'heading' ? 'text-[1.15em]' : 'text-[1.02em]')}>
                            {block.original}
                          </h2>
                        )}
                        {showZh && (
                          <div className={cn('o3-bilingual-zh', showOriginal && 'mt-1.5')}>{block.translation}</div>
                        )}
                      </div>
                    )
                  }

                  if (block.role === 'figure') {
                    return (
                      <figure key={block.id} data-block-id={block.id} className="my-7">
                        <div className="relative overflow-hidden rounded-[12px] border border-[var(--o3-hairline)] bg-[#f8faff] p-4 dark:bg-[#1e2128]">
                          <FigureArtwork
                            variant={block.figureVariant ?? 'architecture'}
                            showZh={mode !== 'original' && showOverlayLabels}
                          />
                        </div>
                        {block.figureLabels && mode !== 'original' && (
                          <div className="mt-2 flex items-center justify-end gap-2 font-sans text-[11.5px]">
                            <button
                              type="button"
                              onClick={() => setShowOverlayLabels((v) => !v)}
                              className={cn(
                                'cursor-pointer rounded-full px-2.5 py-0.5 transition-colors',
                                showOverlayLabels
                                  ? 'bg-[var(--o3-accent-soft)] text-[var(--o3-accent)]'
                                  : 'bg-black/[0.05] text-[var(--o3-ink-muted)] dark:bg-white/[0.08]',
                              )}
                            >
                              {showOverlayLabels ? '隐藏中文标注' : '显示中文标注'}
                            </button>
                          </div>
                        )}
                        <figcaption className="mt-2 text-[0.86em] leading-[1.5] text-[var(--o3-ink-muted)]">
                          {showOriginal && <div>{block.original}</div>}
                          {showZh && <div className={cn('o3-bilingual-zh', showOriginal && 'mt-1.5')}>{block.translation}</div>}
                        </figcaption>
                      </figure>
                    )
                  }

                  if (block.role === 'formula' && block.latex) {
                    const isTex = Boolean(latexView[block.id])
                    const fullQuote: QuoteItem = {
                      id: `eq-${block.id}-${Date.now()}`,
                      paperId: paper.id,
                      paperTitle: paper.shortTitle,
                      page: block.page,
                      equationNumber: block.equationNumber,
                      equationLatex: block.latex,
                      text: block.original,
                    }
                    return (
                      <div
                        key={block.id}
                        data-block-id={block.id}
                        className="group my-6 rounded-[14px] border border-[var(--o3-hairline)] bg-black/[0.018] px-4 py-3.5 transition-colors hover:border-[var(--o3-accent-border)] dark:bg-white/[0.025]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="min-w-0 flex-1 overflow-x-auto text-center">
                            {isTex ? (
                              <pre className="m-0 rounded-[8px] bg-black/[0.04] p-2.5 text-left font-mono text-[12px] text-[var(--o3-ink)] dark:bg-white/[0.06]">
                                {block.latex}
                              </pre>
                            ) : (
                              <MathInline latex={block.latex} display />
                            )}
                          </div>
                          {block.equationNumber && (
                            <span className="shrink-0 text-[0.9em] text-[var(--o3-ink-muted)]">({block.equationNumber})</span>
                          )}
                        </div>

                        {/* Interactive symbol chips + drag handle */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[var(--o3-hairline)] pt-2 font-sans text-[11px]">
                          {block.symbols?.map((sym) => (
                            <button
                              key={sym.id}
                              type="button"
                              draggable
                              onDragStart={(e) => {
                                e.dataTransfer.setData(
                                  'application/x-only3-quote',
                                  JSON.stringify({
                                    ...fullQuote,
                                    id: `sym-${sym.id}-${Date.now()}`,
                                    selectedSymbol: sym.symbol,
                                    text: `${sym.symbol} — ${sym.meaning}`,
                                  }),
                                )
                              }}
                              onClick={() =>
                                setSelectedQuote({
                                  ...fullQuote,
                                  id: `sym-${sym.id}-${Date.now()}`,
                                  selectedSymbol: sym.symbol,
                                  text: `${sym.symbol} — ${sym.meaning}`,
                                })
                              }
                              title={`点击或拖动选中符号 ${sym.symbol}`}
                              className="cursor-grab rounded-full border border-black/[0.08] bg-white px-2 py-0.5 font-serif text-[12px] font-medium text-[var(--o3-ink)] hover:border-[var(--o3-accent)] hover:text-[var(--o3-accent)] active:cursor-grabbing dark:border-white/[0.12] dark:bg-white/[0.06]"
                            >
                              {sym.symbol}
                            </button>
                          ))}
                          <div className="ml-auto flex items-center gap-1">
                            <button
                              type="button"
                              draggable
                              onDragStart={(e) => {
                                e.dataTransfer.setData('application/x-only3-quote', JSON.stringify(fullQuote))
                              }}
                              onClick={() => setSelectedQuote(fullQuote)}
                              className="inline-flex cursor-grab items-center gap-1 rounded-full bg-[var(--o3-accent-soft)] px-2 py-0.5 font-medium text-[var(--o3-accent)] hover:brightness-95 active:cursor-grabbing"
                            >
                              <GripHorizontal className="size-3" />
                              <span>拖到对话</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setLatexView((prev) => ({ ...prev, [block.id]: !prev[block.id] }))}
                              className="cursor-pointer rounded-full px-2 py-0.5 text-[var(--o3-ink-muted)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                            >
                              {isTex ? '排版' : 'LaTeX'}
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  }

                  if (block.role === 'table' && block.table) {
                    const useZh = mode === 'chinese'
                    const headers = useZh ? block.table.zhHeaders : block.table.headers
                    const rows = useZh ? block.table.zhRows : block.table.rows
                    return (
                      <div key={block.id} data-block-id={block.id} className="my-6 font-sans text-[12.5px]">
                        <div className="mb-1.5 font-medium text-[var(--o3-ink-muted)]">
                          {mode !== 'original' ? block.table.zhCaption : block.table.caption}
                        </div>
                        <div className="o3-scroll overflow-x-auto rounded-[12px] border border-[var(--o3-hairline)]">
                          <table className="w-full border-collapse tabular-nums">
                            <thead>
                              <tr className="bg-black/[0.035] dark:bg-white/[0.05]">
                                {headers.map((h, i) => (
                                  <th
                                    key={i}
                                    className={cn(
                                      'border-b border-[var(--o3-hairline)] px-3 py-2 font-semibold text-[var(--o3-ink)]',
                                      i === 0 ? 'text-left' : 'text-right',
                                    )}
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {rows.map((r, ri) => (
                                <tr key={ri} className="border-b border-[var(--o3-hairline)] last:border-b-0 hover:bg-[var(--o3-accent-soft)]/45">
                                  {r.map((cell, ci) => (
                                    <td key={ci} className={cn('px-3 py-2', ci === 0 ? 'text-left font-medium' : 'text-right')}>
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )
                  }

                  // Body & reference paragraph
                  const markStyle =
                    emphasis && block.emphasis === 'method'
                      ? 'bg-[var(--o3-emphasis-method)] rounded-[4px] px-1'
                      : emphasis && block.emphasis === 'result'
                        ? 'bg-[var(--o3-emphasis-result)] rounded-[4px] px-1'
                        : ''

                  return (
                    <div key={block.id} data-block-id={block.id} className="group relative mb-5">
                      {showOriginal && (
                        <p className={cn('m-0 whitespace-pre-wrap', block.role === 'reference' && 'text-[0.86em] text-[var(--o3-ink-muted)]')}>
                          <span className={markStyle}>{block.original}</span>
                        </p>
                      )}
                      {showZh && (
                        <p className={cn('o3-bilingual-zh m-0 whitespace-pre-wrap', showOriginal && 'mt-2.5')}>
                          {block.translation}
                        </p>
                      )}
                      <button
                        type="button"
                        title="引用这段到对话"
                        onClick={() =>
                          setSelectedQuote({
                            id: `p-${block.id}-${Date.now()}`,
                            paperId: paper.id,
                            paperTitle: paper.shortTitle,
                            page: block.page,
                            isTranslation: mode === 'chinese',
                            text: (mode === 'chinese' && block.translation ? block.translation : block.original).slice(0, 140),
                          })
                        }
                        className="absolute top-0 -right-7 cursor-pointer rounded-full p-1 font-sans text-[11px] text-[var(--o3-accent)] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[var(--o3-accent-soft)]"
                      >
                        <Quote className="size-3.5" />
                      </button>
                    </div>
                  )
                })}
              </article>
            )}
          </div>
        </GlassSvgLens>

        {/* Return to citation pill */}
        {showReturn && (
          <button
            type="button"
            onClick={() => {
              setShowReturn(false)
              scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="o3-material-surface o3-rise absolute bottom-4 left-1/2 z-30 inline-flex -translate-x-1/2 cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[var(--o3-accent)]"
          >
            <ArrowUp className="size-3.5" />
            返回引用处
          </button>
        )}

        {/* Floating Liquid Glass Quote Bar */}
        {selectedQuote && (
          <div className="o3-rise absolute bottom-4 left-1/2 z-40 -translate-x-1/2">
            <GlassCard preset="popover" radius={999} blur={12} className="flex items-center gap-2 px-2.5 py-1.5">
              <div className="flex items-center gap-1.5 pl-1 text-[12px] text-[var(--o3-ink-muted)] whitespace-nowrap">
                <span>第 {selectedQuote.page} 页</span>
                {selectedQuote.equationNumber && <span>· 式 ({selectedQuote.equationNumber})</span>}
                {selectedQuote.selectedSymbol && (
                  <span className="rounded-md bg-[var(--o3-accent-soft)] px-1.5 py-0.5 font-serif text-[13.5px] italic font-semibold text-[var(--o3-accent)]">
                    {selectedQuote.selectedSymbol}
                  </span>
                )}
              </div>
              <GlassButton variant="prominent" size="xs" icon={<Quote />} onClick={handleQuoteConfirm}>
                引用到对话 ⌘J
              </GlassButton>
              <GlassButton
                variant="ghost"
                size="icon-sm"
                optical={false}
                aria-label="取消选择"
                onClick={() => setSelectedQuote(null)}
              >
                <X />
              </GlassButton>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  )
}

function FigureArtwork({ variant, showZh = false }: { variant: 'checkerboard' | 'architecture' | 'curve'; showZh?: boolean }) {
  if (variant === 'checkerboard') {
    return (
      <div className="flex items-center justify-center gap-10 py-3 font-sans text-[11px] text-[var(--o3-ink-muted)]">
        {['Map A', 'Map B'].map((label, mapIdx) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div className="grid grid-cols-4 gap-1 rounded-[8px] border border-black/10 bg-white p-1.5 dark:border-white/15">
              {Array.from({ length: 16 }).map((_, i) => {
                const row = Math.floor(i / 4)
                const col = i % 4
                const dark = (row + col + mapIdx) % 2 === 0
                return (
                  <span
                    key={i}
                    className={cn(
                      'size-6 rounded-[3px]',
                      dark ? 'bg-[#1F5FE0]' : 'bg-[#EEF1F7]',
                    )}
                  />
                )
              })}
            </div>
            <span className="font-medium">{label} · mean = 0.5</span>
          </div>
        ))}
      </div>
    )
  }
  if (variant === 'curve') {
    return (
      <svg viewBox="0 0 420 150" className="h-[145px] w-full">
        <rect x="0" y="0" width="420" height="150" fill="none" />
        {[30, 65, 100, 130].map((y) => (
          <line key={y} x1="40" y1={y} x2="395" y2={y} stroke="currentColor" strokeOpacity="0.1" />
        ))}
        <path d="M 40 120 Q 130 98 220 72 T 395 36" fill="none" stroke="#1F5FE0" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 40 122 Q 130 112 220 105 T 395 92" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <text x="290" y="34" fontSize="10.5" fill="#1F5FE0" fontWeight="600">Sparse + PAR</text>
        <text x="290" y="106" fontSize="10.5" fill="#64748B">Baseline Sparse</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 460 198" className="h-[186px] w-full">
      <rect x="20" y="20" width="126" height="58" rx="12" fill="#DBEAFE" stroke="#1F5FE0" strokeOpacity="0.4" />
      <rect x="314" y="20" width="126" height="58" rx="12" fill="#E0E7FF" stroke="#5550D6" strokeOpacity="0.4" />
      <rect x="150" y="72" width="160" height="62" rx="14" fill="#1F5FE0" fillOpacity="0.14" stroke="#1F5FE0" strokeWidth="1.5" />
      <rect x="164" y="146" width="132" height="44" rx="16" fill="#0D9488" fillOpacity="0.14" stroke="#0D9488" strokeOpacity="0.45" />
      <path d="M 146 50 L 176 72 M 314 50 L 284 72 M 230 134 L 230 146" stroke="#1F5FE0" strokeWidth="1.6" strokeOpacity="0.55" />
      <text x="83" y={showZh ? '45' : '53'} textAnchor="middle" fontSize="11.5" fill="#1E3A8A" fontWeight="600">Text Tokens</text>
      {showZh && <text x="83" y="63" textAnchor="middle" fontSize="11" fill="#1F5FE0" fontWeight="500">文本词元 (NTP)</text>}
      <text x="377" y={showZh ? '45' : '53'} textAnchor="middle" fontSize="11.5" fill="#312E81" fontWeight="600">Masked Image</text>
      {showZh && <text x="377" y="63" textAnchor="middle" fontSize="11" fill="#5550D6" fontWeight="500">掩码图像块 (MTP)</text>}
      <text x="230" y={showZh ? '99' : '107'} textAnchor="middle" fontSize="12" fill="#1F5FE0" fontWeight="700">Shared Transformer</text>
      {showZh && <text x="230" y="118" textAnchor="middle" fontSize="11" fill="#1E3A8A" fontWeight="500">共享主干网络</text>}
      <text x="230" y={showZh ? '164' : '172'} textAnchor="middle" fontSize="11.5" fill="#0F766E" fontWeight="600">Unified Loss</text>
      {showZh && <text x="230" y="180" textAnchor="middle" fontSize="10.5" fill="#0D9488" fontWeight="500">联合损失函数</text>}
    </svg>
  )
}
