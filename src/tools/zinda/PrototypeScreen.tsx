import { useLayoutEffect, useRef, useState } from 'react'
import { screens, type Box, type ScreenId } from './screens'
import {
  AccountScreen, AccountsScreen, ExchangeScreen, FiltersScreen, HistoryScreen, HomeScreen,
  PaymentsScreen, ResultScreen, TemplatesScreen,
} from './BankPrimary'
import {
  ChatScreen, ChatsScreen, CompanyDataScreen, CompanyScreen, DocumentsScreen, RolesScreen, UserScreen,
} from './BankSecondary'
import { HomeIndicator } from './BankUI'
import { PrototypeSheet } from './PrototypeSheet'
import type { OpenSheet, ScreenProps } from './prototypeState'
import styles from './ZindaPrototype.module.css'
import css from './BankUI.module.css'

type Props = ScreenProps & {
  hints: boolean
  original: boolean
  sheet: OpenSheet | null
  notice: string
  closeSheet: () => void
  notify: (message: string) => void
}

const pages: Record<ScreenId, (props: ScreenProps & { notify: Props['notify'] }) => React.JSX.Element> = {
  home: HomeScreen, accounts: AccountsScreen, account: AccountScreen, payments: PaymentsScreen,
  templates: TemplatesScreen, exchange: ExchangeScreen, result: ResultScreen, success: ResultScreen,
  history: HistoryScreen, filters: FiltersScreen, user: UserScreen, company: CompanyScreen,
  'company-data': CompanyDataScreen, documents: DocumentsScreen, roles: RolesScreen, chats: ChatsScreen, chat: ChatScreen,
}

export function PrototypeScreen({ screen, hints, original, sheet, notice, closeSheet, notify, ...controls }: Props) {
  const { image, name } = screens[screen]
  const crop: Box = image.crop ?? [0, 0, image.width, image.height]
  const [x, y, width, height] = crop
  const frame = useRef<HTMLDivElement>(null)
  const lastScreen = useRef(screen)
  const [zoom, setZoom] = useState(1)
  const Page = pages[screen]
  const dark = screen === 'chats' || screen === 'chat'

  useLayoutEffect(() => {
    const node = frame.current
    if (!node) return
    setZoom(node.getBoundingClientRect().width / 375)
    const observer = new ResizeObserver(([entry]) => setZoom(entry.contentRect.width / 375))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (lastScreen.current === screen) return
    lastScreen.current = screen
    frame.current?.focus({ preventScroll: true })
  }, [screen])

  return (
    <div className={styles.phone}>
      <div className={styles.frame} ref={frame} tabIndex={-1} role="group" aria-label={name}
        data-screen={screen} data-hints={hints && !original} data-reference={original}
        style={{ aspectRatio: width + ' / ' + height }}>
        <div className={css.bank} aria-hidden={original || undefined} hidden={original} inert={Boolean(sheet)}
          data-bank data-dark={dark} style={{ zoom, height: height / width * 375 }}>
          <Page key={screen} screen={screen} {...controls} notify={notify} />
          {!['roles', 'documents', 'account', 'result', 'payments'].includes(screen) && <HomeIndicator />}
        </div>
        {original && (
          <img className={styles.screenshot} src={image.src} alt={'Исходный экран · ' + name} draggable={false}
            width={image.width} height={image.height}
            style={{
              width: image.width / width * 100 + '%', height: image.height / height * 100 + '%',
              left: -x / width * 100 + '%', top: -y / height * 100 + '%',
            }}
          />
        )}
        {sheet && !original && (
          <PrototypeSheet key={sheet.kind + ':' + (sheet.detail ?? '')} {...controls}
            sheet={sheet} close={closeSheet} notify={notify} />
        )}
        <div className={notice && !original ? styles.toast : styles.visuallyHidden} role="status">{notice}</div>
      </div>
    </div>
  )
}
