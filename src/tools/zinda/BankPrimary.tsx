import { useState } from 'react'
import {
  ArrowCircleRight, ArrowsDownUp, CaretDown, CaretRight, Check, Coins,
  DotsSixVertical, DotsThree, DotsThreeVertical, FileText, GearSix, List, Microphone, Plus, Star,
} from '@phosphor-icons/react'
import { accounts, templates, transactions } from './screens'
import { emptyFilters, exchangeQuote, filterOptions, money, type Filters, type ScreenProps } from './prototypeState'
import { Currency, Dismiss, Dock, Flag, IconButton, Pill, ScreenHeader, Search, StatusBar, Tabs, TransactionIcon } from './BankUI'
import css from './BankUI.module.css'

export const artwork = '/zinda/prototype/'

export function HomeScreen({ demo, change, act }: ScreenProps) {
  const tab = demo.accountTab
  return (
    <div className={css.home}>
      <StatusBar />
      <div className={css.homeHeader}>
        <button type="button" className={css.avatarButton} aria-label="Личный профиль" onClick={() => act(['go', 'user'])}>
          <img src={artwork + 'avatar-small.png'} alt="" />
        </button>
        <Pill className={css.companyPicker} aria-label="Выбрать компанию" onClick={() => act(['open', 'companies'])}>
          {demo.company || 'Капиталхолд'} <CaretDown size={15} />
        </Pill>
        <IconButton label="Настройки" onClick={() => act(['open', 'settings'])}><GearSix size={22} /></IconButton>
      </div>
      <button className={css.balance} aria-label="Сводный баланс и счета" onClick={() => act(['go', 'accounts'])}>
        <span>Сводный баланс</span>
        <strong>2 256 746,35 <small>TJS</small></strong>
      </button>
      <button className={css.historyLink} onClick={() => act(['go', 'history'])}>История и выписки <CaretRight size={14} /></button>
      <div className={css.latest}>
        <button onClick={() => act(['open', 'transaction', 'home'])}>
          <TransactionIcon incoming /><span><small>Поступление на счёт</small><strong>ООО «Еврострой»</strong></span><b>+1,3 млн</b>
        </button>
      </div>
      <section className={css.accountPanel} aria-label="Счета, кредиты, вклады">
        <div className={css.accountTabs}>
          <Tabs labels={['Счета', 'Кредиты', 'Вклады']} active={tab} onChange={accountTab => change({ accountTab })} />
          <IconButton label="Открыть счёт" onClick={() => act(['open', 'account-kind'])}><Plus size={16} /></IconButton>
        </div>
        {tab === 0 ? accounts.map((account, i) => (
          <button className={css.homeAccount} key={account.code}
            onClick={() => { change({ account: i }); act(['go', 'account']) }}>
            <Flag code={account.code} /><span><small>{i ? 'Карта' : account.name} *** {account.last}</small>
              <strong>{account.balance} {account.code}</strong></span>
          </button>
        )) : (
          <div className={css.empty}><strong>{tab === 1 ? 'Нет активных кредитов' : 'Нет открытых вкладов'}</strong>
            <Pill onClick={() => act(['open', 'account-kind', tab === 1 ? 'Кредиты' : 'Вклады'])}>
              {tab === 1 ? 'Посмотреть условия' : 'Открыть вклад'}
            </Pill></div>
        )}
        <button className={css.homeExchange} onClick={() => act(['go', 'exchange'])}>
          <strong>Обмен валюты <CaretRight size={14} /></strong>
          <span><Flag code="EUR" /> EUR <b>11,20</b><b>11,45</b></span>
        </button>
      </section>
      <Dock active="home" act={act} />
    </div>
  )
}

const allAccounts = [
  accounts[0],
  { name: 'Контрагенты РФ', code: 'RUB', balance: '145 564,00', last: '4432' },
  { name: 'Контрагенты Европа', code: 'EUR', balance: '1 894,00', last: '8647' },
  { name: 'Оплата подписок', code: 'USD', balance: '2 203,00', last: '8475' },
  { name: 'Налоги', code: 'TJS', balance: '126 746,00', last: '7463' },
]
const moreAccounts = Array.from({ length: 10 }, (_, i) => ({
  name: 'Расчётный счёт ' + (i + 1), code: i % 2 ? 'TJS' : 'USD', balance: '0,00', last: String(2301 + i),
}))

