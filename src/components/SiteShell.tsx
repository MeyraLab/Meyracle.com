import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { studio } from '../data/studio'
import { useOfferings, useStudio } from '../data/localized'
import { useI18n } from '../i18n'
import { LanguageSwitcher } from './LanguageSwitcher'
import { applyTheme, saveTheme, type Theme } from '../theme'

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const { pathname } = useLocation()
  const open = menuPath === pathname
  const { t } = useI18n()
  const offerings = useOfferings()
  const localStudio = useStudio()
  const nav = [
    { to: '/products', label: t.nav.products },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/about', label: t.nav.about },
  ]
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuPath(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    applyTheme(nextTheme)
    saveTheme(nextTheme)
    setTheme(nextTheme)
  }

  return (
    <div className="apple-safe-bottom min-h-dvh bg-canvas text-text-primary [html[data-theme=dark]_&]:bg-transparent">
      <header className="apple-header sticky top-0 z-50">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <Link
            to="/"
            className="apple-press -ml-2 inline-flex min-h-11 items-center rounded-full px-2 text-[15px] font-semibold tracking-[-0.015em] text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {studio.name}
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <nav className="hidden items-center gap-1 text-[13px] md:flex">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `apple-press inline-flex min-h-9 items-center rounded-full px-3.5 font-medium tracking-[-0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                      isActive
                        ? 'bg-surface-secondary text-text-primary'
                        : 'text-text-secondary hover:bg-surface-secondary/70 hover:text-text-primary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <LanguageSwitcher />
            <button
              type="button"
              className="apple-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-text-primary hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:hidden"
              aria-expanded={open}
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setMenuPath((prev) => (prev === pathname ? null : pathname))}
            >
              <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
              <span className="flex flex-col items-center justify-center gap-[5px]">
                <span
                  className={`block h-[1.5px] w-[18px] rounded-full bg-text-primary transition-transform duration-300 ease-out ${
                    open ? 'translate-y-[3.25px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-[18px] rounded-full bg-text-primary transition-transform duration-300 ease-out ${
                    open ? '-translate-y-[3.25px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
        {open ? (
          <div className="apple-glass mx-3 mb-3 rounded-[20px] p-2 md:hidden">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuPath(null)}
                  className={({ isActive }) =>
                    `apple-press flex min-h-11 items-center rounded-[12px] px-3.5 text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                      isActive
                        ? 'bg-surface-secondary text-text-primary'
                        : 'text-text-secondary hover:bg-surface-secondary/70 hover:text-text-primary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      {children}

      <footer className="border-t border-border bg-canvas [html[data-theme=dark]_&]:bg-transparent">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.35fr)] lg:gap-16">
            <div className="flex flex-col lg:min-h-56">
              <div>
                <Link
                  to="/"
                  className="text-[17px] font-semibold tracking-[-0.02em] text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  {studio.name}
                </Link>
                <p className="mt-2.5 max-w-[18rem] text-[13px] leading-relaxed text-text-secondary">
                  {localStudio.tagline}
                </p>
                <p className="mt-2 text-[12px] text-text-muted">© {new Date().getFullYear()} {studio.name}</p>
              </div>

              <div className="mt-auto pt-8 lg:pt-12">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="apple-press inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-[13px] font-medium text-text-secondary hover:border-border-strong hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  aria-label={theme === 'light' ? t.nav.toDark : t.nav.toLight}
                  aria-pressed={theme === 'dark'}
                  title={theme === 'light' ? t.nav.toDark : t.nav.toLight}
                >
                  {theme === 'light' ? (
                    <Moon className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                  )}
                  <span>{theme === 'light' ? t.nav.dark : t.nav.light}</span>
                </button>
              </div>
            </div>

            <nav
              aria-label={t.nav.footerNav}
              className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-semibold tracking-[-0.01em] text-text-primary">
                  {t.nav.products}
                </p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] text-text-secondary">
                  {offerings.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/products/${item.slug}`}
                        className="transition-colors hover:text-text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <p className="text-[13px] font-semibold tracking-[-0.01em] text-text-primary">
                  {t.nav.contact}
                </p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] text-text-secondary">
                  <li>
                    <a
                      href={`mailto:${studio.email}`}
                      className="transition-colors hover:text-text-primary"
                    >
                      {t.nav.support}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${studio.hello}`}
                      className="transition-colors hover:text-text-primary"
                    >
                      {t.nav.partnership}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="min-w-0">
                <p className="text-[13px] font-semibold tracking-[-0.01em] text-text-primary">
                  {t.nav.other}
                </p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] text-text-secondary">
                  <li>
                    <Link to="/pricing" className="transition-colors hover:text-text-primary">
                      {t.nav.pricing}
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="transition-colors hover:text-text-primary">
                      {t.nav.about}
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="transition-colors hover:text-text-primary">
                      {t.nav.privacy}
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="transition-colors hover:text-text-primary">
                      {t.nav.terms}
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
