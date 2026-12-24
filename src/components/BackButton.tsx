import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n'
import { goBackOrFallback } from '../lib/back-navigation'
import { cn } from '../lib/cn'

interface BackButtonProps {
  fallbackTo?: string
  className?: string
}

export function BackButton({ fallbackTo = '/', className }: BackButtonProps) {
  const navigate = useNavigate()
  const { t } = useI18n()

  return (
    <button
      type="button"
      onClick={() => goBackOrFallback(navigate, fallbackTo)}
      className={cn(
        'apple-press -ml-3 inline-flex min-h-11 cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-full px-3 text-[14px] font-medium text-text-primary hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
        className,
      )}
    >
      <ChevronLeft className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
      <span>{t.nav.back}</span>
    </button>
  )
}
