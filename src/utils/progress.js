const STORAGE_KEY = 'frc-learning-progress'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { answers: {}, completed: [] }
  } catch {
    return { answers: {}, completed: [] }
  }
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getProgress() {
  return load()
}

export function saveAnswer(quizId, selectedIndex) {
  const data = load()
  data.answers[quizId] = selectedIndex
  save(data)
}

export function markSectionComplete(sectionId) {
  const data = load()
  if (!data.completed.includes(sectionId)) {
    data.completed = [...data.completed, sectionId]
    save(data)
  }
}

export function isSectionComplete(sectionId) {
  return load().completed.includes(sectionId)
}

export function getSectionProgress(section) {
  const data = load()
  const quizIds = section.blocks
    .filter(b => b.type === 'quiz')
    .map(b => b.id)
  if (quizIds.length === 0) return { answered: 0, total: 0, percent: 100 }
  const answered = quizIds.filter(id => data.answers[id] !== undefined).length
  return { answered, total: quizIds.length, percent: Math.round((answered / quizIds.length) * 100) }
}

export function getAnswerFor(quizId) {
  return load().answers[quizId]
}

export function resetAll() {
  localStorage.removeItem(STORAGE_KEY)
}