export function AccountsScreen({ act, change }: ScreenProps) {
  const [more, setMore] = useState(false)
  const list = more ? [...allAccounts, ...moreAccounts] : allAccounts
  return <div className={css.accounts}>
    <div className={css.accountTop}>Все счета, кредиты и вклады
      <IconButton label="Свернуть список счетов" onClick={() => act(['back','home'])}><CaretDown size={17} /></IconButton>
    </div>
    <StatusBar />
    <div className={css.accountButtons}>
      <Pill className={css.primaryPill} onClick={() => act(['open','payment','По реквизитам'])}><Plus size={22} /> Платёж</Pill>
      <Pill onClick={() => act(['open','statement'])}><FileText size={20} /> Выписки</Pill>
    </div>
    <div className={css.accountList}>
      {list.map((account, i) => (
        <button className={css.fullAccount} key={account.last} onClick={() => {
          change({ account: i + 100 }); act(['go', 'account'])
        }}>
          <Flag code={account.code} /><span><small>{account.name}</small><strong>{account.balance} {account.code}</strong></span>
          <small>*** {account.last}</small>
        </button>
      ))}
      <button className={css.showMore} onClick={() => setMore(!more)}>
        {more ? 'Свернуть список' : 'Показать ещё 10 счетов'} <CaretRight size={15} />
      </button>
    </div>
    <Dock active="home" act={act} compact />
  </div>
}

export function AccountScreen({ demo, act }: ScreenProps) {
  const account = demo.account < 100 ? accounts[demo.account] : [...allAccounts, ...moreAccounts][demo.account - 100]
  const number = demo.account === 0 || demo.account === 100 ? '2040583965294' : '204058396' + account.last
  return <div className={css.accountDetails}>
    <div className={css.accountBehind}><span>Остаток по счетам　 TJS</span><strong>56 746.00</strong></div>
    <div className={css.accountSheet}>
      <header><h2>Реквизиты счёта</h2><Dismiss action={() => act(['back', 'accounts'])} /></header>
      <div className={css.detailAccount}>
        <Flag code={account.code} /><span><small>{demo.account % 100 === 0 ? 'Название счёта' : account.name}</small>
          <strong>{account.balance} {account.code}</strong></span>
      </div>
      <dl>
        <div><dt>Получатель</dt><dd>Наименование организации владельца</dd></div>
        <div><dt>Номер счёта</dt><dd>{number}</dd></div>
        <div><dt>БИК</dt><dd>05839652</dd></div>
        <div><dt>Банк получателя</dt><dd>АО «Альфа-Банк»</dd></div>
        <div><dt>Корр. счёт</dt><dd>204058396529483965</dd></div>
      </dl>
      <div className={css.equalActions}>
        <Pill className={css.primaryPill} onClick={() => act(['download', 'Реквизиты счёта', number])}>Скачать PDF</Pill>
        <Pill onClick={() => act(['copy', number])}>Скопировать</Pill>
      </div>
    </div>
  </div>
}

const paymentTypes = [
  { title: 'По реквизитам', label: 'Платёж по реквизитам', Icon: ArrowCircleRight, action: ['open', 'payment', 'По реквизитам'] },
  { title: 'Между счетами', label: 'Перевод между счетами', Icon: List, action: ['open', 'payment', 'Между счетами'] },
  { title: 'Обмен валюты', label: 'Обмен валюты', Icon: Coins, action: ['go', 'exchange'] },
] as const

function PaymentGrid({ act }: Pick<ScreenProps, 'act'>) {
  return <div className={css.paymentGrid}>
    {paymentTypes.map(({ title, label, Icon, action }) => (
      <button key={title} type="button" aria-label={label} onClick={() => act(action)}>
        <span><Icon size={21} weight="bold" /></span><strong>{title}</strong>
      </button>
    ))}
  </div>
}

function TemplateRows({ demo, act, indices, className = '' }: Pick<ScreenProps, 'demo' | 'act'> & {
  indices: number[]; className?: string
}) {
  return <div className={css.templateRows + ' ' + className}>
    {indices.map(i => {
      if (demo.templates[i] === null) return null
      const template = templates[i]
      const name = demo.templates[i] || template.name
      const Icon = paymentTypes.find(type => type.title === template.kind)?.Icon ?? ArrowCircleRight
      return <article className={css.template} key={i}>
        <button className={css.templateMain} onClick={() => template.action === 'exchange'
          ? act(['go', 'exchange']) : act(['open', 'payment', template.kind])}>
          <span className={css.templateIcon}><Icon size={19} weight="bold" /></span>
          <span><small>{template.kind}</small><strong>{name}</strong></span>
        </button>
        <IconButton label={'Меню шаблона ' + name} onClick={() => act(['open', 'template', String(i)])}>
          <DotsThreeVertical size={21} weight="bold" />
        </IconButton>
        <DotsSixVertical aria-hidden="true" className={css.handle} size={18} weight="bold" />
      </article>
    })}
  </div>
}

