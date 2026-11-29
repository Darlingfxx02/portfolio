import { useState } from 'react'
import {
  ArrowsDownUp, ArrowClockwise, BellSimple, CirclesFour, DotsThreeVertical, FileText,
  Headphones, Heart, List, MagnifyingGlass, NotePencil, Paperclip, PaperPlaneRight, Pencil,
  Phone, Plus, PushPin, Users, WhatsappLogo,
} from '@phosphor-icons/react'
import type { Action } from './screens'
import type { ScreenProps } from './prototypeState'
import { Dock, IconButton, Pill, ScreenHeader, Search, StatusBar, Tabs } from './BankUI'
import { artwork } from './BankPrimary'
import css from './BankUI.module.css'

const companyList = [
  { name: 'Технологии Будущего', id: '456773892', image: 'company-blue' },
  { name: 'ЭкоСистемы', id: '456738942', image: 'company' },
  { name: 'Инновации 360', id: '446758390', image: 'company-alt' },
]

export function UserScreen({ demo, act, change }: ScreenProps) {
  function selectCompany(name: string) {
    change({ company: name })
    act(['go', 'company'])
  }

  return <div className={css.profile}>
    <StatusBar /><ScreenHeader fallback="home" act={act} />
    <div className={css.identity}>
      <div className={css.identityPhoto}><img src={artwork + 'avatar.png'} alt="" />
        <IconButton label="Изменить фото или данные" onClick={() => act(['open','edit-profile'])}><Pencil size={18} /></IconButton>
      </div>
      <h2>{demo.profile}</h2><p>@davletovayrat</p>
      <Pill onClick={() => act(['open', 'edit-profile'])}><NotePencil size={17} /> Изменить данные</Pill>
    </div>
    <section className={css.profileCard}>
      <header><h3>Мои компании</h3><Pill onClick={() => act(['open', 'companies'])}><Plus size={18} /> Добавить</Pill></header>
      {companyList.map(company => <button key={company.name} className={css.companyRow} onClick={() => selectCompany(company.name)}>
        <img src={artwork + company.image + '.png'} alt="" />
        <span><strong>{company.name}</strong><small>ИНН {company.id}</small></span><List size={18} />
      </button>)}
    </section>
  </div>
}

export function CompanyScreen({ demo, act }: ScreenProps) {
  const shortcuts = [
    { name: 'Данные', Icon: FileText, action: ['go', 'company-data'] },
    { name: 'Сотрудники', Icon: Users, action: ['open', 'employees'] },
    { name: 'Роли', Icon: CirclesFour, action: ['go', 'roles'] },
  ] as const

  return <div className={css.profile} data-company>
    <StatusBar /><ScreenHeader fallback="user" act={act} />
    <div className={css.profileScroll}>
      <div className={css.identity}>
        <div className={css.identityPhoto}><img src={artwork + 'company.png'} alt="" />
          <IconButton label="Изменить данные компании" onClick={() => act(['go','company-data'])}><Pencil size={18} /></IconButton>
        </div>
        <h2>{demo.company || 'ЭкоСистемы'}</h2><p>ИНН 45567983 ・ 23 сотрудника</p>
      </div>
      <div className={css.companyActions}>
        {shortcuts.map(({ name, Icon, action }) => <button key={name} onClick={() => act(action)}>
          <span><Icon size={23} weight="fill" /></span>{name}
        </button>)}
      </div>
      <button className={css.companyReminder} onClick={() => act(['go','company-data'])}>
        <span><BellSimple size={20} weight="fill" /></span>
        <div><strong>Изменение данных</strong><p>Если данные вашей компании изменились, уведомите банк не позднее 30 рабочих дней</p></div>
      </button>
      <section className={css.profileCard}>
        <header>
          <button className={css.sectionLink} aria-label="Все документы компании" onClick={() => act(['go','documents'])}>Документы</button>
          <Pill onClick={() => act(['open','upload'])}><Plus size={18} /> Добавить</Pill>
        </header>
        {demo.docs.map((item, index) => <button key={index} className={css.companyRow} onClick={() => act(['open','document',String(index)])}>
          <span className={css.docIcon}><FileText size={20} weight="fill" /></span>
          <span><strong>{index < 3 ? 'Документ 1' : item.name}</strong><small>{index < 3 ? 'Документ_01.pdf' : item.file}</small></span>
        </button>)}
      </section>
    </div>
  </div>
}

