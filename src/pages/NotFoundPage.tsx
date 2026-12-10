import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { useI18n } from '../i18n/I18nProvider'
import piskelCat from '../assets/piskel-cat.png'

export default function NotFoundPage() {
  const { t } = useI18n()
  usePageTitle(t('notFound.title'))

  return (
    <section className="sc-section sc-404">
      <img src={piskelCat} alt="" />
      <span className="sc-eyebrow">{t('notFound.eyebrow')}</span>
      <h1 className="sc-h1">{t('notFound.heading')}</h1>
      <p className="sc-p">{t('notFound.body')}</p>
      <Link className="sc-btn sc-btn-primary" to="/">{t('notFound.cta')}</Link>
    </section>
  )
}
