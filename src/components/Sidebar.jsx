import { NavLink, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { catalog } from '../utils/catalog'
import { getProgress } from '../utils/progress'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  const [progress, setProgress] = useState(getProgress())
  const location = useLocation()

  useEffect(() => {
    setProgress(getProgress())
  }, [location])

  return (
    <nav className={styles.sidebar}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoNumber}>3128</span>
        <span className={styles.logoText}>Learning Hub</span>
      </Link>

      {catalog.map(category => (
        <div key={category.id} className={styles.category}>
          <div className={styles.categoryHeader} style={{ '--cat-color': category.color }}>
            <span className={styles.categoryIcon}>{category.icon}</span>
            {category.title}
          </div>
          <ul className={styles.sectionList}>
            {category.sections.map(section => {
              const quizIds = section.blocks.filter(b => b.type === 'quiz').map(b => b.id)
              const answered = quizIds.filter(id => progress.answers[id] !== undefined).length
              const isComplete = quizIds.length > 0 && answered === quizIds.length
              const inProgress = answered > 0 && !isComplete

              return (
                <li key={section.id}>
                  <NavLink
                    to={`/${category.id}/${section.id}`}
                    className={({ isActive }) =>
                      `${styles.sectionLink} ${isActive ? styles.active : ''}`
                    }
                  >
                    <span className={styles.sectionTitle}>{section.title}</span>
                    {isComplete && <span className={styles.badge} title="Complete">✓</span>}
                    {inProgress && (
                      <span className={styles.badgePartial} title={`${answered}/${quizIds.length} quizzes done`}>
                        {answered}/{quizIds.length}
                      </span>
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}

      <div className={styles.footer}>
        <OverallProgress progress={progress} />
      </div>
    </nav>
  )
}

function OverallProgress({ progress }) {
  const allQuizIds = catalog
    .flatMap(c => c.sections)
    .flatMap(s => s.blocks.filter(b => b.type === 'quiz').map(b => b.id))
  const answered = allQuizIds.filter(id => progress.answers[id] !== undefined).length
  const pct = allQuizIds.length > 0 ? Math.round((answered / allQuizIds.length) * 100) : 0

  return (
    <div className={styles.overallProgress}>
      <div className={styles.progressLabel}>
        <span>Overall Progress</span>
        <span>{pct}%</span>
      </div>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
