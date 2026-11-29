import { useCompanyConfig } from '@/lib/personalization'
import { t, useLang, type Loc } from '@/lib/i18n'
import { designEngineerRole, experience, formatExperiencePeriod } from '@/data/experience'
import { EntryDetails } from './EntryDetails'
import sectionHeading from './SectionHeading.module.css'
import styles from './Experience.module.css'

const featuredExperience = experience.filter((item) => item.kind === 'employment')
const featuredDisplay: Record<string, { role?: Loc; duration?: Loc }> = {
  wmt: {
    role: designEngineerRole,
  },
  uxart: {
    duration: { ru: '1,5 года', en: '1.5 years' },
  },
}

export function Experience() {
  const { lang } = useLang()
  const { experienceHighlights } = useCompanyConfig()
  const highlights = experienceHighlights ?? []
  const hasHighlights = highlights.length > 0

  return (
    <section className={styles.section} aria-labelledby="home-experience-heading">
      <h2 className={sectionHeading.heading} id="home-experience-heading">
        {lang === 'ru' ? 'Опыт работы' : 'Work experience'}
      </h2>
      <div className={styles.list}>
        {featuredExperience.map((item) => {
          const dimmed = hasHighlights && !highlights.includes(item.id)
          const display = featuredDisplay[item.id]
          const period = { ...item.period, duration: display?.duration ?? item.period.duration }
          return (
            <EntryDetails
              key={item.id}
              className={`${styles.row} ${dimmed ? styles.dim : ''}`}
              icon={item.logo}
              title={t(item.company, lang)}
              description={t(display?.role ?? item.category, lang)}
              period={formatExperiencePeriod(period, lang)}
            />
          )
        })}
      </div>
    </section>
  )
}
