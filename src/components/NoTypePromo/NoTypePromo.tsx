import { useState, type CSSProperties } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { GlassContent } from '@glass-sdk/liquid-glass'
import { GlassGroup, GlassLens } from '@/components/PortfolioHeader/GlassLayer'
import { useLang } from '@/lib/i18n'
import { trackEvent, trackNoTypeClick } from '@/lib/analytics'
import { glassFill, glassSamplingGutter, type GlassSettings } from '@/lib/glass/glassSettings'
import { NoTypeFace } from './NoTypeFace'
import styles from './NoTypePromo.module.css'

export function NoTypePromo({ glass }: { glass: GlassSettings }) {
  const { lang } = useLang()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const fill = glassFill(glass.shell)

  return (
    <GlassGroup className={styles.scene}
      style={{ '--glass-gutter': `${glassSamplingGutter(glass)}px` } as CSSProperties}
      backdrop={<GlassContent className={styles.backdrop} aria-hidden="true" />}>
      <GlassLens className={styles.card} radius={14}
        optics={glass.shell} style={{ background: fill }} render={
          <a
            href="https://notype.tech/?utm_source=portfolio&utm_medium=referral&utm_campaign=cross_site&utm_content=notype_card"
            target="_blank"
            rel="noopener noreferrer"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setHovered(true)
            }}
            onPointerLeave={() => setHovered(false)}
            onPointerCancel={() => setHovered(false)}
            onFocus={(event) => setFocused(event.currentTarget.matches(':focus-visible'))}
            onBlur={() => setFocused(false)}
            aria-label={
              lang === 'ru'
                ? 'No Type — мой продукт. Открыть сайт'
                : 'No Type — my product. Visit the website'
            }
            onClick={(event) => {
              if (event.defaultPrevented) return
              trackEvent('product_opened', { target: 'notype' })
              trackNoTypeClick()
            }}
            onAuxClick={(event) => {
              if (event.button === 1 && !event.defaultPrevented) {
                trackEvent('product_opened', { target: 'notype' })
                trackNoTypeClick()
              }
            }}
          />
        }>
        <span className={styles.face} aria-hidden>
          <NoTypeFace active={hovered || focused} />
        </span>
        <span className={styles.copy}>
          <span className={styles.title}>No Type</span>
          <span className={styles.description}>
            {lang === 'ru'
              ? 'Создал и выпустил приложение для голосового ввода.'
              : 'Designed, built, and released a voice typing app.'}
          </span>
        </span>
        <GlassLens className={styles.open} radius="circle"
          optics={glass.indicator}
          style={{ background: glassFill(glass.indicator) }} render={<span />} aria-hidden="true">
          <ArrowUpRight size={20} weight="regular" />
        </GlassLens>
      </GlassLens>
    </GlassGroup>
  )
}
