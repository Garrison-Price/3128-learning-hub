import { Link } from 'react-router-dom'
import { catalog } from '../utils/catalog'
import { getProgress, getSectionProgress } from '../utils/progress'
import { useState, useEffect } from 'react'
import styles from './Home.module.css'

export default function Home() {
  const [progress, setProgress] = useState(getProgress())

  useEffect(() => {
    setProgress(getProgress())
  }, [])

  const totalQuizzes = catalog
    .flatMap(c => c.sections)
    .flatMap(s => s.blocks.filter(b => b.type === 'quiz'))
    .length
  const answered = Object.keys(progress.answers).length
  const pct = totalQuizzes > 0 ? Math.round((answered / totalQuizzes) * 100) : 0

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroTag}>FRC Team 3128 — Aluminum Narwhals</div>
        <h1 className={styles.heroTitle}>Technical Learning Hub</h1>
        <p className={styles.heroSub}>
          Build your skills in electrical and mechanical design. Read through each section and test your understanding with inline knowledge checks.
        </p>
        {answered > 0 && (
          <div className={styles.heroProgress}>
            <div className={styles.heroProgressBar}>
              <div className={styles.heroProgressFill} style={{ width: `${pct}%` }} />
            </div>
            <span className={styles.heroProgressLabel}>{answered} of {totalQuizzes} knowledge checks complete ({pct}%)</span>
          </div>
        )}
      </div>

      {catalog.map(category => (
        <section key={category.id} className={styles.categorySection}>
          <div className={styles.categoryHeading} style={{ '--cat-color': category.color }}>
            <span>{category.icon}</span>
            <h2>{category.title}</h2>
          </div>
          <div className={styles.grid}>
            {category.sections.map(section => {
              const sp = getSectionProgress(section)
              const complete = sp.total > 0 && sp.answered === sp.total
              const inProgress = sp.answered > 0 && !complete
              return (
                <Link
                  key={section.id}
                  to={`/${category.id}/${section.id}`}
                  className={`${styles.card} ${complete ? styles.cardComplete : ''}`}
                >
                  <div className={styles.cardTop}>
                    <h3 className={styles.cardTitle}>{section.title}</h3>
                    {complete && <span className={styles.completeBadge}>✓ Done</span>}
                  </div>
                  <p className={styles.cardDesc}>{section.description}</p>
                  <div className={styles.cardMeta}>
                    <span className={styles.quizCount}>{sp.total} quiz{sp.total !== 1 ? 'zes' : ''}</span>
                    {(inProgress || complete) && (
                      <div className={styles.miniBar}>
                        <div
                          className={`${styles.miniFill} ${complete ? styles.miniFillComplete : ''}`}
                          style={{ width: `${sp.percent}%` }}
                        />
                      </div>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
