import { Check, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { PaymentMethodMarks } from '../components/PaymentMethodMarks'
import { SiteShell } from '../components/SiteShell'
import { studio } from '../data/studio'
import { useI18n } from '../i18n'

const planLinks = [
  { href: 'https://inkpai.meyracle.com', featured: false },
  { href: 'https://inkpai.meyracle.com/pricing', featured: true },
]

export function Pricing() {
  const { t } = useI18n()
  const p = t.pricing
  const plans = p.plans.map((plan, index) => ({ ...plan, ...planLinks[index] }))

  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 sm:pt-10 sm:pb-28">
        <div className="mb-6 sm:mb-8">
          <BackButton fallbackTo="/" />
        </div>

        <header className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
            {p.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl">
            {p.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">{p.intro}</p>
        </header>

        <section aria-labelledby="inkpai-pricing" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
                {p.inkpaiKicker}
              </p>
              <h2
                id="inkpai-pricing"
                className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-text-primary"
              >
                Inkpai
              </h2>
            </div>
            <a
              href="https://inkpai.meyracle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-press inline-flex min-h-10 items-center gap-1.5 rounded-full bg-surface-secondary px-4 text-[13px] font-medium text-text-primary hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span>{p.openInkpai}</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`apple-card relative flex h-full flex-col p-6 sm:p-8 ${
                  plan.featured ? 'ring-1 ring-border-strong' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-text-primary">
                    {plan.name}
                  </h3>
                  {plan.priceTag ? (
                    <span className="inline-flex shrink-0 items-center rounded-full bg-surface-secondary px-3 py-1 text-[11px] font-medium tracking-wide text-text-primary">
                      {plan.priceTag}
                    </span>
                  ) : null}
                </div>
                <div className="mt-6">
                  <p className="text-4xl font-semibold tracking-[-0.04em] text-text-primary">
                    {plan.price}
                    {plan.period ? (
                      <span className="ml-1.5 text-base font-normal tracking-normal text-text-secondary">
                        {plan.period}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-text-primary">
                    {plan.billing}
                  </p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary">{plan.description}</p>
                <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-text-secondary">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 stroke-[2] text-text-primary"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`apple-press mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 pt-0 text-[14px] font-medium tracking-[-0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                    plan.featured
                      ? 'bg-cta text-cta-text hover:bg-cta-hover'
                      : 'bg-surface-secondary text-text-primary hover:bg-surface-hover'
                  }`}
                  style={{ marginTop: '2rem' }}
                >
                  <span>{plan.action}</span>
                  <ExternalLink className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="apple-card mt-5 p-6 sm:p-7">
            <h3 className="text-base font-semibold tracking-[-0.015em] text-text-primary">
              {p.purchaseTitle}
            </h3>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-text-secondary">
              {p.purchaseBody}
            </p>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-text-secondary">
              {p.referralNote}
            </p>
            <PaymentMethodMarks
              label={p.paymentMethodsLabel}
              names={p.paymentNames}
              className="mt-5"
            />
          </div>
        </section>

        <section aria-labelledby="imageexcerpt-pricing" className="mt-14 border-t border-border pt-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
            {p.excerptKicker}
          </p>
          <h2
            id="imageexcerpt-pricing"
            className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-text-primary"
          >
            {t.offerings.imageexcerpt.name}
          </h2>
          <div className="apple-card mt-6 p-6 sm:p-8">
            <p className="text-3xl font-semibold tracking-[-0.03em] text-text-primary">{p.free}</p>
            <p className="mt-3 text-sm font-medium text-text-primary">{p.noPayment}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
              {p.excerptBody}
            </p>
            <a
              href="https://bk.meyracle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-press mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-secondary px-6 text-[14px] font-medium tracking-[-0.01em] text-text-primary hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>{p.openExcerpt}</span>
              <ExternalLink className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="mt-14 border-t border-border pt-8 text-sm leading-relaxed text-text-secondary">
          <p>{p.currencyNote}</p>
          <p className="mt-3">
            {p.helpBefore}{' '}
            <a
              href={`mailto:${studio.billingEmail}`}
              className="font-medium text-text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-text-primary"
            >
              {studio.billingEmail}
            </a>
            {p.helpMiddle}{' '}
            <Link
              to="/terms"
              className="font-medium text-text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-text-primary"
            >
              {p.termsLink}
            </Link>
            {p.helpAfter}
          </p>
        </section>
      </main>
    </SiteShell>
  )
}
