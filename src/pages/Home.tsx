import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductDemo } from '../components/product-demo/ProductDemo'
import { SiteShell } from '../components/SiteShell'
import { getHomeGroups, type HomeCard } from '../data/catalog'
import { getHomeProductDemo } from '../data/productDemos'
import { useOfferings, useStudio } from '../data/localized'
import { useI18n } from '../i18n'
import { cn } from '../lib/cn'
import './Home.css'

const cardLinkClassName = cn(
  'apple-press mt-6 inline-flex min-h-11 items-center justify-center self-start rounded-full bg-surface-secondary px-5 text-[14px] font-medium tracking-[-0.01em] text-text-primary hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
)

function HomeCardEntry({ item }: { item: HomeCard }) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={cardLinkClassName}>
        {item.cta}
      </a>
    )
  }

  return (
    <Link to={item.href} className={cardLinkClassName}>
      {item.cta}
    </Link>
  )
}

function HomeProductCardCompactFooter({ label }: { label: string }) {
  const { t } = useI18n()
  return (
    <div className="home-product-card__footer home-product-card__footer--compact">
      <span className="home-product-card__label">{label}</span>
      <span className="home-product-card__explore">
        {t.home.explore}
        <ArrowRight className="home-product-card__explore-icon" strokeWidth={1.75} aria-hidden="true" />
      </span>
    </div>
  )
}

function HomeProductCard({ item }: { item: HomeCard }) {
  const { t } = useI18n()
  const demo = getHomeProductDemo(item.id, t)

  if (demo) {
    const linkClassName = cn(
      'home-product-card__link home-product-card__body flex h-full min-h-0 flex-1 flex-col',
    )
    const body = (
      <>
        <ProductDemo script={demo.script} macWindow={demo.macWindow} />
        <HomeProductCardCompactFooter label={demo.footerLabel} />
      </>
    )

    return (
      <article className="apple-card home-product-card flex h-full flex-col">
        {item.external ? (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
            aria-label={t.home.exploreName(item.name)}
          >
            {body}
          </a>
        ) : (
          <Link to={item.href} className={linkClassName} aria-label={t.home.exploreName(item.name)}>
            {body}
          </Link>
        )}
      </article>
    )
  }

  return (
    <article className="apple-card home-product-card flex h-full flex-col">
      <div className="home-product-card__body flex h-full flex-1 flex-col p-6 sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
          {item.kicker}
        </p>
        <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-text-primary">{item.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{item.solves}</p>
        <HomeCardEntry item={item} />
      </div>
    </article>
  )
}

export function Home() {
  const { t } = useI18n()
  const studio = useStudio()
  const groups = getHomeGroups(useOfferings(), t)

  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-14">
        <h1 className="max-w-2xl break-normal text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-[40px] sm:leading-[1.15]">
          {studio.tagline}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">{studio.description}</p>
      </section>

      <div className="home-product-entrance">
        {groups.map((group) => (
          <section key={group.id} className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
            <h2 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-text-muted">
              {group.label}
            </h2>
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.id} className="h-full">
                  <HomeProductCard item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SiteShell>
  )
}
