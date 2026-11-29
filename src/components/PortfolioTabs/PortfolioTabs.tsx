import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { cases } from '@/data/cases'
import wmtLogo from '@/assets/company/wmt.svg'
import { designEngineerRole, experience, formatExperiencePeriod } from '@/data/experience'
import { useLang, t } from '@/lib/i18n'
import { trackEvent } from '@/lib/analytics'
import { profile } from '@/data/profile'
import { cvDownloads } from '@/data/cvDownloads'
import { MediaGrid } from '@/components/MediaGrid/MediaGrid'
import { CaseShowcase } from '@/components/CaseShowcase/CaseShowcase'
import sectionHeading from '@/components/Experience/SectionHeading.module.css'
import styles from './PortfolioTabs.module.css'

export type PortfolioTab = 'home' | 'work' | 'explorations' | 'about'
export type PortfolioContentTab = Exclude<PortfolioTab, 'home'>

const aboutCopy = {
  ru: [
    'Я занимаюсь дизайном с 16 лет. Начинал с 3D и геймдева: моделировал, собирал сцены и постепенно пришёл к интерфейсам и продуктам.',
    'Интерес к AI появился у меня ещё в начале нынешнего бума — вместе с первыми моделями для генерации изображений. Сначала много экспериментировал с визуалом, а затем начал применять модели в прототипах и продуктовых сценариях.',
    'Сейчас активно работаю с кодовыми моделями: собираю с ними интерфейсы, автоматизирую рутину и быстрее проверяю идеи. Мне интересно находить задачи, где AI не просто выглядит эффектно, а действительно усиливает дизайнера и помогает довести продукт до работающего состояния.',
  ],
  en: [
    'I have been designing since I was 16. I started with 3D and game development—modeling, building scenes, and gradually finding my way into interfaces and products.',
    'I have been exploring AI since the very beginning of its current wave, back when the first image-generation models appeared. I started with visual experiments, then began applying models to prototypes and product workflows.',
    'Today I work extensively with coding models to build interfaces, automate routine work, and test ideas faster. I am interested in finding areas where AI does more than create an impressive demo—where it genuinely augments designers and helps turn an idea into a working product.',
  ],
}

const aboutPhotos = [
  {
    src: '/stickers/self-portrait.webp',
    alt: { ru: 'Тимофей в зеркале', en: 'Timothe in a mirror' },
  },
  {
    src: '/about/hobby1.webp',
    alt: { ru: 'Сноуборды на подъёмнике', en: 'Snowboards on a ski lift' },
  },
  {
    src: '/stickers/device-stack.webp',
    alt: { ru: 'Ноутбук и телефон', en: 'Laptop and phone' },
  },
  {
    src: '/about/hobby2.webp',
    alt: { ru: 'Стол для пинг-понга', en: 'Table tennis table' },
  },
  {
    src: '/stickers/friends-selfie.webp',
    alt: { ru: 'Тимофей с другом', en: 'Timothe with a friend' },
  },
]

function revealStyle(index: number) {
  return { '--reveal-index': index } as CSSProperties
}

function PhotoTrack({ decorative = false }: { decorative?: boolean }) {
  const { lang } = useLang()

  return (
    <div className={styles.photoTrack} aria-hidden={decorative || undefined}>
      {[0, 1, 2, 3, 4].map((copy) => (
        <div
          key={copy}
          className={styles.photoGroup}
          aria-hidden={decorative || copy > 0 || undefined}
        >
          {aboutPhotos.map((photo) => (
            <figure key={photo.src} className={styles.photoCard}>
              <img
                src={photo.src}
                alt={!decorative && copy === 0 ? t(photo.alt, lang) : ''}
                draggable={false}
              />
            </figure>
          ))}
        </div>
      ))}
    </div>
  )
}

function AboutPhotoCarousel() {
  const { lang } = useLang()

  return (
    <section
      className={styles.photoCarousel}
      aria-label={lang === 'ru' ? 'Фотографии' : 'Photos'}
    >
      <div className={styles.photoStage}>
        <div className={styles.photoGlowRail} aria-hidden>
          <PhotoTrack decorative />
        </div>
        <div className={styles.photoSharpRail}>
          <PhotoTrack />
        </div>
        <div className={styles.photoBlurRail} aria-hidden>
          <PhotoTrack decorative />
        </div>
      </div>
    </section>
  )
}

