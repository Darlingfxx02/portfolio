import { useLang } from '@/lib/i18n'
import { CaseShowcase } from '@/components/CaseShowcase/CaseShowcase'
import sectionHeading from '@/components/Experience/SectionHeading.module.css'
import { experienceById, getProjectCase, workExperienceGroups } from './workProjects'
import styles from './HomeCases.module.css'

const homeShowcase = workExperienceGroups
  .flatMap((job) => job.projects.flatMap((project) => {
    const study = getProjectCase(project)
    if (!study?.image) return []
    const experienceItem = project.experienceId ? experienceById.get(project.experienceId) : undefined
    return [{
      id: study.id,
      name: study.name,
      summary: study.summary ?? study.title,
      logo: experienceItem?.logo ?? job.logo,
      image: study.image,
      disabled: study.disabled,
    }]
  }))

export function HomeCases() {
  const { lang } = useLang()

  return (
    <section className={styles.homeCases} aria-labelledby="home-cases-heading">
      <h2 className={sectionHeading.heading} id="home-cases-heading">
        {lang === 'ru' ? 'Кейсы' : 'Cases'}
      </h2>
      {homeShowcase.length > 0 && <CaseShowcase items={homeShowcase} />}
    </section>
  )
}
