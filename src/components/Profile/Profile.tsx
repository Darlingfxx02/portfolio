import { sberLogo } from '@/data/experience'
import { profile } from '@/data/profile'
import { t, useLang } from '@/lib/i18n'
import { useTheme } from '@/lib/theme'
import { ProfileModel } from './ProfileModel'
import styles from './Profile.module.css'

export function Profile() {
  const { lang } = useLang()
  const { theme } = useTheme()

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <ProfileModel model="pepe" />
        <div className={styles.identity}>
          <h1 className={styles.name}>
            {t(profile.name, lang)},{' '}<span className={styles.age}>{t(profile.age, lang)}</span>
          </h1>
          <p>
            {t(profile.role, lang)} {lang === 'ru' ? 'в' : 'at'}{' '}
            <span className={styles.employer}>
              <img src={sberLogo} alt="" width={14} height={14} />
              {lang === 'ru' ? 'Сбере' : t(profile.employer, lang)}
            </span>
          </p>
        </div>
      </header>

      <p className={styles.bio}>
        {t(profile.bio.lead, lang)}{' '}
        <span className={styles.tokens}>
          {t(profile.bio.token, lang)}{' '}
          <span className={styles.aiIcons}>
            <img className={styles.codexIcon}
              src={theme === 'light' ? '/stickers/codex-icon-dark-small.webp' : '/stickers/codex-icon-small.webp'}
              alt="Codex" />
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
    </section>
  )
}
