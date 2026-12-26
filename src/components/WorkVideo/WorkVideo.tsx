import { useLoopingVideo } from '@/lib/useLoopingVideo'
import styles from './WorkVideo.module.css'

export type WorkVideoSource = {
  webm: string
  mp4: string
  poster: string
}

export function WorkVideo({ source, paused = false }: { source: WorkVideoSource; paused?: boolean }) {
  const ref = useLoopingVideo(paused)

  return (
    <span className={styles.frame} aria-hidden>
      <video
        data-glass-opaque=""
        ref={ref}
        className={styles.video}
        width={2560}
        height={1440}
        poster={source.poster}
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        tabIndex={-1}
      >
        <source src={source.webm} type={'video/webm; codecs="vp9"'} />
        <source src={source.mp4} type="video/mp4" />
      </video>
    </span>
  )
}
