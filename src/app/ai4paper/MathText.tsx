import { useMemo } from 'react'
import katex from 'katex'
import { cn } from '@/lib/cn'

export function MathInline({ latex, display = false, className }: { latex: string; display?: boolean; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        trust: false,
      })
    } catch {
      return ''
    }
  }, [latex, display])

  if (!html) {
    return <code className="font-mono text-[12px] text-[var(--o3-ink-muted)]">{latex}</code>
  }

  return (
    <span
      className={cn('o3-math', display && 'block overflow-x-auto', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

interface RichSegment {
  type: 'text' | 'bold' | 'code' | 'math-inline' | 'math-block'
  value: string
}

/**
 * Lightweight offline Markdown + LaTeX parser mirroring AI4Paper's Resources/Answer.html
 * delimiter handling (\(...\), \[...\], $...$, $$...$$, **bold**, `code`).
 */
function parseRichSegments(input: string): RichSegment[] {
  const segments: RichSegment[] = []
  let i = 0
  let buffer = ''

  const flush = () => {
    if (buffer) {
      segments.push({ type: 'text', value: buffer })
      buffer = ''
    }
  }

  while (i < input.length) {
    if (input.startsWith('$$', i)) {
      const end = input.indexOf('$$', i + 2)
      if (end > i + 2) {
        flush()
        segments.push({ type: 'math-block', value: input.slice(i + 2, end).trim() })
        i = end + 2
        continue
      }
    }
    if (input.startsWith('\\[', i)) {
      const end = input.indexOf('\\]', i + 2)
      if (end > i + 2) {
        flush()
        segments.push({ type: 'math-block', value: input.slice(i + 2, end).trim() })
        i = end + 2
        continue
      }
    }
    if (input.startsWith('\\(', i)) {
      const end = input.indexOf('\\)', i + 2)
      if (end > i + 2) {
        flush()
        segments.push({ type: 'math-inline', value: input.slice(i + 2, end).trim() })
        i = end + 2
        continue
      }
    }
    if (input[i] === '$' && i + 1 < input.length && !/\s/.test(input[i + 1])) {
      const end = input.indexOf('$', i + 1)
      if (end > i + 1 && !input.slice(i + 1, end).includes('\n')) {
        flush()
        segments.push({ type: 'math-inline', value: input.slice(i + 1, end).trim() })
        i = end + 1
        continue
      }
    }
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1)
      if (end > i + 1) {
        flush()
        segments.push({ type: 'code', value: input.slice(i + 1, end) })
        i = end + 1
        continue
      }
    }
    if (input.startsWith('**', i)) {
      const end = input.indexOf('**', i + 2)
      if (end > i + 2) {
        flush()
        segments.push({ type: 'bold', value: input.slice(i + 2, end) })
        i = end + 2
        continue
      }
    }
    buffer += input[i]
    i += 1
  }
  flush()
  return segments
}

export function RichAnswer({
  text,
  onCitationClick,
}: {
  text: string
  onCitationClick?: (page: number, paperIndex?: number) => void
}) {
  const paragraphs = useMemo(() => text.split(/\n{2,}/), [text])

  return (
    <div className="flex flex-col gap-2.5 text-[14.5px] leading-[1.68] text-[var(--o3-ink)]">
      {paragraphs.map((para, pIdx) => {
        const lines = para.split('\n')
        const isList = lines.every((l) => /^(\s*[-*•]|\s*\d+\.)\s+/.test(l))
        if (isList) {
          return (
            <ul key={pIdx} className="m-0 flex list-disc flex-col gap-1.5 pl-5">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInline(line.replace(/^(\s*[-*•]|\s*\d+\.)\s+/, ''), onCitationClick)}</li>
              ))}
            </ul>
          )
        }
        return (
          <p key={pIdx} className="m-0 whitespace-pre-wrap">
            {renderInline(para, onCitationClick)}
          </p>
        )
      })}
    </div>
  )
}

function renderInline(text: string, onCitationClick?: (page: number, paperIndex?: number) => void) {
  const segs = parseRichSegments(text)
  return segs.map((seg, idx) => {
    if (seg.type === 'math-block') {
      return (
        <span key={idx} className="my-2 block rounded-[12px] bg-black/[0.025] px-3 py-2 dark:bg-white/[0.04]">
          <MathInline latex={seg.value} display />
        </span>
      )
    }
    if (seg.type === 'math-inline') {
      return <MathInline key={idx} latex={seg.value} className="mx-0.5 align-middle" />
    }
    if (seg.type === 'bold') {
      return (
        <strong key={idx} className="font-semibold">
          {seg.value}
        </strong>
      )
    }
    if (seg.type === 'code') {
      return (
        <code
          key={idx}
          className="rounded-[5px] bg-black/[0.06] px-1.5 py-[1px] font-mono text-[12.5px] text-[var(--o3-ink)] dark:bg-white/[0.11] dark:text-slate-100"
        >
          {seg.value}
        </code>
      )
    }
    // Highlight clickable page citations like [P1 第6页] or [第2页]
    if (!onCitationClick) return <span key={idx}>{seg.value}</span>
    const parts = seg.value.split(/(\[(?:P\d+\s*)?第\s*\d+\s*页\])/g)
    return (
      <span key={idx}>
        {parts.map((part, cIdx) => {
          const m = part.match(/^\[(?:P(\d+)\s*)?第\s*(\d+)\s*页\]$/)
          if (m) {
            const paperIndex = m[1] ? Number(m[1]) : undefined
            const page = Number(m[2])
            return (
              <button
                key={cIdx}
                type="button"
                onClick={() => onCitationClick(page, paperIndex)}
                className="mx-0.5 inline-flex cursor-pointer items-center rounded-full bg-[var(--o3-accent-soft)] px-1.5 py-[0.5px] font-sans text-[11px] font-medium text-[var(--o3-accent)] hover:brightness-95 dark:hover:brightness-115"
              >
                {part.slice(1, -1)}
              </button>
            )
          }
          return <span key={cIdx}>{part}</span>
        })}
      </span>
    )
  })
}
