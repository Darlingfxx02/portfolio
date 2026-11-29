import { initialDocs, initialRoles, type Action, type ScreenId, type SheetKind } from './screens'

export type Filters = { type: string; currency: string; period: string }
export const emptyFilters: Filters = { type: '', currency: '', period: '' }
export const filterOptions = {
  type: ['Все платежи', 'Поступления', 'Списания'],
  currency: ['Все счета', 'TJS', 'USD'],
  period: ['Всё время', 'Сегодня', 'Вчера'],
}
export const exchangeCurrencies = [
  { code: 'EUR', flag: '🇪🇺', rate: 1.02 },
  { code: 'TJS', flag: '🇹🇯', rate: 1 },
  { code: 'USD', flag: '🇺🇸', rate: 0.95 },
  { code: 'RUB', flag: '🇷🇺', rate: 0.01 },
]
export function parseAmount(value: string) {
  return Number(value.replace(/\s/g, '').replace(',', '.'))
}
export function money(value: number) {
  return new Intl.NumberFormat('ru', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
}

export type Payment = { amount: number; recipient: string; method: string }
export const samplePayment: Payment = { amount: 35678, recipient: 'ИП Иванов Иван Иванович', method: 'По реквизитам' }

export function initialDemo() {
  return {
    payment: samplePayment,
    filters: emptyFilters,
    account: 0,
    accountTab: 0,
    company: '',
    profile: 'Davletov Ayrat',
    templates: {} as Record<number, string | null>,
    currencies: ['EUR', 'TJS'] as [string, string],
    exchangeAmount: '',
    cash: false,
    historyQuery: '',
    historyFavorite: false,
    signed: false,
    docs: initialDocs,
    favorites: [0],
    roles: initialRoles,
    messages: [] as string[],
    attachment: '',
    notificationsRead: false,
  }
}

export type Demo = ReturnType<typeof initialDemo>
export type OpenSheet = { kind: SheetKind; detail?: string }
export type Controls = {
  demo: Demo
  change: (update: Partial<Demo>) => void
  act: (action: Action) => void
}
export type ScreenProps = Controls & { screen: ScreenId }

export function exchangeQuote(demo: Demo) {
  const [from, to] = demo.currencies.map(code => exchangeCurrencies.find(currency => currency.code === code)!)
  return { from, to, rate: from.rate / to.rate, amount: parseAmount(demo.exchangeAmount) }
}

export function accountPdf(account: string) {
  const number = account.replace(/[^0-9]/g, '')
  const text = [
    'BT /F1 23 Tf 50 778 Td (Zinda - Demo account details) Tj',
    '/F1 14 Tf 0 -38 Td (Account: ' + number + ') Tj',
    '0 -24 Td (Bank: Alfa-Bank) Tj',
    '0 -24 Td (Bank code: 05839652) Tj',
    '0 -24 Td (Correspondent account: 204058396529483965) Tj ET',
  ].join('\n')
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + text.length + ' >>\nstream\n' + text + '\nendstream',
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((object, i) => {
    const offset = pdf.length
    pdf += (i + 1) + ' 0 obj\n' + object + '\nendobj\n'
    return String(offset).padStart(10, '0') + ' 00000 n \n'
  })
  const xref = pdf.length
  pdf += 'xref\n0 6\n0000000000 65535 f \n' + offsets.join('') +
    'trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n' + xref + '\n%%EOF\n'
  return new Blob([pdf], { type: 'application/pdf' })
}
