import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { ArrowUpRight, CalendarBlank, TreeStructure, User } from '@phosphor-icons/react'
import { CaseImageZoom } from './CaseImageZoom'
import { useCaseAdvance } from './useCaseAdvance'
import styles from './CaseStudy.module.css'

const overviewEntries = [
  { id: 'role', Icon: User },
  { id: 'scope', Icon: TreeStructure },
  { id: 'delivery', Icon: CalendarBlank },
] as const

type Statement = { lead: ReactNode; body: ReactNode }
type OutlineEntry = { id: string; nav: string }

export type CaseStudyAsset = { src: string; width: number; height: number }

export type CaseStudyCopy = {
  title: ReactNode
  intro: ReactNode
  overview: Record<(typeof overviewEntries)[number]['id'], { label: string; value: string }>
  heroAlt: string
  context: Statement
  contents: string
  overviewLabel: string
  allCases: string
  nextCase: string
}

type CaseStudyChapter = OutlineEntry & Statement & {
  title: string
  content?: ReactNode
}

type NextCase = { href: string; name: string; advanceOnScroll?: boolean }

// A shorter edition can reuse the original illustrations by chapter ID.
export type CaseStudyEdition = {
  story?: Pick<CaseStudyCopy, 'title' | 'intro' | 'context'> & { chapters: CaseStudyChapter[] }
  nextCase?: NextCase
}

export function CaseStudy({ id, name, copy, hero, heroContent, chapters: original, story, nextCase }: {
  id: string
  name: string
  copy: CaseStudyCopy
  hero: CaseStudyAsset
  heroContent?: ReactNode
  chapters: CaseStudyChapter[]
  story?: CaseStudyEdition['story']
  nextCase: NextCase
}) {
  const mainRef = useRef<HTMLElement>(null)
  const { title, intro, context } = story ?? copy
  const chapters = story?.chapters.map((chapter) => ({
    ...chapter,
    content: chapter.content === undefined
      ? original.find(({ id }) => id === chapter.id)?.content
      : chapter.content,
  })) ?? original
  const overviewId = `${id}-overview`
  const outline = [
    { id: overviewId, nav: copy.overviewLabel },
    ...chapters.map((chapter) => ({ id: `${id}-${chapter.id}`, nav: chapter.nav })),
  ]

  return (
    <CaseImageZoom className={styles.page}>
      <main className={styles.main} data-case={id} ref={mainRef}>
        <header id={overviewId} className={styles.intro}>
          <p className={styles.identity}>{name}</p>
          <div className={styles.copy}>
            <h1 id={`${overviewId}-title`} tabIndex={-1}>{title}</h1>{' '}
            <p>{intro}</p>
          </div>

          <dl className={styles.overview}>
            {overviewEntries.map(({ id, Icon }) => {
              const { label, value } = copy.overview[id]
              return (
                <div key={id}>
                  <dt className={styles.overviewLabel}>{label}</dt>
                  <dd className={styles.overviewValue}>
                    <Icon size={18} aria-hidden="true" />
                    <span>{value}</span>
                  </dd>
                </div>
              )
            })}
          </dl>
        </header>

        <figure className={styles.hero}>
          {heroContent ?? <CaseStudyImage asset={hero} alt={copy.heroAlt} eager />}
        </figure>

        <div className={styles.story}>
          <ChapterNavigation label={copy.contents} entries={outline} mainRef={mainRef} />
          <div>
            <div className={styles.context}>
              <CaseStatement {...context} />
            </div>
            {chapters.map((chapter) => {
              const sectionId = `${id}-${chapter.id}`
              const titleId = `${sectionId}-title`
              return (
                <section key={sectionId} id={sectionId} className={styles.chapter} aria-labelledby={titleId}>
                  <h2 className={styles.chapterTitle} id={titleId} tabIndex={-1}>{chapter.title}</h2>
                  <CaseStatement lead={chapter.lead} body={chapter.body} />
                  {chapter.content}
                </section>
              )
            })}
          </div>
        </div>

        <CaseStudyFooter allCases={copy.allCases} label={copy.nextCase} nextCase={nextCase} />
      </main>
    </CaseImageZoom>
  )
}

function ChapterNavigation({ label, entries, mainRef }: {
  label: string
  entries: OutlineEntry[]
  mainRef: RefObject<HTMLElement | null>
}) {
  const [current, setCurrent] = useState(entries[0].id)

  useEffect(() => {
    const sections = [...entries].reverse().map(({ id }) => ({
      id,
      element: mainRef.current?.querySelector<HTMLElement>(`#${id}`),
    }))
    let frame = 0

    const update = () => {
      frame = 0
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        setCurrent(sections[0].id)
        return
      }

      const readingLine = Math.min(window.innerHeight / 3, 180)
      const active = sections.find(({ element }) => element && element.getBoundingClientRect().top <= readingLine)
      setCurrent(active?.id ?? entries[0].id)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [entries, mainRef])

  return (
    <nav className={styles.outline} aria-label={label}>
      <ul>
        {entries.map(({ id, nav }) => (
          <li key={id}>
            <button
              type="button"
              aria-current={current === id ? 'location' : undefined}
              aria-controls={id}
              onClick={() => {
                const section = mainRef.current?.querySelector<HTMLElement>(`#${id}`)
                section?.querySelector<HTMLElement>(`#${id}-title`)?.focus({ preventScroll: true })
                section?.scrollIntoView({ block: 'start' })
              }}
            >
              <span className={styles.outlineLabel}>
                <span className={styles.outlineText}>{nav}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function CaseStatement({ lead, body }: Statement) {
  return (
    <div className={styles.statement}>
      <p>{lead}</p>
      <p>{body}</p>
    </div>
  )
}

function CaseStudyFooter({ allCases, label, nextCase }: { allCases: string; label: string; nextCase: NextCase }) {
  const progress = useCaseAdvance(nextCase.advanceOnScroll ? nextCase.href : undefined)

  return (
    <footer className={styles.footer}>
      <a href="#work">{allCases}</a>
      <a
        href={nextCase.href}
        className={nextCase.advanceOnScroll ? 'case-narrative-footer__next' : undefined}
        data-pending={progress > 0 || undefined}
        style={nextCase.advanceOnScroll ? { '--case-progress': progress } as CSSProperties : undefined}
      >
        <span>{label}</span>
        <span className={styles.nextCaseLink}>{nextCase.name} <ArrowUpRight size={14} aria-hidden="true" /></span>
      </a>
    </footer>
  )
}

export function CaseStudyImage({ asset, alt, eager = false }: { asset: CaseStudyAsset; alt: string; eager?: boolean }) {
  return (
    <img {...asset} alt={alt} data-case-zoom="on" loading={eager ? 'eager' : 'lazy'} decoding="async" />
  )
}

export function CaseStudyEvidence({ asset, alt, caption, detail }: {
  asset: CaseStudyAsset
  alt: string
  caption: string
  detail: ReactNode
}) {
  return (
    <figure className={styles.evidence}>
      <CaseStudyImage asset={asset} alt={alt} />
      <CaseStudyCaption caption={caption} detail={detail} />
    </figure>
  )
}

export function CaseStudyCaption({ caption, detail }: { caption: string; detail: ReactNode }) {
  return (
    <figcaption className={styles.evidenceCaption}>
      <span>{caption}</span>
      <span>{detail}</span>
    </figcaption>
  )
}
