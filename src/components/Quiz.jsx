import { useState } from 'react'
import { useProgress } from '../gamification/ProgressContext.jsx'

export default function Quiz({ questions, theme }) {
  const { record } = useProgress()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = questions.length
  const q = questions[index]

  function choose(optionIndex) {
    if (answered) return
    setSelected(optionIndex)
    setAnswered(true)
    if (optionIndex === q.answer) setScore((s) => s + 1)
  }

  function next() {
    if (index + 1 < total) {
      setIndex((i) => i + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setFinished(true)
      record('quiz', { subject: theme.key })
    }
  }

  function restart() {
    setIndex(0)
    setSelected(null)
    setAnswered(false)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / total) * 100)
    const message =
      pct === 100 ? 'Perfect! 🎉' : pct >= 70 ? 'Nice work! 👏' : 'Keep practicing — you’ve got this! 💪'
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Quiz complete</p>
        <p className="mt-3 font-display text-5xl font-extrabold text-slate-900">
          {score}
          <span className="text-2xl text-slate-400"> / {total}</span>
        </p>
        <p className="mt-2 text-lg font-semibold text-slate-700">{message}</p>
        <button
          onClick={restart}
          className={`mt-6 rounded-full px-6 py-2.5 font-bold text-white shadow transition-colors ${theme.button}`}
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {/* Progress */}
      <div className="mb-5 flex items-center justify-between text-sm font-semibold text-slate-500">
        <span>
          Question {index + 1} of {total}
        </span>
        <span>Score: {score}</span>
      </div>
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-300 ${theme.dot}`}
          style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }}
        />
      </div>

      <h3 className="font-display text-xl font-bold text-slate-900">{q.question}</h3>

      <div className="mt-5 grid gap-3">
        {q.options.map((option, i) => {
          const isCorrect = i === q.answer
          const isChosen = i === selected
          let style = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
          if (answered && isCorrect) style = 'border-emerald-400 bg-emerald-50 text-emerald-900'
          else if (answered && isChosen && !isCorrect) style = 'border-rose-300 bg-rose-50 text-rose-900'
          else if (answered) style = 'border-slate-200 bg-white opacity-70'

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left font-medium transition-colors disabled:cursor-default ${style}`}
            >
              <span>{option}</span>
              {answered && isCorrect && <span aria-hidden="true">✓</span>}
              {answered && isChosen && !isCorrect && <span aria-hidden="true">✗</span>}
            </button>
          )
        })}
      </div>

      {answered && (
        <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">
            {selected === q.answer ? 'Correct! ' : 'Not quite. '}
          </p>
          <p className="mt-1">{q.explanation}</p>
          <button
            onClick={next}
            className={`mt-4 rounded-full px-5 py-2 font-bold text-white shadow transition-colors ${theme.button}`}
          >
            {index + 1 < total ? 'Next question →' : 'See results →'}
          </button>
        </div>
      )}
    </div>
  )
}
