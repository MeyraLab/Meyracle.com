import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { SiteShell } from '../components/SiteShell'
import { useOfferings } from '../data/localized'
import { useI18n } from '../i18n'

export function ProductsIndex() {
  const { t } = useI18n()
  const offerings = useOfferings()
  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 sm:pt-10 sm:pb-28">
        <div className="mb-6 sm:mb-8">
          <BackButton fallbackTo="/" />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
          {t.products.eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl">
          {t.products.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
          {t.products.intro}
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => (
            <li key={item.id}>
              <Link
                to={`/products/${item.slug}`}
                className="apple-card apple-press group flex h-full flex-col p-6 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
                  {item.kicker}
                </p>
                <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-text-primary">
                  {item.name}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-secondary">
                  {item.tagline}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-medium text-text-secondary transition-colors group-hover:text-text-primary">
                  {t.home.explore}
                  <ArrowRight
                    className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </SiteShell>
  )
}

export function VenturePage() {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useI18n()
  const offerings = useOfferings()
  const item = offerings.find((o) => o.slug === slug)

  if (!item) {
    return (
      <SiteShell>
        <main className="mx-auto max-w-3xl px-4 pt-6 pb-24 sm:px-6 sm:pt-10">
          <div className="mb-8">
            <BackButton fallbackTo="/products" />
          </div>
          <div className="apple-card p-8 text-center sm:p-12">
            <p className="text-base text-text-secondary">{t.products.notFound}</p>
            <Link
              to="/products"
              className="apple-press mt-6 inline-flex min-h-11 items-center rounded-full bg-cta px-6 text-[14px] font-medium text-cta-text hover:bg-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {t.products.viewCatalog}
            </Link>
          </div>
        </main>
      </SiteShell>
    )
  }

  const primaryHref = item.appUrl ?? '/products'

  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-20 sm:px-6 sm:pt-10 sm:pb-28">
        <div className="mb-6 sm:mb-8">
          <BackButton fallbackTo="/products" />
        </div>
        <article className="apple-card p-6 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
            {item.kicker}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl">
            {item.name}
          </h1>
          <p className="mt-4 text-lg font-medium leading-relaxed text-text-secondary">
            {item.tagline}
          </p>
          <p className="mt-5 text-base leading-relaxed text-text-secondary">{item.summary}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={primaryHref}
              {...(item.appUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="apple-press inline-flex min-h-11 items-center gap-2 rounded-full bg-cta px-6 text-[14px] font-medium tracking-[-0.01em] text-cta-text hover:bg-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>{item.cta}</span>
              {item.appUrl ? <ExternalLink className="h-4 w-4 stroke-[1.75]" aria-hidden="true" /> : null}
            </a>
            {item.pricingPath ? (
              <Link
                to={item.pricingPath}
                className="apple-press inline-flex min-h-11 items-center rounded-full bg-surface-secondary px-6 text-[14px] font-medium text-text-primary hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {t.products.viewPricing}
              </Link>
            ) : null}
            {item.repoUrl ? (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-press inline-flex min-h-11 items-center rounded-full px-4 text-[14px] font-medium text-text-secondary hover:bg-surface-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {t.products.viewSource}
              </a>
            ) : null}
          </div>
        </article>
      </main>
    </SiteShell>
  )
}
