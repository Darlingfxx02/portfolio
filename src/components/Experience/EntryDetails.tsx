import type { ReactNode } from 'react'
import styles from './EntryDetails.module.css'

export function EntryDetails({ title, description, icon, period, className }: {
  title: string
  description: string
  icon?: ReactNode
  period?: string
  className?: string
}) {
  return (
    <article className={className ? `${styles.details} ${className}` : styles.details}>
      {typeof icon === 'string'
        ? <img className={styles.icon} src={icon} alt="" />
        : icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      <p className={styles.title}>{title}</p>
      <p className={styles.description}>{description}</p>
      {period !== undefined && <p className={styles.period}>{period}</p>}
    </article>
  )
}
