import type { Loc } from '@/lib/i18n'
import type { RibbonPalette } from '@/components/HomeGradient/ribbonGradient'

export type CaseStudy = {
  id: string
  name: string
  title: Loc
  year: string
  category: Loc
  /** One-line outcome used for accessible labels and optional future surfaces. */
  outcome?: Loc
  summary?: Loc
  skyPalette?: RibbonPalette
  /** Disabled cases are visible but unavailable to open, e.g. under NDA. */
  disabled?: boolean
  /** Optional cover image URL; empty slot shown when absent. */
  image?: string
  /** Multiple phone screens, shown side-by-side (mobile cases). */
  images?: string[]
  /** Device frame the interface is shown inside. Defaults to laptop. */
  device?: 'laptop' | 'phone'
}

export const uxartCover = '/cases/case-cover-uxart-desktop.webp'
export const zindaCover = '/cases/case-cover-zinda-dresser.webp'

export const cases: CaseStudy[] = [
  {
    id: 'ovork',
    name: 'OVork',
    title: { ru: 'ОВорк. Кошелёк, выплаты и ФНС', en: 'OVork. Wallet, payouts, and tax requirements' },
    year: '2024 — 2025',
    category: { ru: 'NDA', en: 'NDA' },
    summary: { ru: 'Смены, кошелёк и выплаты', en: 'Shifts, wallet, and payouts' },
    image: '/cases/case-cover-ovork-nda.webp',
    disabled: true,
  },
  {
    id: 'uxart',
    name: 'UXART',
    title: {
      ru: 'UXART. Из AI-экспериментов — в процесс студии',
      en: 'UXART. From AI experiments to a studio workflow',
    },
    year: '2025',
    category: { ru: 'AI · Процессы', en: 'AI · Process' },
    summary: { ru: 'AI-прототипы для пресейла студии', en: 'AI prototypes for studio presales' },
    outcome: {
      ru: 'Пилот генератора КП, live-прототипы, human review и выигранный следующий пресейл.',
      en: 'A proposal-generator pilot, live prototypes, human review, and the next presale won.',
    },
    image: uxartCover,
    skyPalette: ['178 178 178', '151 151 151', '184 184 184', '102 102 102'],
    device: 'laptop',
  },
  {
    id: 'zinda',
    name: 'Zinda Bank',
    title: {
      ru: 'Zinda. Банк для управления несколькими компаниями',
      en: 'Zinda. Business banking for multi-company teams',
    },
    year: '2023 — 2024',
    category: { ru: 'Финтех · Product Design', en: 'Fintech · Product Design' },
    summary: {
      ru: 'Счета и платежи для нескольких компаний',
      en: 'Accounts and payments for multi-company teams',
    },
    outcome: {
      ru: 'Счета, платежи и доступы в одном контексте компании. Передача в разработку за четыре месяца.',
      en: 'Company accounts, payments and permissions in one product. Engineering handoff in four months.',
    },
    image: zindaCover,
    skyPalette: ['168 128 248', '128 64 255', '152 104 255', '184 152 248'],
    device: 'laptop',
  },
  {
    id: 'rcon',
    name: 'Rcon',
    title: { ru: 'Rcon. Продукт под NDA', en: 'Rcon. Product under NDA' },
    year: '—',
    category: { ru: 'NDA', en: 'NDA' },
    outcome: {
      ru: 'Кейс под NDA — покажу и разберу на звонке.',
      en: 'Under NDA — full walk-through on a call.',
    },
    image: '/cases/case-cover-rcon.png',
    disabled: true,
  },
]
