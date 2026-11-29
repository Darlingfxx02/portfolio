import { useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { X, ArrowDown, FileText } from '@phosphor-icons/react'
import {
  exchangeCurrencies, exchangeQuote, money, parseAmount, samplePayment,
  type Controls, type OpenSheet,
} from './prototypeState'
import { screens, templates, transactions, type ScreenId } from './screens'
import styles from './ZindaPrototype.module.css'

type Props = Controls & { sheet: OpenSheet; close: () => void; notify: (text: string) => void }

function Button({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button type="button" className={styles.smallButton} onClick={onClick}>{children}</button>
}

function Links({ ids, act }: { ids: ScreenId[]; act: Props['act'] }) {
  return (
    <div className={styles.sheetLinks}>
      {ids.map(id => <Button key={id} onClick={() => act(['go', id])}>{screens[id].name}</Button>)}
    </div>
  )
}

function SheetForm({ children, submit, onSubmit }: {
  children: ReactNode; submit: string; onSubmit: (data: FormData) => void
}) {
  function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit(new FormData(event.currentTarget))
  }

  return (
    <form className={styles.sheetForm} onSubmit={handle}>
      {children}
      <button className={styles.primary} type="submit">{submit}</button>
    </form>
  )
}

function Field({ label, name, value = '', decimal = false }: {
  label: string; name: string; value?: string; decimal?: boolean
}) {
  return <label>{label}<input name={name} defaultValue={value} inputMode={decimal ? 'decimal' : undefined}
    pattern={decimal ? '[0-9]+([,.][0-9]{1,2})?' : undefined} required maxLength={decimal ? 12 : 64} /></label>
}

function PaymentForm({ act, change, sheet }: Props) {
  const method = sheet.detail ?? samplePayment.method
  const between = method === 'Между счетами'
  const [error, setError] = useState(false)
  return (
    <SheetForm submit={between ? 'Перевести' : 'Подтвердить платёж'} onSubmit={data => {
      const amount = parseAmount(String(data.get('amount')))
      const recipient = String(data.get('recipient')).trim()
      if (!recipient || !Number.isFinite(amount) || amount <= 0) {
        setError(true)
        return
      }
      change({ payment: { amount, recipient, method } })
      act(['go', between ? 'success' : 'result'])
    }}>
      <label>Со счёта<select name="account" defaultValue="Зарплата">
        <option>Зарплата</option><option>Карта РФ</option><option>Контрагенты Европа</option>
      </select></label>
      {between ? (
        <label>На счёт<select name="recipient" defaultValue="Налоги">
          <option>Налоги</option><option>Оплата подписок</option><option>Контрагенты Европа</option>
        </select></label>
      ) : (
        <>
          <Field label="Получатель" name="recipient" value={samplePayment.recipient} />
          <Field label="Номер счёта получателя" name="recipientAccount" value="2040583965294" />
        </>
      )}
      <Field label="Сумма, TJS" name="amount" value={between ? '1200' : '35678'} decimal />
      {error && <p role="alert">Укажите получателя и сумму больше нуля.</p>}
    </SheetForm>
  )
}

function Details({ rows }: { rows: [string, string][] }) {
  return (
    <dl className={styles.details}>
      {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

function ChatSearch({ act, sheet }: Props) {
  const [query, setQuery] = useState('')
  const names = ['Уведомления', 'Поддержка 24/7']
  if (sheet.detail === 'sort') names.reverse()
  const matches = names.filter(name => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className={styles.sheetForm}>
      <label>Поиск<input value={query} onChange={event => setQuery(event.currentTarget.value)} type="search" /></label>
      {matches.map(name => <Button key={name} onClick={() => (
        name === 'Уведомления' ? act(['open', 'notifications']) : act(['go', 'chat'])
      )}>{name}</Button>)}
      {matches.length === 0 && <p>Нет совпадений</p>}
    </div>
  )
}

const companyOptions = ['Капиталхолд', 'Технологии Будущего', 'ЭкоСистемы', 'Инновации 360']

function sheetContent(props: Props): [string, ReactNode] {
  const { demo, change, act, close, notify, sheet: { kind, detail } } = props
  const index = Number(detail ?? 0)
  function finish(message: string, update?: Partial<typeof demo>) {
    if (update) change(update)
    close()
    notify(message)
  }

  switch (kind) {
    case 'services':
      return ['Сервисы', <Links ids={['company', 'documents', 'roles', 'chats']} act={act} />]
    case 'companies':
      return ['Компании', (
        <div className={styles.sheetLinks}>
          {(detail ? [detail] : companyOptions).map(company => <Button key={company} onClick={() => {
            change({ company: company === 'Капиталхолд' ? '' : company })
            act(['go', 'company'])
          }}>{company}</Button>)}
        </div>
      )]
    case 'settings':
      return ['Настройки', <Links ids={['user', 'company', 'documents', 'roles']} act={act} />]
    case 'account-kind':
      return [detail ?? 'Счета и вклады', <Links ids={['accounts', 'account', 'exchange']} act={act} />]
    case 'payment':
      return [detail === 'Между счетами' ? 'Перевод между счетами' : 'Платёж по реквизитам', <PaymentForm {...props} />]
    case 'receipt':
      return ['Детали платежа', <Details rows={[
        ['Получатель', demo.payment.recipient],
        ['Сумма', money(demo.payment.amount) + ' TJS'],
        ['Способ', demo.payment.method],
        ['Банк', 'АО «Банк 131»'],
      ]} />]
    case 'template': {
      const name = demo.templates[index] ?? templates[index]?.name ?? ''
      return ['Изменить шаблон', (
        <SheetForm submit="Сохранить" onSubmit={data => {
          const title = String(data.get('template')).trim()
          if (!title) return
          finish('Шаблон сохранён', { templates: { ...demo.templates, [index]: title } })
        }}>
          <Field label="Название" name="template" value={name} />
          <Button onClick={() => finish('Шаблон удалён', { templates: { ...demo.templates, [index]: null } })}>Удалить шаблон</Button>
        </SheetForm>
      )]
    }
    case 'currency':
      return ['Выберите валюту', (
        <div className={styles.sheetLinks}>
          {exchangeCurrencies.map(currency => (
            <Button key={currency.code} onClick={() => {
              const currencies: [string, string] = [...demo.currencies]
              const other = index === 0 ? 1 : 0
              if (currencies[other] === currency.code) currencies[other] = currencies[index]
              currencies[index] = currency.code
              change({ currencies })
              close()
            }}>{currency.flag}　{currency.code}</Button>
          ))}
        </div>
      )]
    case 'conversion': {
      const { amount, from, to, rate } = exchangeQuote(demo)
      if (!Number.isFinite(amount) || amount <= 0) return ['Обмен валют', <p>Укажите сумму больше нуля.</p>]
      return ['Подтвердить обмен', (
        <>
          <div className={styles.conversion}>
            <strong>{money(amount)} {from.code}</strong>
            <ArrowDown size={20} />
            <strong>{money(amount * rate)} {to.code}</strong>
          </div>
          <button className={styles.primary} onClick={() => finish('Обмен выполнен в демо', { exchangeAmount: '' })}>Обменять</button>
        </>
      )]
    }
    case 'statement':
      return ['Выписка', (
        <SheetForm submit="Показать операции" onSubmit={data => {
          change({ filters: { type: '', currency: '', period: String(data.get('period')) } })
          act(['go', 'history'])
        }}>
          <label>Период<select name="period"><option value="">Всё время</option><option>Сегодня</option><option>Вчера</option></select></label>
        </SheetForm>
      )]
    case 'transaction': {
      const item = detail === 'home'
        ? { name: 'ООО «Еврострой»', amount: '+1,3 млн TJS', kind: 'Поступление на счёт' }
        : transactions[index] ?? transactions[0]
      return ['Детали операции', <Details rows={[['Контрагент', item.name], ['Сумма', item.amount], ['Тип', item.kind]]} />]
    }
    case 'sign':
      return ['Подписать платёж', (
        <>
          <Details rows={[['Получатель', 'Контрагент'], ['Сумма', '12 467 TJS']]} />
          <button className={styles.primary} onClick={() => finish('Платёж подписан в демо', { signed: true })}>Подписать</button>
        </>
      )]
    case 'employees':
      return ['Сотрудники', (
        <>
          <Details rows={[[demo.profile, 'Администратор'], ['Иван Иванов', 'Бухгалтер']]} />
          <Button onClick={() => act(['go', 'roles'])}>Управление ролями</Button>
        </>
      )]
    case 'document': {
      const document = demo.docs[index]
      return [document?.name ?? 'Документ', (
        <div className={styles.previewFile}>
          <FileText size={36} />
          <strong>{document?.file}</strong>
          <p>Карточка документа из макета</p>
        </div>
      )]
    }
    case 'upload':
      return [detail ? 'Обновить документ' : 'Добавить документ', (
        <SheetForm submit="Сохранить документ" onSubmit={data => {
          const file = data.get('file') as File
          const name = String(data.get('name')).trim()
          if (!name || !file.name) return
          const item = { name, file: file.name }
          const docs = detail ? demo.docs.map((doc, i) => i === index ? item : doc) : [...demo.docs, item]
          change({ docs })
          act(['go', 'documents'])
          notify('Документ добавлен в демо')
        }}>
          <Field label="Название" name="name" value={detail ? demo.docs[index]?.name : ''} />
          <label>Файл<input type="file" required name="file" accept="application/pdf,image/*" /></label>
        </SheetForm>
      )]
    case 'role': {
      const role = demo.roles[index]
      return [role?.name ?? 'Роль', <Details rows={[['Права доступа', role?.description ?? '']]} />]
    }
    case 'new-role':
      return ['Новая роль', (
        <SheetForm submit="Создать роль" onSubmit={data => {
          const name = String(data.get('role')).trim()
          if (!name) return
          finish('Роль создана', { roles: [...demo.roles, { name, description: String(data.get('access')) }] })
        }}>
          <Field label="Название роли" name="role" />
          <label>Права доступа<select name="access">
            <option>Чтение и экспорт данных</option><option>Управление платежами</option><option>Полный доступ</option>
          </select></label>
        </SheetForm>
      )]
    case 'edit-profile':
      return ['Редактировать профиль', (
        <SheetForm submit="Сохранить" onSubmit={data => {
          const profile = String(data.get('profile')).trim()
          if (profile) finish('Профиль обновлён', { profile })
        }}>
          <Field label="Имя" name="profile" value={demo.profile} />
        </SheetForm>
      )]
    case 'chat-search':
      return [detail === 'sort' ? 'Список чатов' : 'Поиск по чатам', <ChatSearch {...props} />]
    case 'chat-actions':
      return [detail === 'manager' ? 'Подключить менеджера' : 'Связь с банком', (
        <div className={styles.sheetLinks}>
          <Button onClick={() => finish('Менеджер подключён в демочате', {
            messages: [...demo.messages, 'Запрос на подключение менеджера'],
          })}>Подключить менеджера</Button>
          <Button onClick={() => act(['open', 'statement'])}>Получить выписку</Button>
        </div>
      )]
    case 'notifications':
      return ['Уведомления', (
        <>
          <p>Акция Zinda. Приглашайте друзей пользоваться банком.</p>
          <Button onClick={() => finish('Уведомления прочитаны', { notificationsRead: true })}>Отметить прочитанными</Button>
        </>
      )]
    case 'attachment':
      if (detail === 'upload') return ['Прикрепить файл', (
        <SheetForm submit="Прикрепить" onSubmit={data => {
          const file = data.get('file') as File
          if (file.name) finish('Файл прикреплён', { attachment: file.name })
        }}>
          <label>Файл<input type="file" name="file" required /></label>
        </SheetForm>
      )]
      if (detail?.startsWith('photo')) return ['Фото', <div className={styles.chatPhoto} role="img" aria-label="Горное озеро" />]
      return ['Презентация', <Details rows={[['Тип файла', 'PPTX'], ['Размер', '40,4 МБ']]} />]
  }
}

export function PrototypeSheet(props: Props) {
  const dialog = useRef<HTMLElement>(null)
  const [title, content] = sheetContent(props)
  useLayoutEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    dialog.current?.focus({ preventScroll: true })
    return () => {
      if (previous?.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])

  return (
    <div className={styles.overlay}>
      <button className={styles.scrim} tabIndex={-1} aria-label="Закрыть панель" onClick={props.close} />
      <section
        ref={dialog} className={styles.sheet} role="dialog" aria-modal="true" tabIndex={-1}
        aria-labelledby="zinda-sheet-title"
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.stopPropagation()
            props.close()
          }
          if (event.key === 'Tab' && dialog.current) {
            const items = [...dialog.current.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]')]
            const destination = event.shiftKey
              ? document.activeElement === items[0] || document.activeElement === dialog.current ? items.at(-1) : undefined
              : document.activeElement === items.at(-1) ? items[0] : undefined
            if (destination) {
              event.preventDefault()
              destination.focus()
            }
          }
        }}
      >
        <header>
          <h2 id="zinda-sheet-title">{title}</h2>
          <button aria-label="Закрыть" className={styles.close} onClick={props.close}><X size={20} /></button>
        </header>
        {content}
      </section>
    </div>
  )
}
