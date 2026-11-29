export type ScreenId = 'home' | 'accounts' | 'account' | 'payments' | 'templates' | 'exchange'
  | 'result' | 'success' | 'history' | 'filters' | 'user' | 'company' | 'company-data'
  | 'documents' | 'roles' | 'chats' | 'chat'

export type Box = readonly [x: number, y: number, width: number, height: number]

export type SheetKind = 'services' | 'companies' | 'settings' | 'account-kind' | 'payment'
  | 'receipt' | 'template' | 'currency' | 'conversion' | 'statement' | 'transaction'
  | 'sign' | 'employees' | 'document' | 'upload' | 'role' | 'new-role' | 'edit-profile'
  | 'chat-search' | 'chat-actions' | 'notifications' | 'attachment'

export type Action = readonly ['go' | 'back', ScreenId] | readonly ['open', SheetKind, string?]
  | readonly ['copy' | 'download', string, string?]

type Screenshot = { src: string; width: number; height: number; crop?: Box }

type Screen = { name: string; image: Screenshot; next: string }

const primary = '/zinda/figma-case/mobile-primary.png'
const secondary = '/zinda/figma-case/mobile-secondary.png'

function caseScreen(src: string, crop: Box, name: string, next: string): Screen {
  return { name, image: { src, width: 1231, height: 738, crop }, next }
}

function flat(file: string, name: string, next: string, height = 812): Screen {
  return { name, image: { src: '/zinda/' + file + '.png', width: 375, height }, next }
}

export const accounts = [
  { name: 'Зарплата', code: 'TJS', flag: '🇹🇯', balance: '12 746,00', last: '1247' },
  { name: 'Карта РФ', code: 'RUB', flag: '🇷🇺', balance: '192 478,00', last: '2567' },
  { name: 'Контрагенты Европа', code: 'EUR', flag: '🇪🇺', balance: '2 000,00', last: '5683' },
]

export const templates = [
  { name: 'Контрагенту, **9844', kind: 'По реквизитам', action: 'payment' },
  { name: 'Основной — Налоги', kind: 'Между счетами', action: 'payment' },
  { name: 'TJS — USD', kind: 'Обмен валюты', action: 'exchange' },
  { name: 'Налоги, **9844', kind: 'По реквизитам', action: 'payment' },
  { name: 'TJS — RUB', kind: 'Обмен валюты', action: 'exchange' },
] as const

export const transactions = [
  { name: 'Рустам Абдурахимов', kind: 'Поступление', amount: '+31 232 TJS', day: 'Сегодня', incoming: true },
  { name: 'ИП Golden Times', kind: 'Перевод', amount: '−10 232 USD', day: 'Сегодня', incoming: false },
  { name: 'VISA Direct', kind: 'Входящий перевод', amount: '+131 232 TJS', day: 'Вчера', incoming: true },
  { name: 'ООО «Еврострой»', kind: 'Перевод', amount: '−1 400 000 TJS', day: 'Вчера', incoming: false },
  { name: 'ООО «Еврострой»', kind: 'Перевод', amount: '−1 256 TJS', day: 'Вчера', incoming: false },
]

export const initialDocs = [
  { name: 'Устав юридического лица', file: 'Название файла.pdf' },
  { name: 'Свидетельство о государственной регистрации', file: 'Название файла.pdf' },
  { name: 'Выписка из ЕГРЮЛ', file: 'Название файла.pdf' },
]

export const initialRoles = [
  { name: 'Администратор', description: 'Полный доступ к интернет-банку' },
  { name: 'Бухгалтер', description: 'Доступно всё, кроме управления пользователями и удаления счетов' },
  { name: 'Аудитор', description: 'Доступ только на чтение и экспорт данных' },
]

export const screens: Record<ScreenId, Screen> = {
  home: caseScreen(primary, [70, 70, 268, 586], 'Главная',
    'Откройте счёт, историю операций или перейдите к платежам.'),
  accounts: flat('mobile-payments-form', 'Счета',
    'Откройте реквизиты счёта, создайте платёж или запросите выписку.'),
  account: flat('focus-main-mobile', 'Реквизиты счёта',
    'Скопируйте номер счёта или скачайте демо-реквизиты.', 800),
  payments: caseScreen(primary, [478, 70, 268, 586], 'Платежи и переводы',
    'Выберите платёж по реквизитам, перевод между счетами или обмен валюты.'),
  templates: flat('mobile-templates-clean', 'Шаблоны',
    'Откройте шаблон или нажмите на его меню.'),
  exchange: caseScreen(primary, [887, 72, 273, 595], 'Обмен валют',
    'Введите сумму, выберите валюту и подтвердите конвертацию.'),
  result: caseScreen(secondary, [70, 70, 268, 586], 'На валютном контроле',
    'Проверьте статус или откройте детали платежа.'),
  success: flat('mobile-payment-success', 'Платёж выполнен',
    'Откройте детали платежа или вернитесь на главную.'),
  history: caseScreen(secondary, [887, 72, 273, 595], 'История операций',
    'Найдите операцию, примените фильтр по дате или откройте детали.'),
  filters: flat('mobile-payments-main', 'Фильтры',
    'Задайте тип операции, валюту счёта и период.'),
  user: flat('mobile-profile-user', 'Личный профиль',
    'Выберите компанию или откройте настройки своего профиля.'),
  company: caseScreen(secondary, [478, 70, 268, 586], 'Профиль компании',
    'Проверьте данные, найдите документ или откройте управление ролями.'),
  'company-data': flat('mobile-company-info', 'Данные компании',
    'Откройте обновление документов или скопируйте данные компании.'),
  documents: flat('mobile-profile-documents', 'Документы',
    'Найдите документ, откройте его или добавьте в избранное.'),
  roles: flat('mobile-profile-roles', 'Роли',
    'Откройте права администратора, бухгалтера или аудитора. Можно создать роль.', 900),
  chats: flat('mobile-chat-home', 'Чаты',
    'Откройте «Поддержка 24/7», чтобы написать сообщение или посмотреть вложение.'),
  chat: flat('mobile-chat-files', 'Поддержка 24/7',
    'Напишите сообщение, откройте фото или прикрепите локальный файл.'),
}

export const screenGroups: { name: string; entry: ScreenId; items: ScreenId[] }[] = [
  { name: 'Главная и счета', entry: 'home', items: ['home', 'accounts', 'account'] },
  { name: 'Платежи', entry: 'payments', items: ['payments', 'templates', 'exchange', 'result', 'success', 'history', 'filters'] },
  { name: 'Профиль и доступы', entry: 'user', items: ['user', 'company', 'company-data', 'documents', 'roles'] },
  { name: 'Чат', entry: 'chats', items: ['chats', 'chat'] },
]