function positionHoverChip(event: PointerEvent<HTMLElement>) {
  const item = event.currentTarget
  if ((event.target as Element).closest('button')) {
    delete item.dataset.chipVisible
    return
  }
  const rect = item.getBoundingClientRect()
  item.style.setProperty('--chip-x', `${event.clientX - rect.left}px`)
  item.style.setProperty('--chip-y', `${event.clientY - rect.top}px`)
  item.dataset.chipVisible = 'true'

  const rail = item.closest<HTMLElement>('[data-work-rail]')
  if (rail) {
    const railRect = rail.getBoundingClientRect()
    const headingRect = item.querySelector('[data-work-item]')?.getBoundingClientRect() ?? rect
    rail.style.setProperty(
      '--rail-y',
      `${headingRect.top - railRect.top + headingRect.height / 2}px`,
    )
    rail.dataset.railActive = 'true'
  }
}

function hideHoverChip(event: PointerEvent<HTMLElement>) {
  delete event.currentTarget.dataset.chipVisible
}

function hideRailIndicator(event: PointerEvent<HTMLDivElement>) {
  delete event.currentTarget.dataset.railActive
}

type WorkProject = {
  id: string
  title?: { ru: string; en: string }
  year?: string
  caseId?: string
  experienceId?: string
  status?: 'NDA' | 'Soon'
  previewImages?: [string, string, string]
}

const workExperienceGroups: Array<{
  id: string
  experienceId?: string
  company?: { ru: string; en: string }
  period?: string
  logo: string
  role?: { ru: string; en: string }
  projects: WorkProject[]
}> = [
  {
    id: 'notype',
    company: { ru: 'Свой продукт', en: 'My product' },
    logo: '/notype/icon.png',
    role: { ru: 'Дизайн и разработка', en: 'Design and development' },
    period: '2026',
    projects: [
      {
        id: 'notype',
        title: { ru: 'No Type. Голосовой ввод', en: 'No Type. Voice typing' },
        year: '2026',
        status: 'Soon',
      },
    ],
  },
  {
    id: 'wmt',
    experienceId: 'wmt',
    logo: wmtLogo,
    role: designEngineerRole,
    projects: [
      {
        id: 'relevanter',
        title: {
          ru: 'Relevanter. AI-рекрутинг',
          en: 'Relevanter. AI recruiting',
        },
        year: '2025 — 2026',
        status: 'NDA',
      },
      {
        id: 'neurokey',
        title: {
          ru: 'НейроКлюч. Корпоративный доступ к AI-моделям',
          en: 'NeuroKey. Enterprise access to AI models',
        },
        year: '2025 — 2026',
        status: 'NDA',
      },
    ],
  },
  {
    id: 'uxart',
    experienceId: 'uxart',
    logo: '/company-favicons/uxart-current.svg?v=20260726-3',
    projects: [
      {
        id: 'ovork',
        caseId: 'ovork',
        experienceId: 'ovork',
        title: {
          ru: 'ОВорк. Кошелёк, выплаты и ФНС',
          en: 'OVork. Wallet, payouts, and tax requirements',
        },
      },
      {
        id: 'uxart-ai',
        caseId: 'uxart',
        title: {
          ru: 'UXART. AI-прототипы как стандарт студии',
          en: 'UXART. AI prototypes as a studio standard',
        },
        year: '2025',
      },
      {
        id: 'combogpt',
        experienceId: 'combogpt',
        title: {
          ru: 'ComboGPT. AI-агрегатор 0→1',
          en: 'ComboGPT. AI aggregator 0→1',
        },
        status: 'Soon',
      },
      {
        id: 'zinda',
        caseId: 'zinda',
        experienceId: 'zinda',
        year: '2023 — 2024',
        title: {
          ru: 'Zinda. Новый B2B-банк для бизнеса',
          en: 'Zinda. A new B2B bank for business',
        },
      },
    ],
  },
]

const experienceById = new Map(experience.map((item) => [item.id, item]))

function workPeriod(
  experienceId: string,
  lang: 'ru' | 'en',
  includeDuration = true,
) {
  const item = experienceById.get(experienceId)
  return item ? formatExperiencePeriod(item.period, lang, includeDuration) : ''
}

