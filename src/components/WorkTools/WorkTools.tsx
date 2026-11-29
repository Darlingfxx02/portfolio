import type { ReactNode } from 'react'
import { GithubLogo } from '@phosphor-icons/react'
import { EntryDetails } from '@/components/Experience/EntryDetails'
import sectionHeading from '@/components/Experience/SectionHeading.module.css'
import { t, useLang, type Loc } from '@/lib/i18n'
import { useTheme } from '@/lib/theme'
import styles from './WorkTools.module.css'

const tools: { name: string; icon: ReactNode; lightIcon?: string; description: Loc }[] = [
  {
    name: 'Figma',
    icon: '/stickers/figma-icon.webp',
    description: { ru: 'Макеты и UI-киты', en: 'Mockups and UI kits' },
  },
  {
    name: 'Codex',
    icon: '/stickers/codex-icon-small.webp',
    lightIcon: '/stickers/codex-icon-dark-small.webp',
    description: { ru: 'Код и ревью', en: 'Coding and review' },
  },
  {
    name: 'Claude',
    icon: '/stickers/claude-icon.webp',
    description: { ru: 'Брифы и прототипы', en: 'Briefs and prototypes' },
  },
  {
    name: 'GitHub',
    icon: <GithubLogo color="var(--text)" size={20} weight="fill" />,
    description: { ru: 'Версии и демо', en: 'Versions and demos' },
  },
  {
    name: 'Blender',
    icon: '/tools-icons/blender.webp',
    description: { ru: 'Модели и рендер', en: 'Modeling and rendering' },
  },
  {
    name: 'Hi3D',
    icon: '/tools-icons/hi3d.webp',
    description: { ru: 'Генерация 3D', en: 'Image to 3D' },
  },
  {
    name: 'Three.js',
    icon: '/tools-icons/three-dark.webp',
    lightIcon: '/tools-icons/three-light.webp',
    description: { ru: '3D и шейдеры в вебе', en: 'Web 3D and shaders' },
  },
  {
    name: 'React',
    icon: '/tools-icons/react.webp',
    description: { ru: 'UI на TypeScript', en: 'UI in TypeScript' },
  },
  {
    name: 'Storybook',
    icon: '/tools-icons/storybook.webp',
    description: { ru: 'Состояния UI', en: 'UI component states' },
  },
  {
    name: 'Playwright',
    icon: '/tools-icons/playwright.webp',
    description: { ru: 'Тесты в браузере', en: 'Browser tests' },
  },
]

export function WorkTools() {
  const { lang } = useLang()
  const { theme } = useTheme()

  return (
    <section className={styles.section} aria-labelledby="home-tools-heading">
      <h2 className={sectionHeading.heading} id="home-tools-heading">
        {lang === 'ru' ? 'Инструменты' : 'Tools'}
      </h2>
      <div className={styles.grid}>
        {tools.map(({ name, icon, lightIcon, description }) => (
          <EntryDetails
            key={name}
            className={styles.tile}
            icon={theme === 'light' ? lightIcon ?? icon : icon}
            title={name}
            description={t(description, lang)}
          />
        ))}
      </div>
    </section>
  )
}
