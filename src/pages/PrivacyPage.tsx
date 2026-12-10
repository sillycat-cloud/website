import PageHeader from '../components/PageHeader'
import { usePageTitle } from '../hooks/usePageTitle'
import { useI18n } from '../i18n/I18nProvider'

type PrivacyItem = { title: string; body: string }

export default function PrivacyPage() {
  const { t, tRaw } = useI18n()
  usePageTitle(t('privacy.title'))
  const items = tRaw<PrivacyItem[]>('privacy.items') ?? []

  return (
    <>
      <PageHeader eyebrow={t('privacy.eyebrow')} heading={t('privacy.heading')} lede={t('privacy.lede')} />

      <section className="sc-section">
        <ul className="sc-privacy-list">
          {items.map((item) => (
            <li key={item.title} className="sc-card">
              <h2 className="sc-h3">{item.title}</h2>
              <p className="sc-p">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sc-section" style={{ paddingTop: 0 }}>
        <div className="sc-section-head">
          <h2 className="sc-h2">{t('privacy.deleteHeading')}</h2>
          <p className="sc-p sc-section-lede">{t('privacy.deleteBody')}</p>
        </div>
        <a className="sc-btn sc-btn-lime" href="https://discord.gg/sZxmbu4ZrG" target="_blank" rel="noreferrer">
          {t('privacy.deleteCta')}
        </a>
      </section>
    </>
  )
}