export function PaymentsScreen({ act, demo }: ScreenProps) {
  return <div className={css.payments}>
    <StatusBar />
    <div className={css.paymentsScroll}>
      <h2 className={css.largeTitle}>Платежи и переводы</h2>
      <PaymentGrid act={act} />
      <button className={css.templateHeading} aria-label="Все шаблоны платежей" onClick={() => act(['go', 'templates'])}>Шаблоны платежей</button>
      <TemplateRows demo={demo} act={act} indices={[0, 1, 2, 3, 4]} />
      <button className={css.showMore} onClick={() => act(['go', 'templates'])}>Все шаблоны <CaretRight size={15} /></button>
    </div>
    <Dock active="payments" act={act} />
  </div>
}

export function TemplatesScreen({ demo, act }: ScreenProps) {
  return <div className={css.templatesScreen}>
    <StatusBar /><ScreenHeader title="Шаблоны" fallback="payments" act={act} plain />
    <div className={css.templatesScroll}>
      <h2>Закреплённые</h2><TemplateRows demo={demo} act={act} indices={[0,1,2,3,4]} />
      <h2>Остальные шаблоны</h2><TemplateRows demo={demo} act={act} indices={[0,1]} />
    </div>
  </div>
}

export function ExchangeScreen({ demo, change, act }: ScreenProps) {
  const { from, to, rate, amount } = exchangeQuote(demo)
  return <div className={css.exchange}>
    <StatusBar /><ScreenHeader title="Обмен валют" fallback="payments" act={act} />
    <Tabs labels={['Между счетами', 'Наличные']} active={Number(demo.cash)} onChange={i => change({ cash: i === 1 })} />
    <div className={css.exchangeAmounts}>
      <div className={css.exchangeTile}>
        <Currency code={from.code} label={'Исходная валюта ' + from.code} onClick={() => act(['open', 'currency', '0'])} />
        <input aria-label="Сумма для обмена" placeholder={'Сумма ' + from.code} inputMode="decimal" value={demo.exchangeAmount}
          onChange={event => change({ exchangeAmount: event.target.value })} />
      </div>
      <IconButton label="Поменять валюты местами" className={css.swap} onClick={() => change({ currencies: [to.code, from.code] })}>
        <ArrowsDownUp size={19} />
      </IconButton>
      <div className={css.exchangeTile}>
        <Currency code={to.code} label={'Получаемая валюта ' + to.code} onClick={() => act(['open', 'currency', '1'])} />
        <output aria-label="Сумма после обмена">{amount > 0 ? money(amount * rate) + ' ' + to.code : 'Сумма ' + to.code}</output>
      </div>
    </div>
    <div className={css.exchangeBottom}>
      <p>Курс банка　<small>{from.code === 'EUR' ? '€' : ''}1 = <strong>{money(rate)}</strong></small></p>
      <Pill className={css.primaryPill} onClick={() => act(['open', 'conversion'])}>Конвертировать</Pill>
    </div>
    <Dock active="payments" act={act} />
  </div>
}

export function ResultScreen({ screen, demo, act }: ScreenProps) {
  const success = screen === 'success'
  const { payment } = demo
  const defaultAmount = payment.amount === 35678
  return <div className={css.result} data-success={success}>
    {success ? <><StatusBar /><ScreenHeader title={payment.method === 'Между счетами' ? 'Перевод между счетами' : 'Платёж по реквизитам'} fallback="payments" act={act} plain /></>
      : <span className={css.resultIsland} aria-hidden="true" />}
    <div className={css.resultBody}>
      {success ? <span className={css.successIcon}><Check size={22} weight="bold" /></span>
        : <img className={css.resultArt} src={artwork + 'payment-illustration.png'} alt="" />}
      <strong className={css.resultAmount}>− {defaultAmount ? '35 678,00' : money(payment.amount)} TJS</strong>
      <h2>{payment.recipient}</h2>
      <p>{payment.method === 'Между счетами' ? 'Перевод между своими счетами' : 'В АО «Банк 131» по реквизитам'}{!success && <><br />отправлен на валютный контроль</>}</p>
      <Pill onClick={() => act(['open', 'receipt'])}>К платежу</Pill>
      <Pill className={css.primaryPill} onClick={() => act(['go', 'home'])}>На главную</Pill>
    </div>
  </div>
}

