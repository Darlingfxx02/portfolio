import { cases } from '@/data/cases'
import wmtLogo from '@/assets/company/wmt.svg'
import { designEngineerRole, experience } from '@/data/experience'

export type WorkProject = {
  id: string
  title?: { ru: string; en: string }
  year?: string
  caseId?: string
  experienceId?: string
  status?: 'NDA' | 'Soon'
  previewImages?: [string, string, string]
}

export const workExperienceGroups: Array<{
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

export const experienceById = new Map(experience.map((item) => [item.id, item]))

export function getProjectCase(project: WorkProject) {
  return project.caseId ? cases.find((study) => study.id === project.caseId) : undefined
}
