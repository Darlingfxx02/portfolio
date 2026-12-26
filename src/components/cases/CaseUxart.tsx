import type { ReactNode } from 'react'
import { uxartCase, uxartChapterIds } from '@/data/uxartCase'
import { useLang } from '@/lib/i18n'
import { CaseStudy, CaseStudyCaption, CaseStudyEvidence, CaseStudyImage, type CaseStudyEdition } from './CaseStudy'
import styles from './CaseStudy.module.css'

const media = {
  hero: { src: '/uxart/bani-final-hero.avif', width: 3816, height: 1880 },
  presale: [
    { src: '/uxart/presale1-1.webp', width: 1656, height: 4096 },
    { src: '/uxart/presale1-3.webp', width: 1957, height: 4096 },
  ],
  floorPlan: { src: '/uxart/embed.webp', width: 2048, height: 1019 },
  complex: { src: '/uxart/bani-final-complex.avif', width: 3816, height: 1380 },
  pricing: { src: '/uxart/bani-final-pricing.avif', width: 3816, height: 1630 },
  news: { src: '/uxart/bani-final-news.avif', width: 3816, height: 984 },
}

export function CaseUxart({ story, nextCase }: CaseStudyEdition = {}) {
  const { lang } = useLang()
  const copy = uxartCase[lang]
  const chapterContent: Partial<Record<(typeof uxartChapterIds)[number], ReactNode>> = {
    presale: (
      <>
        <figure className={styles.evidence}>
          <div className={styles.evidencePair}>
            {media.presale.map((asset, index) => (
              <CaseStudyImage key={asset.src} asset={asset} alt={copy.media.presale.alts[index]} />
            ))}
          </div>
          <CaseStudyCaption {...copy.media.presale} />
        </figure>
        <CaseStudyEvidence asset={media.floorPlan} {...copy.media.floorPlan} />
      </>
    ),
    adoption: (
      <section className={styles.documentation} aria-labelledby="uxart-framework-title">
        <h3 id="uxart-framework-title">{copy.framework.title}</h3>
        <ol className={styles.steps}>
          {copy.framework.steps.map(({ name, detail }) => (
            <li key={name}><strong>{name}.</strong> {detail}</li>
          ))}
        </ol>
      </section>
    ),
    outcome: (
      <>
        <CaseStudyEvidence asset={media.complex} {...copy.media.complex} />
        <CaseStudyEvidence asset={media.pricing} {...copy.media.pricing} />
        <CaseStudyEvidence asset={media.news} {...copy.media.news} />
      </>
    ),
  }

  return (
    <CaseStudy
      id="uxart"
      name="UXART"
      copy={copy}
      story={story}
      hero={media.hero}
      chapters={uxartChapterIds.map((id) => ({ id, ...copy.chapters[id], content: chapterContent[id] }))}
      nextCase={nextCase ?? { href: '#case/zinda', name: 'Zinda Bank', advanceOnScroll: true }}
    />
  )
}
