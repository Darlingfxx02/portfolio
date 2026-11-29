import type { CSSProperties } from 'react'
import type { RibbonPalette } from '@/components/HomeGradient/ribbonGradient'
import styles from './Footer.module.css'

export function Footer({ palette }: { palette?: RibbonPalette }) {
  const glowColors = palette ? {
    '--footer-glow-start': palette[0],
    '--footer-glow-middle': palette[1],
    '--footer-glow-end': palette[3],
  } as CSSProperties : undefined

  return (
    <footer id="site-footer" className={styles.section} style={glowColors}>
      <div className={styles.frame}>
        <p className={styles.wordmark}>DarlingFxx</p>
      </div>
    </footer>
  )
}
