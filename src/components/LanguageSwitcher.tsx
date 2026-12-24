import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { LANGUAGES, useI18n, type Lang } from '../i18n'

const SHORT: Record<Lang, string> = {
  zh: '中文',
  en: 'EN',
  fr: 'FR',
  ja: '日本語',
  ko: '한국어',
  es: 'ES',
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative" data-lang-switcher>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.language}
        onClick={() => setOpen((value) => !value)}
        className={`apple-press inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-3 text-[13px] font-medium tracking-[-0.01em] hover:bg-surface-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
          open ? 'bg-surface-secondary text-text-primary' : 'text-text-secondary'
        }`}
      >
        {SHORT[lang]}
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className="apple-glass absolute right-0 top-full z-50 mt-2 w-48 rounded-[20px] p-1.5"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  lang={item.code}
                  data-lang={item.code}
                  onClick={() => {
                    setLang(item.code)
                    setOpen(false)
                  }}
                  className={`apple-press flex min-h-10 w-full cursor-pointer items-center justify-between rounded-[12px] px-3.5 py-2 text-left text-[14px] hover:bg-surface-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                    active ? 'bg-surface-secondary font-medium text-text-primary' : 'text-text-secondary'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? <Check className="h-4 w-4 shrink-0 stroke-[2]" aria-hidden="true" /> : null}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
