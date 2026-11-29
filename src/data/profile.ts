import { designEngineerRole } from './experience'
import type { Loc } from '@/lib/i18n'

/** Top-of-page profile: identity line + interactive bio. */
export const profile = {
  // Localized: the English CV/site latinizes the name (also drives the PDF filename).
  name: { ru: 'Тимофей Ермолаев', en: 'Timothe Ermolaev' } as Loc,
  age: { ru: '24 года', en: '24 y.o' } as Loc,
  role: designEngineerRole,
  bio: {
    lead: {
      ru: 'Помогаю бизнесам наводить порядок в дизайне и деливери сложных продуктов. Рисую кнопки, тестирую прототипы и жгу',
      en: 'I help businesses bring order to product design and delivery in complex situations. I draw buttons, test prototypes, and burn',
    } as Loc,
    token: { ru: 'токены', en: 'tokens' } as Loc,
    tail: {
      ru: 'во благо человечества.',
      en: 'for the good of humanity.',
    } as Loc,
  },
  employer: { ru: 'Сбер', en: 'Sber' } as Loc,
  employerHref: 'https://www.sberbank.ru/',
  email: 'timohae@outlook.com',
  telegram: 'https://t.me/darling_product',
  telegramHandle: '@darling_product',
  // Hover → site (placeholder URLs, refine later).
  links: {
    claudeSkills: 'https://github.com/Darlingfxx02',
  },
}