export function CompanyDataScreen({ demo, act }: ScreenProps) {
  const company = demo.company || 'Технологии Будущего'
  const fields = [
    ['Наименование', company], ['Юр. адрес', '184853, просп. Саади Шерози, 11, Душанбе компании'],
    ['Дата регистрации', '24.03.2025'], ['ИНН (РНН)', '45567983'], ['ОГРН/ОГРНИП', '4556798345567983'],
    ['Юрисдикция', 'Таджикистан'], ['SWIFT', 'ZINDTJ22'],
  ]
  return <div className={css.companyData}>
    <StatusBar /><ScreenHeader title="Данные" fallback="company" act={act} />
    <div className={css.dataNotice}>
      <span>Для изменения полей необходимо обновить документы</span>
      <Pill onClick={() => act(['open','upload'])}>Обновить</Pill>
    </div>
    <dl className={css.companyFields}>
      {fields.map(([label, value]) => <div key={label}>
        <dt>{label}</dt><dd>{value}</dd>
        <IconButton label={'Обновить ' + label} onClick={() => act(['open','upload'])}><NotePencil size={23} /></IconButton>
      </div>)}
    </dl>
    <div className={css.companyDataActions}>
      <Pill onClick={() => act(['download','Данные компании', company])}>Скачать</Pill>
      <Pill onClick={() => act(['copy', company + ' · ИНН 45567983'])}>Скопировать</Pill>
    </div>
  </div>
}

function FileThumbnail() {
  return <span className={css.fileThumbnail} aria-hidden="true">
    {Array.from({ length: 10 }, (_, i) => <i key={i} />)}
  </span>
}

