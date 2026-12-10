import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { usePageTitle } from '../hooks/usePageTitle'
import { useI18n } from '../i18n/I18nProvider'

type Step = { n: string; title: string; body: string }
type Plan = { name: string; price: string; per: string; specs: string[]; body: string; featured?: boolean }
type StatusRow = { label: string; tone: 'lime' | 'yellow' | 'rose' }

export default function HowItWorksPage() {
  const { t, tRaw } = useI18n()
  usePageTitle(t('how.title'))
  const steps = tRaw<Step[]>('how.steps') ?? []
  const plans = tRaw<Plan[]>('how.plans') ?? []
  const status = tRaw<StatusRow[]>('how.status') ?? []

  return (
    <>
      <PageHeader eyebrow={t('how.eyebrow')} heading={t('how.heading')} lede={t('how.lede')} />

      <section className="sc-section">
        <div className="sc-section-head">
          <span className="sc-eyebrow">{t('how.stepsEyebrow')}</span>
          <h2 className="sc-h2">{t('how.stepsHeading')}</h2>
        </div>
        <ol className="sc-steps">
          {steps.map((s) => (
            <li key={s.n} className="sc-card sc-step">
              <span className="sc-step-n">{s.n}</span>
              <h3 className="sc-h3">{s.title}</h3>
              <p className="sc-p">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sc-section">
        <div className="sc-split">
          <div>
            <span className="sc-eyebrow">{t('how.gameEyebrow')}</span>
            <h2 className="sc-h2">{t('how.gameHeading')}</h2>
            <p className="sc-p">{t('how.gameBody')}</p>
          </div>
          <div className="sc-card">
            <span className="sc-eyebrow">{t('how.statusEyebrow')}</span>
            <div className="sc-status-list" style={{ marginTop: 12 }}>
              {status.map((row) => (
                <div key={row.label} className="sc-status">
                  <span className={`sc-dot sc-dot-${row.tone}`} />
                  {row.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="vps" className="sc-section">
        <div className="sc-section-head">
          <span className="sc-eyebrow">{t('how.vpsEyebrow')}</span>
          <h2 className="sc-h2">{t('how.vpsHeading')}</h2>
          <p className="sc-p sc-section-lede">{t('how.vpsBody')}</p>
        </div>
        <div className="sc-plans">
          {plans.map((p) => (
            <div key={p.name} className={`sc-card sc-plan ${p.featured ? 'sc-plan-featured' : ''}`}>
              <h3 className="sc-h3">{p.name}</h3>
              <div className="sc-plan-price">
                {p.price} <small>{p.per}</small>
              </div>
              <ul className="sc-plan-specs">
                {p.specs.map((spec) => <li key={spec}>{spec}</li>)}
              </ul>
              <p className="sc-p">{p.body}</p>
            </div>
          ))}
        </div>
        <p className="sc-p sc-note">{t('how.vpsNote')}</p>
        <div className="sc-cta-row" style={{ marginTop: 20 }}>
          <Link className="sc-btn sc-btn-primary" to="/#waitlist">{t('how.ctaWaitlist')}</Link>
          <Link className="sc-btn sc-btn-ghost" to="/about">{t('how.ctaAbout')}</Link>
        </div>
      </section>
    </>
  )
}
