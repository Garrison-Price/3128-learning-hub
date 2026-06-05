import { useState, useEffect } from 'react'
import { saveAnswer, getAnswerFor } from '../utils/progress'
import styles from './QuizBlock.module.css'

export default function QuizBlock({ block, onAnswer }) {
  const persisted = getAnswerFor(block.id)
  const [selected, setSelected] = useState(persisted ?? null)
  const [revealed, setRevealed] = useState(persisted !== undefined && persisted !== null)

  useEffect(() => {
    const val = getAnswerFor(block.id)
    if (val !== undefined && val !== null) {
      setSelected(val)
      setRevealed(true)
    }
  }, [block.id])

  function handleSelect(idx) {
    if (revealed) return
    setSelected(idx)
    setRevealed(true)
    saveAnswer(block.id, idx)
    onAnswer?.()
  }

  const isCorrect = selected === block.correctIndex

  return (
    <div className={styles.quiz}>
      <div className={styles.header}>
        <span className={styles.pill}>Knowledge Check</span>
      </div>
      <p className={styles.question}>{block.question}</p>
      <div className={styles.options}>
        {block.options.map((opt, i) => {
          let cls = styles.option
          if (revealed) {
            if (i === block.correctIndex) cls += ` ${styles.correct}`
            else if (i === selected) cls += ` ${styles.incorrect}`
            else cls += ` ${styles.dimmed}`
          }
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={revealed}>
              <span className={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
            </button>
          )
        })}
      </div>
      {revealed && (
        <div className={`${styles.explanation} ${isCorrect ? styles.explanationCorrect : styles.explanationIncorrect}`}>
          <span className={styles.resultIcon}>{isCorrect ? '✓' : '✗'}</span>
          <div>
            <strong>{isCorrect ? 'Correct!' : `Incorrect — the answer is "${block.options[block.correctIndex]}".`}</strong>
            {' '}{block.explanation}
          </div>
        </div>
      )}
    </div>
  )
}
