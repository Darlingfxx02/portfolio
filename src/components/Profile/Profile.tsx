import { sberLogo } from '@/data/experience'
import { profile } from '@/data/profile'
import { t, useLang } from '@/lib/i18n'
import { useLoopingVideo } from '@/lib/useLoopingVideo'
import styles from './Profile.module.css'

const portrait = '/about/portrait-calm'

export function Profile() {
  const { lang } = useLang()
  const portraitRef = useLoopingVideo()

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <video
          ref={portraitRef}
          className={styles.profileVideo}
          width={576}
          height={576}
          poster={`${portrait}.webp`}
          preload="none"
          muted
          loop
          playsInline
          disablePictureInPicture
          aria-hidden
        >
          {/* WebKit can play VP9 without its alpha channel. Prefer HEVC with alpha there. */}
          <source src={`${portrait}.mov`} type='video/quicktime; codecs="hvc1"' />
          <source src={`${portrait}.webm`} type='video/webm; codecs="vp9"' />
        </video>
        <div className={styles.identity}>
          <h1 className={styles.name}>
            {t(profile.name, lang)},{' '}<span className={styles.age}>{t(profile.age, lang)}</span>
          </h1>
          <p>
            {t(profile.role, lang)} {lang === 'ru' ? 'в' : 'at'}{' '}
            <span className={styles.employer}>
              <img src={sberLogo} alt="" />
              {lang === 'ru' ? 'Сбере' : t(profile.employer, lang)}
            </span>
          </p>
        </div>
      </header>

      <div className={styles.details}>
        <p className={styles.bio}>
          {t(profile.bio.lead, lang)}{' '}
          <span className={styles.tokens}>
            {t(profile.bio.token, lang)}{' '}
            <span className={styles.aiIcons}>
              <img src="/stickers/codex-icon-small.webp" alt="Codex" />
              <img src="/stickers/claude-icon.webp" alt="Claude" />
            </span>
          </span>{' '}
          {t(profile.bio.tail, lang)}
        </p>

        <p className={styles.contacts}>
          {lang === 'ru' ? 'Связаться можно в ' : 'You can reach me on '}
          <a href={profile.telegram} target="_blank" rel="noreferrer">Telegram</a>
          {lang === 'ru' ? ', на ' : ', '}
          <a href={profile.links.claudeSkills} target="_blank" rel="noreferrer">GitHub</a>
          {lang === 'ru' ? ' или по ' : ' or by '}
          <a href={`mailto:${profile.email}`}>{lang === 'ru' ? 'почте' : 'email'}</a>.
        </p>
      </div>
    </section>
  )
}
