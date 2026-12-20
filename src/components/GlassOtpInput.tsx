import { useRef } from 'react'
import { cn } from '@/lib/cn'

export interface GlassOtpInputProps {
  length?: number
  value: string
  onChange: (value: string) => void
  error?: boolean
  className?: string
}

/**
 * GlassOtpInput (Verify) — macOS/iOS rounded glass verification code slots
 * with auto-advance, backspace retreat, paste support, and shake validation.
 */
export function GlassOtpInput({ length = 6, value, onChange, error = false, className }: GlassOtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length }, (_, i) => value[i] ?? '')

  const setDigit = (idx: number, char: string) => {
    const clean = char.replace(/\D/g, '')
    if (!clean) return
    const chars = digits.slice()
    chars[idx] = clean[clean.length - 1]
    onChange(chars.join(''))
    if (idx < length - 1) inputsRef.current[idx + 1]?.focus()
  }

  return (
    <div
      className={cn('inline-flex items-center gap-2', error && 'o3-shake', className)}
      role="group"
      aria-label="验证码输入"
    >
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          aria-label={`第 ${i + 1} 位`}
          onChange={(e) => setDigit(i, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Backspace') {
              e.preventDefault()
              const chars = digits.slice()
              if (chars[i]) {
                chars[i] = ''
                onChange(chars.join(''))
              } else if (i > 0) {
                chars[i - 1] = ''
                onChange(chars.join(''))
                inputsRef.current[i - 1]?.focus()
              }
            } else if (e.key === 'ArrowLeft' && i > 0) {
              inputsRef.current[i - 1]?.focus()
            } else if (e.key === 'ArrowRight' && i < length - 1) {
              inputsRef.current[i + 1]?.focus()
            }
          }}
          onPaste={(e) => {
            e.preventDefault()
            const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
            if (pasted) {
              onChange(pasted)
              inputsRef.current[Math.min(length - 1, pasted.length)]?.focus()
            }
          }}
          className={cn(
            'o3-material-surface h-12 w-10 rounded-[13px] text-center font-mono text-[18px] font-semibold text-[var(--o3-ink)] outline-none transition-all',
            'focus:border-[var(--o3-accent)] focus:ring-2 focus:ring-[var(--o3-accent)]/35 focus:scale-105',
            error && 'border-[#FF3B30] ring-2 ring-[#FF3B30]/30',
          )}
        />
      ))}
    </div>
  )
}
