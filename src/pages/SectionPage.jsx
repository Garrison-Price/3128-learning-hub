import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { findSection, catalog } from '../utils/catalog'
import { getSectionProgress } from '../utils/progress'
import ContentRenderer from '../components/ContentRenderer'
import styles from './SectionPage.module.css'

export default function SectionPage() {
  const { category, sectionId } = useParams()
  const navigate = useNavigate()
  const section = findSection(category, sectionId)
  const [, forceUpdate] = useState(0)

  const handleQuizAnswer = useCallback(() => {
    forceUpdate(n => n + 1)
  }, [])

  useEffect(() => {
    document.querySelector('main')?.scrollTo({ top: 0 })
  }, [sectionId])

  if (!section) {
    return (
      <div className={styles.notFound}>
        <p>Section not found.</p>
        <Link to="/">← Back to home</Link>
      </div>
    )
  }

  const cat = catalog.find(c => c.id === category)
  const sections = cat?.sections || []
  const currentIdx = sections.findIndex(s => s.id === sectionId)
  const prev = sections[currentIdx - 1]
  const next = sections[currentIdx + 1]

  const sp = getSectionProgress(section)
  const complete = sp.total > 0 && sp.answered === sp.total

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb}>
        <Link to="/">Home</Link>
        <span>›</span>
        <span style={{ color: cat?.color }}>{cat?.icon} {cat?.title}</span>
        <span>›</span>
        <span>{section.title}</span>
      </nav>

      <header className={styles.header}>
        <h1 className={styles.title}>{section.title}</h1>
        {sp.total > 0 && (
          <div className={styles.progressChip}>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${sp.percent}%`, background: complete ? '#16a34a' : undefined }} />
            </div>
            <span>{complete ? 'All checks complete ✓' : `${sp.answered} / ${sp.total} checks`}</span>
          </div>
        )}
      </header>

      <ContentRenderer blocks={section.blocks} onQuizAnswer={handleQuizAnswer} />

      <nav className={styles.pagination}>
        {prev ? (
          <Link to={`/${category}/${prev.id}`} className={styles.pageLink}>
            <span className={styles.pageLinkDir}>← Previous</span>
            <span className={styles.pageLinkTitle}>{prev.title}</span>
          </Link>
        ) : <div />}
        {next ? (
          <Link to={`/${category}/${next.id}`} className={`${styles.pageLink} ${styles.pageLinkNext}`}>
            <span className={styles.pageLinkDir}>Next →</span>
            <span className={styles.pageLinkTitle}>{next.title}</span>
          </Link>
        ) : (
          <Link to="/" className={`${styles.pageLink} ${styles.pageLinkNext}`}>
            <span className={styles.pageLinkDir}>Finished →</span>
            <span className={styles.pageLinkTitle}>Back to Home</span>
          </Link>
        )}
      </nav>
    </div>
  )
}
