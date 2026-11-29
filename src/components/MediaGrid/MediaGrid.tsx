import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react'
import { t, useLang } from '@/lib/i18n'
import { explorationMedia, type MediaSlot } from '@/data/explorationMedia'
import { WorkVideo } from '@/components/WorkVideo/WorkVideo'
import styles from './MediaGrid.module.css'

type CardRect = {
  top: number
  left: number
  width: number
  height: number
}

const cardRatios: Record<MediaSlot['size'], number> = {
  standard: 839 / 620,
  landscape: 4 / 3,
  tall: 839 / 660,
  short: 839 / 382,
  widePhones: 1708 / 1074.583,
  wide620: 1708 / 620,
  wideKyc: 3309 / 1475,
  video: 16 / 9,
}

const cardMotion = {
  duration: 460,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  fill: 'both' as const,
}

export function MediaGrid() {
  const { lang } = useLang()
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([])
  const dialogRefs = useRef<Array<HTMLDialogElement | null>>([])
  const viewerCardRefs = useRef<Array<HTMLDivElement | null>>([])
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [originRect, setOriginRect] = useState<CardRect | null>(null)
  const [isClosing, setIsClosing] = useState(false)

  const openCard = useCallback(
    (index: number, event: MouseEvent<HTMLButtonElement>) => {
      if (activeIndex !== null || isClosing) return

      const { top, left, width, height } =
        event.currentTarget.getBoundingClientRect()
      setOriginRect({ top, left, width, height })
      setActiveIndex(index)
    },
    [activeIndex, isClosing],
  )

  const closeCard = useCallback(async () => {
    if (activeIndex === null || isClosing) return

    const viewerCard = viewerCardRefs.current[activeIndex]
    const sourceCard = cardRefs.current[activeIndex]
    if (!viewerCard || !sourceCard) {
      setActiveIndex(null)
      setOriginRect(null)
      return
    }

    setIsClosing(true)

    const restoreGrid = () => {
      dialogRefs.current[activeIndex]?.close()
      viewerCard.getAnimations().forEach((animation) => animation.cancel())
      setActiveIndex(null)
      setOriginRect(null)
      window.requestAnimationFrame(() => {
        sourceCard.focus({ preventScroll: true })
        window.requestAnimationFrame(() => setIsClosing(false))
      })
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      restoreGrid()
      return
    }

    // Closing can start before the opening animation has finished.
    const currentTransform = getComputedStyle(viewerCard).transform
    viewerCard.getAnimations().forEach((animation) => animation.cancel())
    const currentRect = viewerCard.getBoundingClientRect()
    const targetRect = sourceCard.getBoundingClientRect()
    const animation = viewerCard.animate(
      [
        { transform: currentTransform },
        {
          transform: `translate(${targetRect.left - currentRect.left}px, ${
            targetRect.top - currentRect.top
          }px) scale(${targetRect.width / currentRect.width}, ${
            targetRect.height / currentRect.height
          })`,
        },
      ],
      cardMotion,
    )

    try {
      await animation.finished
    } catch {
      // An interrupted animation can safely fall through to the reset below.
    }

    restoreGrid()
  }, [activeIndex, isClosing])

  useLayoutEffect(() => {
    if (activeIndex === null || !originRect) return
    const dialog = dialogRefs.current[activeIndex]
    const viewerCard = viewerCardRefs.current[activeIndex]
    if (!dialog || !viewerCard) return

    // Promote the existing media to the top layer; never recreate or reparent
    // the video. Its decoder, current frame and playback clock stay intact.
    if (!dialog.open) dialog.showModal()
    viewerCard.focus({ preventScroll: true })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targetRect = viewerCard.getBoundingClientRect()
    const animation = viewerCard.animate(
      [
        {
          transform: `translate(${originRect.left - targetRect.left}px, ${
            originRect.top - targetRect.top
          }px) scale(${originRect.width / targetRect.width}, ${
            originRect.height / targetRect.height
          })`,
        },
        { transform: 'translate(0, 0) scale(1, 1)' },
      ],
      cardMotion,
    )

    return () => animation.cancel()
  }, [activeIndex, originRect])

  useEffect(() => {
    if (activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        void closeCard()
      }
      if (event.key === 'Tab') {
        event.preventDefault()
        viewerCardRefs.current[activeIndex]?.focus({ preventScroll: true })
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, closeCard])

  return (
    <section
      className={styles.grid}
      aria-label={lang === 'ru' ? 'Избранные работы' : 'Selected media'}
      data-viewing={activeIndex !== null && !isClosing ? '' : undefined}
    >
      {explorationMedia.map((slot, index) => {
        const expanded = index === activeIndex
        return (
          <div
            key={slot.src}
            className={`${styles.slot} ${styles[slot.size]} ${slot.wide ? styles.wide : ''}`}
            style={{ '--reveal-index': index } as CSSProperties}
            data-active={expanded ? '' : undefined}
          >
            <button
              ref={(node) => {
                cardRefs.current[index] = node
              }}
              type="button"
              className={styles.openButton}
              aria-label={`${lang === 'ru' ? 'Увеличить превью' : 'Expand preview'}: ${t(slot.alt, lang)}`}
              aria-haspopup="dialog"
              onPointerOver={(event) => event.stopPropagation()}
              onClick={(event) => openCard(index, event)}
            />
            <dialog
              ref={(node) => {
                dialogRefs.current[index] = node
              }}
              className={`${styles.viewer} ${expanded && isClosing ? styles.viewerClosing : ''}`}
              aria-label={t(slot.alt, lang)}
              aria-hidden={!expanded || undefined}
              onCancel={(event) => {
                event.preventDefault()
                void closeCard()
              }}
              onClick={(event) => {
                if (event.target === event.currentTarget) void closeCard()
              }}
            >
              <div
                ref={(node) => {
                  viewerCardRefs.current[index] = node
                }}
                className={styles.viewerCard}
                style={{ '--media-ratio': cardRatios[slot.size] } as CSSProperties}
                tabIndex={expanded ? -1 : undefined}
              >
                {slot.video ? (
                  <WorkVideo source={slot.video} paused={activeIndex !== null && !expanded} />
                ) : (
                  <img src={slot.src} alt={t(slot.alt, lang)} loading="lazy" decoding="async" draggable={false} />
                )}
              </div>
            </dialog>
          </div>
        )
      })}
    </section>
  )
}
