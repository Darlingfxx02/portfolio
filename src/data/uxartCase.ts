import type { CaseStudyCopy } from '@/components/cases/CaseStudy'
import type { Lang } from '@/lib/i18n'

export const uxartChapterIds = ['audit', 'proposal', 'presale', 'adoption', 'outcome'] as const

type ChapterId = (typeof uxartChapterIds)[number]
type ChapterCopy = { nav: string; title: string; lead: string; body: string }
type Caption = { caption: string; detail: string }
type Evidence = Caption & { alt: string }

type UxartCopy = CaseStudyCopy & {
  chapters: Record<ChapterId, ChapterCopy>
  framework: {
    title: string
    steps: Array<{ name: string; detail: string }>
  }
  media: {
    presale: Caption & { alts: [string, string] }
    floorPlan: Evidence
    complex: Evidence
    pricing: Evidence
    news: Evidence
  }
}

export const uxartCase = {
  ru: {
    title: 'Из AI-экспериментов — в рабочий процесс студии.',
    intro: 'Генератор коммерческих предложений, интерактивные пресейлы и фреймворк оценки автоматизации.',
    heroAlt: 'Финальная главная страница сайта Приморских бань',
    overview: {
      role: { label: 'Моя роль', value: 'Продуктовый дизайнер' },
      scope: { label: 'Моя зона', value: 'Процессы и прототипы' },
      delivery: { label: 'Год', value: '2025' },
    },
    context: {
      lead: 'Генеративный AI уже использовался отдельными сотрудниками, но не был частью рабочего процесса студии.',
      body: 'Эксперименты давали локальный эффект и зависели от личной инициативы. Я искал повторяемые операции, в которых автоматизация могла бы помочь команде, и определял, как проверять и передавать результат.',
    },
    contents: 'В этом кейсе',
    overviewLabel: 'Обзор',
    chapters: {
      audit: {
        nav: 'Аудит',
        title: 'Аудит процесса',
        lead: 'Я разложил жизненный цикл проекта на лид, пресейл, коммерческое предложение, исследование, дизайн и передачу результата.',
        body: 'Для каждого этапа оценивал ручные затраты, повторяемость, цену ошибки и стабильность контекста. Подготовка КП подходила для автоматизации благодаря стабильному шаблону, а для стратегических лидов мы проверили интерактивный пресейл.',
      },
      proposal: {
        nav: 'Генератор КП',
        title: 'Генератор коммерческих предложений',
        lead: 'Мы создали микросервис, который превращал клиентский бриф в коммерческое предложение по существующему Excel-шаблону.',
        body: 'Модель разбирала неструктурированный бриф, а расчёты шли по правилам студии. Я описал требования, исключения и критерии готовности. Техническую реализацию собирали вместе с разработкой. Перед отправкой менеджер проверял документ и итоговую оценку.',
      },
      presale: {
        nav: 'Пресейл',
        title: 'Интерактивный пресейл',
        lead: 'Для приоритетных лидов мы за 3–4 дня собирали живой прототип в дополнение к презентации и коммерческому предложению.',
        body: 'Claude Artifacts и генерация изображений ускоряли сборку, а GitHub Pages давал клиенту ссылку на прототип. До показа команда проверяла основной сценарий, бренд, контент и работу на устройстве клиента.',
      },
      adoption: {
        nav: 'Внедрение',
        title: 'Фреймворк и внедрение',
        lead: 'Я оформил фреймворк оценки автоматизаций и провёл обучение команды.',
        body: 'Я зафиксировал единый источник правды, известные ограничения, ответственных за визуальную и интерактивную проверку и правила передачи. Команда могла повторить процесс и знала, что обязательно проверяет человек.',
      },
      outcome: {
        nav: 'Результат',
        title: 'Результат',
        lead: 'В пилоте генератор сокращал подготовку КП с 2–3 часов до 25–30 минут.',
        body: 'После ретро, нового пакета для передачи и обучения команда выиграла следующий интерактивный пресейл. Live-прототипы закрепили как повторяемый формат работы.',
      },
    },
    framework: {
      title: 'Как мы оценивали автоматизацию',
      steps: [
        { name: 'Discover', detail: 'Наблюдение и интервью с участниками процесса.' },
        { name: 'Evaluate', detail: 'Ценность, частота, ручное время, ошибки и стабильность контекста.' },
        { name: 'Prototype', detail: 'Самый короткий сквозной пилот на реальных данных.' },
        { name: 'Validate', detail: 'Качество результата, время, ошибки и доверие пользователя.' },
        { name: 'Integrate', detail: 'Владельцы процесса, человеческая проверка, документация и передача.' },
        { name: 'Scale', detail: 'Обучение, повторное использование и регулярный пересмотр метрик.' },
      ],
    },
    media: {
      presale: {
        alts: ['Первый AI-усиленный пресейл UXART', 'Деталь интерактивного пресейл-прототипа'],
        caption: 'Первый интерактивный пресейл',
        detail: 'Клиент мог пройти сценарий в прототипе и обсудить направление до подписания договора.',
      },
      floorPlan: {
        alt: 'Интерактивный поэтажный план Приморских бань',
        caption: 'План комплекса',
        detail: 'В прототипе Приморских бань посетитель мог изучить зоны комплекса по этажам.',
      },
      complex: {
        alt: 'Финальный раздел комплекса сайта Приморских бань',
        caption: 'Комплекс и его услуги',
        detail: 'В финальной версии сайта зоны комплекса показаны вместе с фотографиями и описаниями.',
      },
      pricing: {
        alt: 'Финальный раздел тарифов сайта Приморских бань',
        caption: 'Тарифы и условия посещения',
        detail: 'Карточки помогают сравнить цены и время посещения разных зон.',
      },
      news: {
        alt: 'Финальный раздел новостей сайта Приморских бань',
        caption: 'Новости комплекса',
        detail: 'Анонсы и акции собраны в отдельном разделе сайта.',
      },
    },
    allCases: 'К кейсам',
    nextCase: 'Следующий кейс',
  },
  en: {
    title: 'From AI experiments to a studio workflow.',
    intro: 'A proposal generator, interactive presales, and a framework for evaluating automation.',
    heroAlt: 'Final Primorskie Bani website home page',
    overview: {
      role: { label: 'My role', value: 'Product Designer' },
      scope: { label: 'My scope', value: 'Workflows and prototypes' },
      delivery: { label: 'Year', value: '2025' },
    },
    context: {
      lead: 'Generative AI was already used by individual contributors, but it was not part of the studio workflow.',
      body: 'Experiments created local value and depended on personal initiative. I looked for repeatable tasks that automation could help with and defined how the team would review and hand off the results.',
    },
    contents: 'On this page',
    overviewLabel: 'Overview',
    chapters: {
      audit: {
        nav: 'Audit',
        title: 'Process audit',
        lead: 'I mapped the project lifecycle from lead and presale through proposal, research, design, and handoff.',
        body: 'For each stage, I assessed manual effort, repeatability, the cost of errors, and context stability. Proposal preparation had a stable template, and we tested interactive presales for strategic leads.',
      },
      proposal: {
        nav: 'Proposal generator',
        title: 'Proposal generator',
        lead: 'We built a microservice that turned a client brief into a proposal using the studio’s existing Excel template.',
        body: 'The model parsed the unstructured brief, while the studio’s rules handled the calculations. I defined requirements, exceptions, and readiness criteria. We built the service with engineering. The manager reviewed the document and final estimate before sending it.',
      },
      presale: {
        nav: 'Presale',
        title: 'Interactive presales',
        lead: 'For priority leads, we built a live prototype in 3–4 days to accompany the presentation and proposal.',
        body: 'Claude Artifacts and image generation sped up production, and GitHub Pages provided a live link. Before presenting, the team checked the core journey, brand, copy, and behavior on the client’s device.',
      },
      adoption: {
        nav: 'Adoption',
        title: 'Framework and adoption',
        lead: 'I documented a framework for evaluating automation and trained the team.',
        body: 'I documented a source of truth, known limitations, owners for visual and interactive review, and handoff rules. The team could repeat the process and knew what had to be reviewed by a person.',
      },
      outcome: {
        nav: 'Outcome',
        title: 'Outcome',
        lead: 'In the pilot, the generator reduced proposal preparation from 2–3 hours to 25–30 minutes.',
        body: 'After the retrospective, a new handoff package, and team training, the team won its next interactive presale. Live prototypes became a repeatable way of working.',
      },
    },
    framework: {
      title: 'How we evaluated automation',
      steps: [
        { name: 'Discover', detail: 'Observation and interviews with people doing the work.' },
        { name: 'Evaluate', detail: 'Value, frequency, manual effort, errors, and context stability.' },
        { name: 'Prototype', detail: 'The shortest end-to-end pilot on real data.' },
        { name: 'Validate', detail: 'Output quality, time, errors, and user trust.' },
        { name: 'Integrate', detail: 'Process owners, human review, documentation, and handoff.' },
        { name: 'Scale', detail: 'Training, reuse, and regular metric reviews.' },
      ],
    },
    media: {
      presale: {
        alts: ['First UXART AI-enhanced presale', 'Detail from the interactive presale prototype'],
        caption: 'First interactive presale',
        detail: 'The client could try the flow in a prototype and discuss the direction before signing a contract.',
      },
      floorPlan: {
        alt: 'Interactive floor plan for Primorskie Bani',
        caption: 'Interactive floor plan',
        detail: 'The Primorskie Bani prototype let visitors explore the complex one floor at a time.',
      },
      complex: {
        alt: 'Final complex section of the Primorskie Bani website',
        caption: 'Complex and services',
        detail: 'The final website introduces the different areas with photographs and descriptions.',
      },
      pricing: {
        alt: 'Final pricing section of the Primorskie Bani website',
        caption: 'Pricing and admission',
        detail: 'The cards make it easier to compare prices and opening hours for different areas.',
      },
      news: {
        alt: 'Final news section of the Primorskie Bani website',
        caption: 'News and offers',
        detail: 'Announcements and promotions have their own section on the site.',
      },
    },
    allCases: 'All cases',
    nextCase: 'Next case',
  },
} satisfies Record<Lang, UxartCopy>