export function PortfolioTabs({
  activeTab,
}: {
  activeTab: PortfolioContentTab
}) {
  const { lang } = useLang()
  const isWorkPage = activeTab === 'work'

  return (
    <main
      className={styles.section}
      aria-label={lang === 'ru' ? 'Портфолио' : 'Portfolio'}
    >
      <div
        id={`panel-${activeTab}`}
        className={styles.panel}
        role={isWorkPage ? undefined : 'tabpanel'}
        aria-labelledby={isWorkPage ? undefined : `tab-${activeTab}`}
      >
        {isWorkPage && <WorkList />}
        {activeTab === 'explorations' && <MediaGrid />}
        {activeTab === 'about' && <About />}
      </div>
    </main>
  )
}

function About() {
  const { lang } = useLang()
  const links = [
    { label: 'Telegram', href: profile.telegram, external: true },
    { label: 'Email', href: `mailto:${profile.email}`, external: false },
    { label: 'GitHub', href: profile.links.claudeSkills, external: true },
    { label: 'CV', href: cvDownloads[lang].href, external: false, download: cvDownloads[lang].filename },
  ]

  return (
    <>
      <div className={styles.about}>
        <AboutPhotoCarousel />

        <div
          className={`${styles.connect} ${styles.revealBlock}`}
          style={revealStyle(1)}
        >
          <p className={styles.connectLabel}>
            {lang === 'ru' ? 'Связаться' : 'Connect'}
          </p>
          <ul className={styles.connectList}>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  className={styles.connectLink}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  {...(link.download ? { download: link.download } : {})}
                  onClick={() =>
                    trackEvent('contact_social_clicked', {
                      contact_target: link.label.toLowerCase(),
                    })
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.aboutCopy}>
          {aboutCopy[lang].map((paragraph, index) => (
            <p
              key={index}
              className={styles.revealBlock}
              style={revealStyle(index + 2)}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </>
  )
}

type WorkProjectRowProps = {
  project: WorkProject
  title: string
  children: ReactNode
  compact?: boolean
}

function WorkProjectRow(props: WorkProjectRowProps) {
  // Case previews are an unfinished local experiment. Production keeps the
  // compact list until the previews are ready to publish.
  if (import.meta.env.DEV && !props.compact) return <WorkProjectPreview {...props} />

  return (
    <div className={styles.workProject} data-project-row={props.project.id}
      onPointerEnter={positionHoverChip}
      onPointerMove={positionHoverChip}
      onPointerLeave={hideHoverChip}>
      {props.children}
    </div>
  )
}

function WorkProjectPreview({ project, title, children }: WorkProjectRowProps) {
  const { lang } = useLang()
  const [selected, setSelected] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(() =>
    typeof document === 'undefined' || !document.hidden,
  )
  const previewId = useId()
  const rowRef = useRef<HTMLDivElement>(null)
  const playing = inView && pageVisible

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.1,
    })
    observer.observe(row)
    const syncVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  const selectPreview = (index: number) => {
    setSelected(index)
    setCycle((current) => current + 1)
  }
  const previewLabel = (index: number) => lang === 'ru'
    ? `${title}: превью ${index + 1}`
    : `${title}: preview ${index + 1}`
  const selectedImage = project.previewImages?.[selected]

  return (
    <div ref={rowRef} className={styles.workProject} data-project-row={project.id}
      onPointerEnter={positionHoverChip}
      onPointerMove={positionHoverChip}
      onPointerLeave={hideHoverChip}>
      <div className={styles.workRow}>
        {children}
        <div className={styles.workPreviews} role="group"
          aria-label={lang === 'ru' ? `Превью: ${title}` : `Previews: ${title}`}>
          {[0, 1, 2].map((index) => (
            <button key={index} type="button" className={styles.previewThumb}
              aria-label={previewLabel(index)}
              aria-pressed={selected === index}
              aria-controls={previewId}
              onClick={() => selectPreview(index)}>
              <span className={styles.previewFrame}>
                {project.previewImages?.[index] && (
                  <img src={project.previewImages[index]} alt="" loading="lazy" />
                )}
                {selected === index && (
                  <svg key={cycle} className={styles.previewProgress} viewBox="0 0 64 36" aria-hidden>
                    <path d="M32 .75H58A5.25 5.25 0 0 1 63.25 6V30A5.25 5.25 0 0 1 58 35.25H6A5.25 5.25 0 0 1 .75 30V6A5.25 5.25 0 0 1 6 .75H32"
                      pathLength={100}
                      style={{ animationPlayState: playing ? 'running' : 'paused' }}
                      onAnimationEnd={() => selectPreview((selected + 1) % 3)} />
                  </svg>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div id={previewId} className={styles.previewExpanded}
        role="region" aria-label={previewLabel(selected)} aria-live="off">
        <div className={`${styles.previewFrame} ${styles.previewFull}`}>
          {selectedImage && <img src={selectedImage} alt={previewLabel(selected)} />}
        </div>
      </div>
    </div>
  )
}

function getProjectCase(project: WorkProject) {
  return project.caseId ? cases.find((study) => study.id === project.caseId) : undefined
}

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

function WorkList() {
  const { lang } = useLang()

  return (
    <section className={styles.workGroup}>
      <div className={styles.jobList}>
        {workExperienceGroups.map((job, jobIndex) => (
          <section key={job.id} className={styles.job}>
            <div
              className={`${styles.jobHeader} ${styles.revealBlock}`}
              style={revealStyle(jobIndex * 2)}
            >
              <div className={styles.jobCompany}>
                <img
                  className={styles.jobLogo}
                  src={job.logo}
                  alt=""
                  aria-hidden
                  data-brand={job.id}
                />
                <p>
                  {job.company
                    ? t(job.company, lang)
                    : job.experienceId
                      ? experienceById.get(job.experienceId)?.company[lang] ?? job.id
                      : job.id}
                </p>
              </div>
              <p className={styles.jobRole}>
                {job.role
                  ? t(job.role, lang)
                  : job.experienceId && experienceById.get(job.experienceId)
                  ? t(experienceById.get(job.experienceId)!.category, lang)
                  : ''}
              </p>
              <p className={styles.jobPeriod}>
                {job.period ?? (job.experienceId ? workPeriod(job.experienceId, lang) : '')}
              </p>
            </div>

            <div
              className={`${styles.jobProjects} ${styles.revealBlock}`}
              style={revealStyle(jobIndex * 2 + 1)}
              data-work-rail
              onPointerLeave={hideRailIndicator}
            >
              {job.projects.map((project) => {
                const study = getProjectCase(project)
                const title = project.title
                  ? t(project.title, lang)
                  : study
                    ? t(study.title, lang)
                    : project.id
                const year =
                  project.year ??
                  (project.experienceId
                    ? workPeriod(project.experienceId, lang, false)
                    : study?.year)
                const unavailable = !study || Boolean(study.disabled)
                const chipLabel =
                  project.status === 'Soon'
                    ? 'Soon'
                    : project.status === 'NDA' || study?.disabled
                      ? 'NDA'
                      : lang === 'ru'
                        ? 'Открыть'
                        : 'Open'
                const content = (
                  <>
                    <span className={styles.workTitleRow}>
                      <span className={styles.workTitle}>{title}</span>
                      {chipLabel === 'NDA' && <span className={styles.ndaBadge} aria-hidden>NDA</span>}
                    </span>
                    {year && (
                      <span className={styles.workMeta}>{year}</span>
                    )}
                    {chipLabel !== 'NDA' && (
                      <span className={styles.hoverChip} aria-hidden>{chipLabel}</span>
                    )}
                  </>
                )

                const link = unavailable ? (
                    <div
                      className={styles.workItem}
                      data-disabled
                      data-work-item
                      data-project={project.id}
                      role="link"
                      aria-disabled="true"
                      aria-label={`${title} — ${chipLabel}`}
                      tabIndex={0}
                    >
                      {content}
                    </div>
                  ) : (
                  <a
                    className={styles.workItem}
                    data-work-item
                    data-project={project.id}
                    href={`#case/${study.id}`}
                    onClick={() =>
                      trackEvent('case_opened', {
                        case_id: study.id,
                        target: 'portfolio_work_tab',
                      })
                    }
                  >
                    {content}
                  </a>
                )

                return (
                  <WorkProjectRow
                    key={project.id}
                    project={project}
                    title={title}
                    compact={chipLabel === 'NDA'}
                  >
                    {link}
                  </WorkProjectRow>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
