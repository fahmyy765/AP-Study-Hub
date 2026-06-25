// Deterministic study-plan builder. Given a subject's units and an exam date,
// it spreads the units evenly across the days until the exam, then appends
// practice-exam + review milestones, assigning each task a target date.
// No AI, no backend — pure date math.

const MS_DAY = 86400000

export function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

// Parse a YYYY-MM-DD string as a LOCAL date (avoids the UTC off-by-one that
// `new Date('2026-05-12')` causes).
export function parseLocalDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(date, n) {
  const x = new Date(date)
  x.setDate(x.getDate() + n)
  return x
}

export function daysBetween(a, b) {
  return Math.round((startOfDay(b) - startOfDay(a)) / MS_DAY)
}

export function formatDate(d) {
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

/**
 * Build the ordered, dated task list.
 * @returns { daysUntil, tasks: [{ key, kind, title, activities, links, date, dayOffset }] }
 */
export function buildStudyPlan({ units, examDate, subjectBase, today = new Date() }) {
  const start = startOfDay(today)
  const exam = startOfDay(examDate)
  const daysUntil = Math.round((exam - start) / MS_DAY)

  const unitTasks = units.map((u) => ({
    kind: 'unit',
    title: `Study ${u.number ? `Unit ${u.number}: ` : ''}${u.title}`,
    activities: ['Read the articles', 'Build a flashcard deck', 'Take the unit quiz'],
    links: [
      { label: 'Articles', to: `${subjectBase}/articles` },
      { label: 'Flashcards', to: `${subjectBase}/flashcards` },
      { label: 'Quiz', to: `${subjectBase}/quiz` },
    ],
  }))

  const finishTasks = [
    {
      kind: 'exam',
      title: 'Take a full-length practice exam',
      activities: ['Time it like the real exam', 'Note your predicted score'],
      links: [{ label: 'Practice exam', to: `${subjectBase}/exam` }],
    },
    {
      kind: 'review',
      title: 'Review the topics you missed',
      activities: ['Redo flashcards for weak units', 'Re-read the tricky articles'],
      links: [
        { label: 'Flashcards', to: `${subjectBase}/flashcards` },
        { label: 'Articles', to: `${subjectBase}/articles` },
      ],
    },
    {
      kind: 'exam',
      title: 'Take a second practice exam',
      activities: ['Aim to beat your last predicted score'],
      links: [{ label: 'Practice exam', to: `${subjectBase}/exam` }],
    },
    {
      kind: 'final',
      title: 'Light review — you’re ready!',
      activities: ['Skim your notes', 'Rest well before exam day'],
      links: [{ label: 'Score predictor', to: `${subjectBase}/predictor` }],
    },
  ]

  const base = [...unitTasks, ...finishTasks]
  const n = base.length

  // Spread tasks from today (offset 0) to the day before the exam.
  const span = Math.max(daysUntil - 1, 0)
  const tasks = base.map((t, i) => {
    const dayOffset = n > 1 ? Math.round((i / (n - 1)) * span) : 0
    const date = addDays(start, dayOffset)
    return { ...t, key: `t${i}`, date, dayOffset }
  })

  return { daysUntil, tasks }
}
