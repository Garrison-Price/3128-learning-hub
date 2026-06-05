import QuizBlock from './QuizBlock'
import styles from './ContentRenderer.module.css'

export default function ContentRenderer({ blocks, onQuizAnswer }) {
  return (
    <div className={styles.content}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'text':
            return <div key={i} className={styles.text} dangerouslySetInnerHTML={{ __html: block.html }} />
          case 'callout':
            return <Callout key={i} block={block} />
          case 'table':
            return <TableBlock key={i} block={block} />
          case 'quiz':
            return <QuizBlock key={block.id} block={block} onAnswer={onQuizAnswer} />
          default:
            return null
        }
      })}
    </div>
  )
}

function Callout({ block }) {
  const icons = { warning: '⚠️', tip: '💡', info: 'ℹ️', danger: '🚨' }
  return (
    <div className={`${styles.callout} ${styles[block.variant || 'info']}`}>
      <span className={styles.calloutIcon}>{icons[block.variant] || icons.info}</span>
      <div dangerouslySetInnerHTML={{ __html: block.html }} />
    </div>
  )
}

function TableBlock({ block }) {
  return (
    <div className={styles.tableWrapper}>
      <table>
        <thead>
          <tr>{block.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map((row, i) => (
            <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