export function HistoryScreen({ demo, change, act }: ScreenProps) {
  const query = demo.historyQuery.trim().toLowerCase()
  const { type, currency, period } = demo.filters
  const matches = transactions.map((transaction, index) => ({ ...transaction, index })).filter(transaction => (
    (!query || (transaction.name + ' ' + transaction.amount).toLowerCase().includes(query))
    && (!type || (type === 'Поступления') === transaction.incoming)
    && (!currency || transaction.amount.endsWith(currency))
    && (!period || period === transaction.day)
  ))
  return <div className={css.history}>
    <StatusBar />
    <div className={css.historyPanel}>
      <header>
        <IconButton label="Действия с выпиской" onClick={() => act(['open','statement'])}><DotsThree size={22} weight="bold" /></IconButton>
        <h2>История операций</h2>
        <IconButton label="Закрыть историю" onClick={() => act(['back','home'])}><DismissGlyph /></IconButton>
      </header>
      <Search label="Поиск по операциям" value={demo.historyQuery} placeholder="Поиск"
        setValue={historyQuery => change({ historyQuery })} trailing={<Microphone size={16} />} />
      <div className={css.historyScroller}>
        <h3>На подпись</h3>
        <div className={css.signCard}>
          <span><small>Контрагент</small><strong>12 467 TJS</strong></span>
          <Pill disabled={demo.signed} onClick={() => act(['open','sign'])}>{demo.signed ? 'Подписан' : 'Подписать'}</Pill>
        </div>
        {['Сегодня', 'Вчера'].map((day, i) => (
          <section key={day}>
            <div className={css.dayTitle}>
              <h3>{day}</h3>
              {i === 0 && <Pill onClick={() => act(['go', 'filters'])}>Фильтр по дате</Pill>}
            </div>
            {matches.filter(item => item.day === day).map(item => (
              <div key={item.index} className={css.historyRow} data-highlight={item.index === 0 && !query && !type && !period && !currency}>
                {item.index === 0 && !query && !type && !period && !currency &&
                  <button className={css.favoriteTransaction} aria-label="Операция в избранном" aria-pressed={demo.historyFavorite}
                    onClick={() => change({ historyFavorite: !demo.historyFavorite })}><Star size={22} weight={demo.historyFavorite ? 'regular' : 'fill'} /></button>}
                <button className={css.transaction} onClick={() => act(['open', 'transaction', String(item.index)])}>
                  <TransactionIcon incoming={item.incoming} />
                  <span><small>{item.kind}</small><strong>{item.name}</strong></span>
                  <b data-positive={item.incoming}>{item.index === 2 && <small>10 USD</small>}{item.amount}</b>
                </button>
              </div>
            ))}
          </section>
        ))}
        {matches.length === 0 && <p className={css.empty}>Операции не найдены</p>}
      </div>
    </div>
  </div>
}

function DismissGlyph() { return <span aria-hidden="true" className={css.closeGlyph}>×</span> }

export function FiltersScreen({ demo, change, act }: ScreenProps) {
  const [draft, setDraft] = useState(demo.filters)
  const keys = Object.keys(filterOptions) as (keyof Filters)[]
  return <div className={css.filterView}>
    <div className={css.filterBackdrop} inert><StatusBar /><h2 className={css.largeTitle}>Платежи и переводы</h2>
      <PaymentGrid act={act} /><h2 className={css.largeTitle}>Шаблоны платежей</h2></div>
    <form className={css.filterSheet} onSubmit={event => {
      event.preventDefault()
      change({ filters: draft })
      if (window.history.state?.fromZinda === 'history') act(['back', 'history'])
      else act(['go', 'history'])
    }}>
      <header><h3>Фильтры</h3><Dismiss action={() => act(['back', 'history'])} /></header>
      {keys.map((key, i) => <label className={css.filterSelect} key={key}>
        <select aria-label={['Тип операции','Валюта счёта','Период'][i]} value={draft[key]}
          onChange={event => setDraft({ ...draft, [key]: event.target.value })}>
          {filterOptions[key].map((option, j) => <option key={option} value={j ? option : ''}>{option}</option>)}
        </select><CaretDown size={17} />
      </label>)}
      <div className={css.equalActions}><Pill onClick={() => setDraft(emptyFilters)}>Сбросить</Pill>
        <Pill className={css.primaryPill} type="submit" aria-label="Применить фильтры">Применить</Pill></div>
    </form>
  </div>
}
