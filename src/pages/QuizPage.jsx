import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import Quiz from '../components/Quiz.jsx'
import { normalizeUnits } from '../data/normalize.js'

export default function QuizPage() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)

  const [unitId, setUnitId] = useState(null)
  const [quizId, setQuizId] = useState(null)

  const unit = units.find((u) => u.id === unitId)
  const quiz = unit?.quizzes.find((q) => q.id === quizId)

  // Step 3: take the chosen quiz
  if (unit && quiz) {
    return (
      <PageShell theme={theme} title="Quizzes" subtitle={unit.title} backTo={base} backLabel={`${theme.short} hub`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-slate-900">{quiz.title}</h2>
          <button
            onClick={() => setQuizId(null)}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            ← Other quizzes
          </button>
        </div>
        <Quiz key={quiz.id} questions={quiz.questions} theme={theme} />
      </PageShell>
    )
  }

  // Step 2: choose which quiz within the unit
  if (unit) {
    return (
      <PageShell theme={theme} title="Quizzes" subtitle={unit.title} backTo={base} backLabel={`${theme.short} hub`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-slate-900">Pick a quiz</h2>
          <button
            onClick={() => setUnitId(null)}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            ← Other units
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {unit.quizzes.map((q) => (
            <button
              key={q.id}
              onClick={() => setQuizId(q.id)}
              className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${theme.border}`}
            >
              <h3 className="font-display text-lg font-bold text-slate-900">{q.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{q.questions.length} questions</p>
              <span className={`mt-3 inline-block font-semibold ${theme.text}`}>Start quiz →</span>
            </button>
          ))}
        </div>
      </PageShell>
    )
  }

  // Step 1: choose a unit
  return (
    <PageShell
      theme={theme}
      title="Quizzes"
      subtitle="Pick a unit and test what you know."
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {units.map((u) => {
          const count = u.quizzes.reduce((n, q) => n + q.questions.length, 0)
          return (
            <button
              key={u.id}
              onClick={() => setUnitId(u.id)}
              className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${theme.border}`}
            >
              <div className="flex items-baseline gap-2">
                {u.number && (
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${theme.chip}`}>Unit {u.number}</span>
                )}
                <h3 className="font-display text-lg font-bold text-slate-900">{u.title}</h3>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {u.quizzes.length} {u.quizzes.length === 1 ? 'quiz' : 'quizzes'} · {count} questions
              </p>
              <span className={`mt-3 inline-block font-semibold ${theme.text}`}>Choose →</span>
            </button>
          )
        })}
      </div>
    </PageShell>
  )
}
