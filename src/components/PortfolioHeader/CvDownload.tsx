import type { RefObject } from 'react'
import { GlassGroup, GlassLens } from './GlassLayer'
import { cvDownloads } from '@/data/cvDownloads'
import { useLang } from '@/lib/i18n'
import { glassFill, glassSamplingGutter, type GlassSettings } from '@/lib/glass/glassSettings'
import { GlassBackdrop } from './GlassBackdrop'
import styles from './CvDownload.module.css'

export function CvDownload({ backdropRef, glass }: {
  backdropRef: RefObject<HTMLDivElement | null>
  glass: GlassSettings
}) {
  const { lang } = useLang()
  const { href, filename } = cvDownloads[lang]
  const label = lang === 'ru' ? 'Скачать резюме (CV, PDF)' : 'Download CV (PDF)'

  return (
    <GlassGroup className={styles.scene}
      backdrop={<GlassBackdrop sourceRef={backdropRef} gutter={glassSamplingGutter(glass)} />}>
      <GlassLens className={styles.optics} radius="circle"
        optics={glass.shell} style={{ background: glassFill(glass.shell) }} aria-hidden="true" />
      <a data-lg-ignore="" className={styles.trigger} href={href} download={filename}
        aria-label={label} title={label}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 10.5V3.75A1.25 1.25 0 0 1 5.75 2.5H14L19.5 8v2.5M14 2.5V8h5.5" />
          <path d="M10.25 14.8a3.75 3.75 0 1 0 0 5.4M13 13.75l3.25 7.5 3.25-7.5" />
        </svg>
      </a>
    </GlassGroup>
  )
}
