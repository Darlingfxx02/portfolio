import type { ButtonHTMLAttributes, ReactNode } from 'react'
import {
  CaretDown, CaretLeft,
  ChatCircleDots, House, MagnifyingGlass, Minus, Money, Plus, SquaresFour, WifiHigh, X,
} from '@phosphor-icons/react'
import type { Action, ScreenId } from './screens'
import css from './BankUI.module.css'

type Act = (action: Action) => void

export function StatusBar() {
  return <div className={css.status} aria-hidden="true">
    <strong>9:41</strong>
    <span className={css.island} />
    <span className={css.statusIcons}>
      <span className={css.signal}><i /><i /><i /><i /></span>
      <WifiHigh size={17} weight="bold" />
      <span className={css.battery} />
    </span>
  </div>
}

export function HomeIndicator() {
  return <div className={css.homeIndicator} aria-hidden="true" />
}

export function IconButton({ label, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return <button type="button" aria-label={label} className={css.iconButton + ' ' + className} {...props} />
}

export function ScreenHeader({ title, fallback, act, plain = false, children }: {
  title?: string; fallback: ScreenId; act: Act; plain?: boolean; children?: ReactNode
}) {
  return <header className={css.screenHeader} data-plain={plain}>
    <IconButton label="Назад" onClick={() => act(['back', fallback])}><CaretLeft size={20} /></IconButton>
    {title && <h2>{title}</h2>}
    <div className={css.headerActions}>{children}</div>
  </header>
}

export function Dock({ active, act, dark = false, compact = false }: {
  active: ScreenId; act: Act; dark?: boolean; compact?: boolean
}) {
  const entries = [
    { id: 'home', name: 'Главная', Icon: House, action: ['go', 'home'] },
    { id: 'payments', name: 'Платежи', Icon: Money, action: ['go', 'payments'] },
    { id: 'chats', name: 'Чат', Icon: ChatCircleDots, action: ['go', 'chats'] },
    { id: 'services', name: 'Сервисы', Icon: SquaresFour, action: ['open', 'services'] },
  ] as const
  const order = compact ? [entries[0], entries[1], entries[3], entries[2]] : entries
  return <nav aria-label="Основная навигация" className={css.dock} data-compact={compact} data-dark={dark}>
    {order.map(({ id, name, Icon, action }) => (
      <button key={id} type="button" aria-current={active === id ? 'page' : undefined} aria-label={name} onClick={() => act(action)}>
        <Icon size={22} weight="fill" />{!compact && <span>{name}</span>}
      </button>
    ))}
    {compact && <button type="button" aria-label="Личный профиль" onClick={() => act(['go','user'])}><span className={css.dockAvatar}>ℛ</span></button>}
  </nav>
}

export function Pill({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={css.pill + ' ' + className} {...props} />
}

export function Search({ label, value, setValue, placeholder = 'Поиск по названию', trailing }: {
  label: string; value: string; setValue: (value: string) => void; placeholder?: string; trailing?: ReactNode
}) {
  return <label className={css.search}>
    <MagnifyingGlass size={21} />
    <input type="search" aria-label={label} placeholder={placeholder} value={value} onChange={event => setValue(event.target.value)} />
    {trailing}
  </label>
}

export function Tabs({ labels, active, onChange }: { labels: string[]; active: number; onChange: (i: number) => void }) {
  return <div className={css.tabs}>
    {labels.map((label, i) => <Pill key={label} aria-pressed={active === i} onClick={() => onChange(i)}>{label}</Pill>)}
  </div>
}

export function Flag({ code }: { code: string }) {
  return <span className={css.flag} data-code={code} aria-hidden="true">
    {code === 'TJS' && <span>♛</span>}
    {code === 'EUR' && Array.from({ length: 12 }, (_, i) =>
      <i key={i} style={{ transform: 'rotate(' + (i * 30) + 'deg) translateY(-11px)' }}>✦</i>
    )}
    {code === 'USD' && <span>✦✧</span>}
  </span>
}

export function TransactionIcon({ incoming }: { incoming: boolean }) {
  const Icon = incoming ? Plus : Minus
  return <span className={css.transactionIcon} data-incoming={incoming}><Icon size={15} weight="bold" /></span>
}

export function Currency({ code, label, onClick }: { code: string; label: string; onClick: () => void }) {
  return <button type="button" className={css.currency} aria-label={label} onClick={onClick}>
    <Flag code={code} /><strong>{code}</strong><CaretDown size={15} />
  </button>
}

export function Dismiss({ action }: { action: () => void }) {
  return <IconButton label="Закрыть" onClick={action}><X size={20} /></IconButton>
}
