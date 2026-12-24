import { useI18n } from '../i18n'
import { cn } from '../lib/cn'

interface AppleSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
}

const SIZE_MAP = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
} as const

const SPOKES = Array.from({ length: 12 }, (_, i) => i)

export function AppleSpinner({ size = 'md', label, className }: AppleSpinnerProps) {
  const { t } = useI18n()
  const text = label ?? t.nav.loading

  return (
    <span
      role="status"
      aria-label={text}
      className={cn('inline-flex items-center justify-center text-text-muted', SIZE_MAP[size], className)}
    >
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        {SPOKES.map((index) => (
          <rect
            key={index}
            x="11"
            y="2.5"
            width="2"
            height="5.5"
            rx="1"
            fill="currentColor"
            className="apple-spinner-spoke"
            style={{
              transform: `rotate(${index * 30}deg)`,
              transformOrigin: '12px 12px',
              animationDelay: `${(-1 + index / 12).toFixed(3)}s`,
              opacity: (0.15 + (index / 11) * 0.7).toFixed(2),
            }}
          />
        ))}
      </svg>
      <span className="sr-only">{text}</span>
    </span>
  )
}
