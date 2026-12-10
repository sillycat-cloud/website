import PageHeader from '../components/PageHeader'
import { usePageTitle } from '../hooks/usePageTitle'
import { useI18n } from '../i18n/I18nProvider'

type Fact = { label: string; value: string }
type Project = { name: string; tag: string; body: string; href?: string; linkLabel?: string }
type ElsewhereLink = { label: string; handle: string; href: string }

export default function AboutPage() {
  const { t, tRaw } = useI18n()
  usePageTitle(t('about.title'))
  const facts = tRaw<Fact[]>('about.facts') ?? []
  const story = tRaw<string[]>('about.story') ?? []
  const projects = tRaw<Project[]>('about.projects') ?? []
  const links = tRaw<ElsewhereLink[]>('about.links') ?? []

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} heading={t('about.heading')} lede={t('about.lede')} />

      <section className="sc-section">
        <div className="sc-split">
          <div className="sc-stack">
            {story.map((para, i) => <p key={i} className="sc-p">{para}</p>)}
          </div>
          <div className="sc-card sc-about-card">
            <span className="sc-eyebrow">{t('about.factsEyebrow')}</span>
            <dl className="sc-facts" style={{ marginTop: 14 }}>
              {facts.map((f) => (
                <div key={f.label} style={{ display: 'contents' }}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="sc-section" style={{ paddingTop: 0 }}>
        <div className="sc-card sc-salma">
          <div>
            <span className="sc-eyebrow" style={{ color: 'var(--sc-teal-300)' }}>{t('about.salmaEyebrow')}</span>
            <h2 className="sc-h3">{t('about.salmaHeading')}</h2>
            <p className="sc-p">{t('about.salmaBody')}</p>
          </div>
        </div>
      </section>

      <section className="sc-section">
        <div className="sc-section-head">
          <span className="sc-eyebrow">{t('about.studioEyebrow')}</span>
          <h2 className="sc-h2">{t('about.studioHeading')}</h2>
          <p className="sc-p sc-section-lede">{t('about.studioBody')}</p>
        </div>
        <div className="sc-projects">
          {projects.map((p) => (
            <div key={p.name} className="sc-card sc-project">
              <span className="sc-tag" style={{ alignSelf: 'flex-start' }}>{p.tag}</span>
              <h3 className="sc-h3">{p.name}</h3>
              <p className="sc-p">{p.body}</p>
              {p.href && (
                <a className="sc-link" href={p.href} target="_blank" rel="noreferrer">{p.linkLabel ?? p.href}</a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="sc-section">
        <div className="sc-section-head">
          <span className="sc-eyebrow">{t('about.linksEyebrow')}</span>
          <h2 className="sc-h2">{t('about.linksHeading')}</h2>
        </div>
        <div className="sc-linklist">
          {links.map((l) => (
            <a key={l.href} className="sc-btn" href={l.href} target="_blank" rel="noreferrer me">
              {l.label} <span>{l.handle}</span>
            </a>
          ))}
        </div>
        <p className="sc-p sc-note" style={{ marginTop: 28 }}>{t('about.aiNote')}</p>
      </section>
    </>
  )
}
