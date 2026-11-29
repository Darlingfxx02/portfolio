import { t, useLang, type Loc } from '@/lib/i18n'
import { trackEvent } from '@/lib/analytics'
import type { CaseStudy } from '@/data/cases'
import details from '@/components/Experience/EntryDetails.module.css'
import styles from './CaseShowcase.module.css'

type ShowcaseCase = Pick<CaseStudy, 'id' | 'name' | 'disabled'> & {
  image: string
  logo: string
  summary: Loc
}

export function CaseShowcase({ items }: { items: readonly ShowcaseCase[] }) {
  const { lang } = useLang()

  return (
    <div className={styles.showcase}>
      {items.map((item) => {
        const content = (
          <>
            <span className={styles.metadata}>
              <span className={styles.brand}>
                <img className={details.icon} src={item.logo} alt="" />
                <span>{item.name}</span>
                {item.disabled && <span className={styles.ndaBadge}>NDA</span>}
              </span>
              <span className={styles.description}>{t(item.summary, lang)}</span>
            </span>
            <img className={styles.cover} src={item.image} alt="" loading="lazy" decoding="async" />
          </>
        )

        return item.disabled ? (
          <article key={item.id} className={styles.card}>{content}</article>
        ) : (
          <a
            key={item.id}
            className={styles.card}
            href={`#case/${item.id}`}
            onClick={() => trackEvent('case_opened', { case_id: item.id, target: 'portfolio_home' })}
          >
            {content}
          </a>
        )
      })}
    </div>
  )
}
