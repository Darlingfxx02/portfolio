import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowCounterClockwise, Eye, CursorClick, ListBullets } from '@phosphor-icons/react'
import { screens, screenGroups, type Action, type ScreenId } from './screens'
import { accountPdf, initialDemo, type Demo, type OpenSheet } from './prototypeState'
import { PrototypeScreen } from './PrototypeScreen'
import styles from './ZindaPrototype.module.css'

const title = 'Zinda · Мобильный прототип'

function screenFromUrl(): ScreenId {
  const key = new URLSearchParams(window.location.search).get('screen')
  return key && Object.hasOwn(screens, key) ? key as ScreenId : 'home'
}

export default function ZindaPrototype() {
  const [screen, setScreen] = useState(screenFromUrl)
  const [hints, setHints] = useState(false)
  const [original, setOriginal] = useState(false)
  const [demo, setDemo] = useState(initialDemo)
  const [sheet, setSheet] = useState<OpenSheet | null>(null)
  const [notice, setNotice] = useState('')
  const noticeTimeout = useRef(0)

  useEffect(() => {
    document.title = title
    document.documentElement.lang = 'ru'
    const onPopState = () => {
      setScreen(screenFromUrl())
      setSheet(null)
      setOriginal(false)
      setNotice('')
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.clearTimeout(noticeTimeout.current)
    }
  }, [])

  function notify(message: string) {
    window.clearTimeout(noticeTimeout.current)
    setNotice(message)
    noticeTimeout.current = window.setTimeout(() => setNotice(''), 2700)
  }

  function go(next: ScreenId, replace = false) {
    if (next !== screen || replace) {
      const url = new URL(window.location.href)
      if (next === 'home') url.searchParams.delete('screen')
      else url.searchParams.set('screen', next)
      const historyState = replace ? null : { fromZinda: screen }
      if (replace) window.history.replaceState(historyState, '', url)
      else window.history.pushState(historyState, '', url)
      setScreen(next)
    }
    setSheet(null)
    setOriginal(false)
    setNotice('')
  }

  function change(update: Partial<Demo>) {
    setDemo(current => ({ ...current, ...update }))
  }

  function act(action: Action) {
    switch (action[0]) {
      case 'go':
        go(action[1])
        break
      case 'back':
        if (window.history.state?.fromZinda) window.history.back()
        else go(action[1], true)
        break
      case 'open':
        setSheet({ kind: action[1], detail: action[2] })
        break
      case 'copy':
        navigator.clipboard.writeText(action[1]).then(
          () => notify('Скопировано'),
          () => notify('Не удалось скопировать'),
        )
        break
      case 'download': {
        const account = action[1] === 'Реквизиты счёта'
        const details = (action[2] ?? 'Технологии Будущего') + '\nИНН: 45567983\nЮрисдикция: Таджикистан'
        const file = account
          ? accountPdf(action[2] ?? '2040583965294')
          : new Blob([action[1] + '\n\n' + details], { type: 'text/plain;charset=utf-8' })
        const url = URL.createObjectURL(file)
        Object.assign(document.createElement('a'), { href: url, download: action[1] + (account ? '.pdf' : '.txt') }).click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
        notify('Демо-данные скачаны')
        break
      }
    }
  }

  function reset() {
    setDemo(initialDemo())
    go('home', true)
  }

  return (
    <main className={styles.workbench}>
      <header className={styles.topbar}>
        <a className={styles.brand} href="/#case/zinda">
          <ArrowLeft size={15} />
          <img src="/company-favicons/zinda.svg" width={23} height={23} alt="" />
          <span>Zinda</span>
        </a>
        <div className={styles.toolbar}>
          <button aria-label="Подсказки" aria-pressed={hints} disabled={original} onClick={() => setHints(value => !value)} title="Показать интерактивные элементы">
            <CursorClick size={17} /><span>Подсказки</span>
          </button>
          <button aria-label="Оригинал" aria-pressed={original} onClick={() => { setOriginal(value => !value); setSheet(null); setNotice('') }} title="Сравнить с исходным изображением">
            <Eye size={17} /><span>Оригинал</span>
          </button>
          <button aria-label="Сначала" onClick={reset} title="Сбросить демо"><ArrowCounterClockwise size={17} /><span>Сначала</span></button>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.rail}>
          <div className={styles.intro}>
            <h1>Мобильный прототип</h1>
            <p>Четыре сценария на демо-данных. Нажимайте на элементы внутри телефона.</p>
          </div>
          <nav className={styles.scenarios} aria-label="Экраны прототипа">
            {screenGroups.map(group => (
              <div key={group.entry} className={styles.scenario}>
                <button
                  className={styles.scenarioTitle}
                  aria-expanded={group.items.includes(screen)}
                  onClick={() => go(group.entry)}
                >
                  {group.name}
                </button>
                {group.items.includes(screen) && (
                  <ul>
                    {group.items.map(id => (
                      <li key={id}>
                        <button aria-current={id === screen ? 'step' : undefined} onClick={() => go(id)}>
                          {screens[id].name}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <div className={styles.mobileMenu}>
            <ListBullets size={18} />
            <select aria-label="Открыть экран" value={screen} onChange={event => go(event.currentTarget.value as ScreenId)}>
              {screenGroups.map(group => (
                <optgroup key={group.entry} label={group.name}>
                  {group.items.map(id => <option key={id} value={id}>{screens[id].name}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
        </aside>
        <section className={styles.stage} aria-label="Предпросмотр">
          <PrototypeScreen
            screen={screen} demo={demo} change={change} act={act}
            hints={hints} original={original} sheet={sheet} notice={notice}
            closeSheet={() => setSheet(null)} notify={notify}
          />
          <div className={styles.caption} aria-live="polite">
            <h2>{screens[screen].name}</h2>
            <p>{original ? 'Исходный экран' : screens[screen].next}</p>
          </div>
        </section>
      </div>
    </main>
  )
}
