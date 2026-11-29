import type { Lang } from '@/lib/i18n'

export const zindaChapterIds = ['research', 'architecture', 'payments', 'system', 'outcome'] as const

export type ZindaChapterId = (typeof zindaChapterIds)[number]

type Chapter = {
  nav: string
  title: string
  lead: string
  body: string
}

type Evidence = {
  alt: string
  caption: string
  detail: string
}

type CaseCopy = {
  title: string
  intro: string
  heroAlt: string
  context: { lead: string; body: string }
  overview: Record<'role' | 'scope' | 'delivery', { label: string; value: string }>
  contents: string
  overviewLabel: string
  chapters: Record<ZindaChapterId, Chapter>
  journeyAlt: string
  media: Record<'research' | 'accounts' | 'transfer' | 'mobile' | 'states' | 'system' | 'chat', Evidence>
  documentation: string
  documentationNote: string
  documentAlts: string[]
  systemAlts: string[]
  allCases: string
  nextCase: string
}

export const zindaCase = {
  en: {
    title: 'One bank for multiple companies.',
    intro: 'For business owners and accountants in Tajikistan.',
    heroAlt: 'Zinda’s desktop dashboard with balances and company accounts',
    context: {
      lead: 'I joined after three concepts had been rejected.',
      body: 'I was responsible for the product architecture, core banking flows, MVP scope, UI kit and mobile app.',
    },
    overview: {
      role: { label: 'My role', value: 'Product Designer' },
      scope: { label: 'My scope', value: 'Architecture, MVP and mobile design' },
      delivery: { label: 'Delivery', value: '4 months to engineering handoff' },
    },
    contents: 'On this page',
    overviewLabel: 'Overview',
    chapters: {
      research: {
        nav: 'Research',
        title: 'Research',
        lead: 'The first screen needed to show the state of the business at a glance.',
        body: 'I interviewed four business owners and four accountants. They needed to check balances as soon as they signed in and switch between companies quickly.',
      },
      architecture: {
        nav: 'Account architecture',
        title: 'Account architecture',
        lead: 'The selected company set the context for the whole bank.',
        body: 'I kept the dashboard, payments, profile and support in the same company context. We focused the MVP on everyday banking and scheduled lending for a later release.',
      },
      payments: {
        nav: 'Payments',
        title: 'Payments',
        lead: 'On mobile, each payment step had one action.',
        body: 'I designed a short flow from choosing an account to confirming the transfer. The confirmation and transaction history showed the payment status and the next available action.',
      },
      system: {
        nav: 'Design system',
        title: 'Design system',
        lead: 'One UI kit connected web, mobile and both themes.',
        body: 'Shared components gave navigation, currencies and payment statuses the same meaning across the product. The support chat used the same status and attachment patterns.',
      },
      outcome: {
        nav: 'Outcome',
        title: 'Outcome',
        lead: 'I handed the prototypes and specifications to engineering in four months. The team later launched the bank.',
        body: 'On Zinda, I took responsibility for the product architecture and led the mobile design independently.',
      },
    },
    journeyAlt: 'An everyday banking journey. Switch company, check balances, make a payment, and track its status.',
    media: {
      research: {
        alt: 'Competitor comparison across local and international banking products',
        caption: 'Competitor audit by task',
        detail: 'I compared how people find balances, make payments and get support across Revolut, Wise, Alfa, T-Bank and local products.',
      },
      accounts: {
        alt: 'Zinda desktop dashboard with company accounts, balances and exchange rates',
        caption: 'Company dashboard',
        detail: 'The dashboard brings balances, accounts and exchange rates together for the active company.',
      },
      transfer: {
        alt: 'Account transfer specification and flow diagram',
        caption: 'Transfer flow, permissions and errors',
        detail: 'The specification links entry points, roles, branches and errors to the screens where they occur.',
      },
      mobile: {
        alt: 'Mobile design mockups for the dashboard, payments and currency exchange',
        caption: 'Mobile dashboard, payments and exchange',
        detail: 'Payments and currency exchange start from the same company dashboard as balances and recent events.',
      },
      states: {
        alt: 'Mobile design mockups for payment confirmation, company settings and transaction history',
        caption: 'Confirmation, company profile and history',
        detail: 'Confirmation shows the payment status and history keeps the details available for later.',
      },
      system: {
        alt: 'Zinda’s shared UI kit',
        caption: 'Navigation, statuses and currency components',
        detail: 'The documentation records component rules and implementation examples.',
      },
      chat: {
        alt: 'Zinda web support chat with conversation status and attachments',
        caption: 'Web support chat',
        detail: 'Requests, attachments and quick actions follow the same conventions as the rest of the bank.',
      },
    },
    documentation: 'Handoff specifications',
    documentationNote: 'The documentation links each flow to its screens, user roles, dependencies and edge cases. The team could use the same format for new modules.',
    documentAlts: ['Specifications for banking modules', 'Screen documentation template', 'Transfer statuses and related flows'],
    systemAlts: ['Navigation components', 'Payment status components', 'Currency display components', 'Component documentation template', 'Component implementation notes'],
    allCases: 'All cases',
    nextCase: 'Next case',
  },
  ru: {
    title: 'Один банк для нескольких компаний.',
    intro: 'Для предпринимателей и бухгалтеров в Таджикистане.',
    heroAlt: 'Главная веб-банка Zinda с остатками и счетами компаний',
    context: {
      lead: 'Я присоединился к проекту после трёх отклонённых концепций.',
      body: 'Отвечал за архитектуру продукта, основные банковские сценарии, состав MVP, UI-кит и мобильное приложение.',
    },
    overview: {
      role: { label: 'Моя роль', value: 'Продуктовый дизайнер' },
      scope: { label: 'Моя зона', value: 'Архитектура, MVP и приложение' },
      delivery: { label: 'Срок', value: '4 месяца до передачи в разработку' },
    },
    contents: 'В этом кейсе',
    overviewLabel: 'Обзор',
    chapters: {
      research: {
        nav: 'Исследование',
        title: 'Исследование',
        lead: 'Состояние бизнеса нужно было видеть уже на первом экране.',
        body: 'Я поговорил с четырьмя владельцами бизнеса и четырьмя бухгалтерами. Им было важно сразу видеть остатки и быстро переключаться между компаниями.',
      },
      architecture: {
        nav: 'Архитектура счетов',
        title: 'Архитектура счетов',
        lead: 'Выбранная компания задавала контекст всего банка.',
        body: 'Я связал главную, платежи, профиль и поддержку с активной компанией. В MVP вошли повседневные операции, а кредиты мы запланировали на следующий этап.',
      },
      payments: {
        nav: 'Платежи',
        title: 'Платежи',
        lead: 'В мобильном платеже на каждом шаге было одно действие.',
        body: 'Я разложил сценарий от выбора счёта до подтверждения перевода. На экране результата виден статус платежа, а в истории можно вернуться к его деталям.',
      },
      system: {
        nav: 'Дизайн-система',
        title: 'Дизайн-система',
        lead: 'Один UI-кит связал веб, приложение и обе темы.',
        body: 'Навигация, валюты и статусы платежей работают по общим правилам. Те же паттерны для статусов и вложений я использовал в чате поддержки.',
      },
      outcome: {
        nav: 'Результат',
        title: 'Результат',
        lead: 'Через четыре месяца я передал прототипы и спецификации в разработку. Позже команда выпустила банк.',
        body: 'В Zinda я взял на себя архитектуру всего продукта и самостоятельно вёл мобильное направление.',
      },
    },
    journeyAlt: 'Обычный сценарий работы с банком. Сменить компанию, проверить остатки, провести платёж и узнать его статус.',
    media: {
      research: {
        alt: 'Сравнение локальных и международных банковских продуктов',
        caption: 'Сравнение банков по сценариям',
        detail: 'Изучил, как устроены главная, платежи и поддержка в Revolut, Wise, Альфе, Т-Банке и локальных продуктах.',
      },
      accounts: {
        alt: 'Главная веб-банка Zinda со счетами компаний, остатками и курсами валют',
        caption: 'Главная выбранной компании',
        detail: 'На одном экране собраны остатки, счета и курсы валют в контексте активной компании.',
      },
      transfer: {
        alt: 'Спецификация и схема перевода между счетами',
        caption: 'Сценарий перевода, права и ошибки',
        detail: 'В схеме связаны точки входа, роли, ветвления и ошибки с экранами, где они возникают.',
      },
      mobile: {
        alt: 'Мобильные макеты главной, платежей и обмена валют',
        caption: 'Главная, платежи и обмен в приложении',
        detail: 'Платежи и обмен начинаются с той же главной компании, где видны остатки и последние события.',
      },
      states: {
        alt: 'Мобильные макеты подтверждения платежа, настроек компании и истории операций',
        caption: 'Подтверждение платежа, профиль и история',
        detail: 'Подтверждение показывает статус платежа, а история сохраняет его детали.',
      },
      system: {
        alt: 'Общий UI-кит Zinda',
        caption: 'Навигация, статусы и отображение валют',
        detail: 'В документации собраны правила и примеры реализации компонентов.',
      },
      chat: {
        alt: 'Веб-чат Zinda со статусом обращения и вложениями',
        caption: 'Чат поддержки в вебе',
        detail: 'Обращения, вложения и быстрые действия оформлены по общим правилам продукта.',
      },
    },
    documentation: 'Спецификации для разработки',
    documentationNote: 'В документации сценарии связаны с экранами, ролями, зависимостями и граничными случаями. Команда могла использовать тот же формат для новых модулей.',
    documentAlts: ['Спецификации разделов банка', 'Шаблон описания экрана', 'Статусы переводов и связанные сценарии'],
    systemAlts: ['Компоненты навигации', 'Компоненты статусов платежей', 'Компоненты отображения валют', 'Шаблон документации компонента', 'Описание реализации компонента'],
    allCases: 'К кейсам',
    nextCase: 'Следующий кейс',
  },
} satisfies Record<Lang, CaseCopy>
