import type { ReactNode } from 'react'
import { zindaCase, zindaChapterIds, type ZindaChapterId } from '@/data/zindaCase'
import { useLang } from '@/lib/i18n'
import { CaseStudy, CaseStudyCaption, CaseStudyEvidence, CaseStudyImage, type CaseStudyEdition } from './CaseStudy'
import styles from './CaseStudy.module.css'

const media = {
  hero: { src: '/zinda/figma-case/hero.webp', width: 1040, height: 636 },
  research: { src: '/zinda/figma-case/competitor-map.png', width: 1366, height: 757 },
  accounts: { src: '/zinda/product-case/hero.avif', width: 1960, height: 1212 },
  transfer: { src: '/zinda/figma-case/flow-map.png', width: 1280, height: 728 },
  mobile: { src: '/zinda/figma-case/mobile-primary.png', width: 1231, height: 738 },
  states: { src: '/zinda/figma-case/mobile-secondary.png', width: 1231, height: 738 },
  chat: { src: '/zinda/figma-case/chat.png', width: 1040, height: 650 },
  documents: [
    { src: '/zinda/figma-case/specifications.jpg', width: 741, height: 768 },
    { src: '/zinda/figma-case/screen-template.png', width: 709, height: 768 },
    { src: '/zinda/figma-case/status-model.png', width: 1147, height: 433 },
  ],
  system: [
    { src: '/zinda/figma-case/ds-nav.png', width: 202, height: 288 },
    { src: '/zinda/figma-case/ds-status.png', width: 202, height: 119 },
    { src: '/zinda/figma-case/ds-currencies.png', width: 539, height: 419 },
    { src: '/zinda/figma-case/ds-template.png', width: 303, height: 229 },
    { src: '/zinda/figma-case/ds-code.png', width: 303, height: 205 },
  ],
}

export function CaseZinda({ story, nextCase }: CaseStudyEdition = {}) {
  const { lang } = useLang()
  const copy = zindaCase[lang]
  const journeyImage = `/zinda/figma-case/journey-diagram-${lang}`
  const chapterContent: Partial<Record<ZindaChapterId, ReactNode>> = {
    research: <CaseStudyEvidence asset={media.research} {...copy.media.research} />,
    architecture: (
      <>
        <picture className={styles.journey}>
          <source media="(max-width: 960px)" srcSet={`${journeyImage}-mobile.webp`} width={720} height={632} />
          <CaseStudyImage asset={{ src: `${journeyImage}.webp`, width: 2240, height: 336 }} alt={copy.journeyAlt} />
        </picture>
        <CaseStudyEvidence asset={media.accounts} {...copy.media.accounts} />
      </>
    ),
    payments: (
      <>
        <CaseStudyEvidence asset={media.mobile} {...copy.media.mobile} />
        <CaseStudyEvidence asset={media.states} {...copy.media.states} />
        <CaseStudyEvidence asset={media.transfer} {...copy.media.transfer} />
      </>
    ),
    system: (
      <>
        <figure className={styles.evidence} aria-label={copy.media.system.alt}>
          <div className={styles.systemGrid}>
            {media.system.map((asset, index) => (
              <CaseStudyImage key={asset.src} asset={asset} alt={copy.systemAlts[index]} />
            ))}
          </div>
          <CaseStudyCaption {...copy.media.system} />
        </figure>
        <CaseStudyEvidence asset={media.chat} {...copy.media.chat} />
        <section className={styles.documentation} aria-labelledby="zinda-documentation-title">
          <h3 id="zinda-documentation-title">{copy.documentation}</h3>
          <p className={styles.documentationNote}>{copy.documentationNote}</p>
          <div className={styles.documents}>
            {media.documents.map((asset, index) => (
              <CaseStudyImage key={asset.src} asset={asset} alt={copy.documentAlts[index]} />
            ))}
          </div>
        </section>
      </>
    ),
  }

  return (
    <CaseStudy
      id="zinda"
      name="Zinda Bank"
      copy={copy}
      story={story}
      hero={media.hero}
      chapters={zindaChapterIds.map((id) => ({ id, ...copy.chapters[id], content: chapterContent[id] }))}
      nextCase={nextCase ?? { href: '#case/uxart', name: 'UXART' }}
    />
  )
}
