type PageHeaderProps = {
  eyebrow: string
  heading: string
  lede?: string
}

export default function PageHeader({ eyebrow, heading, lede }: PageHeaderProps) {
  return (
    <header className="sc-page-head">
      <div className="sc-page-head-inner">
        <span className="sc-eyebrow">{eyebrow}</span>
        <h1 className="sc-h1">{heading}</h1>
        {lede && <p className="sc-lede">{lede}</p>}
      </div>
    </header>
  )
}