export function DocumentsScreen({ demo, change, act }: ScreenProps) {
  const [query, setQuery] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const filtered = demo.docs.map((item, index) => ({ ...item, index })).filter(item =>
    (!onlyFavorites || demo.favorites.includes(item.index)) && item.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  function toggleFavorite(index: number) {
    const favorites = demo.favorites.includes(index)
      ? demo.favorites.filter(id => id !== index)
      : [...demo.favorites, index]
    change({ favorites })
  }

  return <div className={css.documents}>
    <ScreenHeader fallback="company" act={act} />
    <h2 className={css.largeTitle}>Документы</h2>
    <Search label="Поиск документов" value={query} setValue={setQuery} />
    <Tabs labels={['Все', '♡ Избранные']} active={Number(onlyFavorites)} onChange={i => setOnlyFavorites(i === 1)} />
    <div className={css.docsList}>
      {filtered.map(item => {
        const marked = demo.favorites.includes(item.index)
        return <article key={item.index} className={css.docCard}>
          <header><span>{item.name}{item.index === 2 && <small>На проверке</small>}</span>
            <IconButton label={'Обновить · ' + item.name} onClick={() => act(['open', 'upload', String(item.index)])}><ArrowClockwise size={20} /></IconButton>
            <IconButton label={'Избранное · ' + item.name} aria-pressed={marked}
              onClick={() => toggleFavorite(item.index)}><Heart size={20} weight={marked ? 'fill' : 'regular'} /></IconButton>
          </header>
          <button className={css.fileLink} aria-label={item.name} onClick={() => act(['open', 'document', String(item.index)])}>
            <FileThumbnail /><span>{item.file}<small>76КБ</small></span>
          </button>
        </article>
      })}
      {!filtered.length && <p className={css.empty}>Документы не найдены</p>}
    </div>
  </div>
}

export function RolesScreen({ demo, act }: ScreenProps) {
  const [query, setQuery] = useState('')
  const filtered = demo.roles.map((role, index) => ({ ...role, index })).filter(role => role.name.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className={css.roles}>
    <h2 className={css.largeTitle}>Роли</h2>
    <Search label="Поиск ролей" value={query} setValue={setQuery} />
    <div className={css.roleList}>
      {filtered.map(role => <article className={css.role} key={role.index}>
        <h3>{role.name}</h3><p>{role.description}</p>
        <Pill aria-label={'Подробнее · ' + role.name} onClick={() => act(['open','role',String(role.index)])}>Подробнее</Pill>
      </article>)}
      {!filtered.length && <p className={css.empty}>Роли не найдены</p>}
      <Pill onClick={() => act(['open','new-role'])}><Plus size={19} />Создать новую роль</Pill>
    </div>
  </div>
}

export function ChatsScreen({ demo, act }: ScreenProps) {
  return <div className={css.dark}>
    <StatusBar />
    <ScreenHeader title="Чаты" fallback="home" act={act} plain>
      <IconButton label="Сортировка чатов" onClick={() => act(['open', 'chat-search','sort'])}><ArrowsDownUp size={19} /></IconButton>
      <IconButton label="Поиск по чатам" onClick={() => act(['open', 'chat-search'])}><MagnifyingGlass size={20} /></IconButton>
    </ScreenHeader>
    <div className={css.hotline}>
      <span>Горячая линия банка Zinda:<strong>+992 433 77 66 44</strong></span>
      <Pill onClick={() => act(['open','chat-actions'])}><Phone size={17} /> Позвонить</Pill>
    </div>
    <button className={css.chatRow} onClick={() => act(['open','notifications'])}>
      <span className={css.chatBadge}><BellSimple size={23} weight="fill" /></span>
      <span className={css.chatListText}><strong>Уведомления <PushPin size={14} /></strong>
        <small>Акция: Приглашай друзей пользоваться нашим банком и полу...</small></span>
      <span className={css.chatMeta}>16:32{!demo.notificationsRead && <b>3</b>}</span>
    </button>
    <button className={css.chatRow} aria-label="Поддержка 24/7" onClick={() => act(['go', 'chat'])}>
      <span className={css.chatBadge}><Headphones size={24} /></span>
      <span className={css.chatListText}><strong>Поддержка 24/7 <PushPin size={14} /></strong>
        <small>Если остались вопросы, мы всегда на связи! 💬</small></span>
      <span className={css.chatMeta}>14:41</span>
    </button>
    <Dock active="chats" act={act} compact dark />
  </div>
}

const chatAttachments: { label: string; detail: string; photo: boolean }[] = [
  { label: 'Открыть фото 1', detail: 'photo-1', photo: true },
  { label: 'Открыть фото 2', detail: 'photo-2', photo: true },
  { label: 'Открыть презентацию 1', detail: 'file-1', photo: false },
  { label: 'Открыть презентацию 2', detail: 'file-2', photo: false },
]

export function ChatScreen({ demo, change, act, notify }: ScreenProps & { notify: (message: string) => void }) {
  const [draft, setDraft] = useState('')
  const send = () => {
    if (!draft.trim() && !demo.attachment) return
    const message = [draft.trim(), demo.attachment ? '📎 ' + demo.attachment : ''].filter(Boolean).join('\n')
    change({ messages: [...demo.messages, message], attachment: '' })
    setDraft('')
    requestAnimationFrame(() => document.getElementById('zinda-latest-message')?.scrollIntoView({ block: 'nearest' }))
    notify('Сообщение в демочате')
  }
  const chatActions: { label: string; Icon: typeof Phone; action: Action }[] = [
    { label: 'WhatsApp', Icon: WhatsappLogo, action: ['open','chat-actions'] },
    { label: 'Позвонить', Icon: Phone, action: ['open','chat-actions'] },
    { label: 'Действия чата', Icon: DotsThreeVertical, action: ['open','chat-actions'] },
  ]
  return <div className={css.dark + ' ' + css.chatScreen}>
    <StatusBar />
    <ScreenHeader title="Поддержка 24/7" fallback="chats" act={act} plain>
      {chatActions.map(({ label, Icon, action }) => <IconButton key={label} label={label} onClick={() => act(action)}><Icon size={19} weight="fill" /></IconButton>)}
    </ScreenHeader>
    <div className={css.messages} role="log" aria-label="Сообщения чата">
      <div className={css.incoming}>Возврат средств займёт до 5 рабочих дней. Мы уже отправили запрос в платёжную систему — вы получите уведомление, как только деньги вернутся на счёт.<small>12:37</small></div>
      <div className={css.incoming}>Если остались вопросы, мы всегда на связи! 💬<small>12:37</small></div>
      <span className={css.dateChip}>27 октября</span>
      <div className={css.outgoing}>
        <div className={css.messageFiles}>
          {chatAttachments.map(file => <button key={file.detail} aria-label={file.label} onClick={() => act(['open','attachment',file.detail])}>
            {file.photo ? <><img src={artwork + 'chat-photo.png'} alt="" /><span className={css.photoSize}>137 КБ</span></>
              : <><FileText size={22} /><span>Презентация пр.</span><small>PPTX, 40,4 МБ</small></>}
          </button>)}
        </div>
        Не могу войти в приложение — пишет «Неверный код», хотя SMS только что пришло и я ввожу его правильно. Перевёл деньги другу, но они до сих пор «В обработке» уже 2 часа. Это нормально?
        <small>12:37 ✓</small>
      </div>
      {demo.messages.map((message, i) => <p id={i === demo.messages.length - 1 ? 'zinda-latest-message' : undefined}
        className={css.outgoing} key={i}>{message}</p>)}
      {!demo.messages.length && <small className={css.typing}><Pencil size={15} /> Поддержка пишет...</small>}
    </div>
    <div className={css.chatBottom}>
      {demo.attachment && <Pill onClick={() => change({ attachment: '' })}><Paperclip size={15} /> {demo.attachment} ×</Pill>}
      <div className={css.quickReplies}>
        <Pill onClick={() => act(['open','chat-actions','manager'])}>Подключить менеджера</Pill>
        <Pill onClick={() => act(['open','chat-actions','quick'])}>Быстрое действие</Pill>
        <Pill onClick={() => act(['open','statement'])}>Выписка</Pill>
      </div>
      <form className={css.composer} onSubmit={event => { event.preventDefault(); send() }}>
        <IconButton label="Прикрепить файл" onClick={() => act(['open','attachment','upload'])}><Plus size={21} /></IconButton>
        <input aria-label="Напишите сообщение" placeholder="Напишите сообщение" value={draft}
          onChange={event => setDraft(event.target.value)} />
        <IconButton label="Отправить сообщение" type="submit" disabled={!draft.trim() && !demo.attachment}><PaperPlaneRight size={19} weight="fill" /></IconButton>
      </form>
    </div>
  </div>
}
