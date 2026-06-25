import { useCallback, useState } from 'react'
import ExamTimer from './ExamTimer.jsx'

// Drives the live exam: Section I (MCQ, one at a time + navigator) then
// Section II (FRQ textareas). Manages its own per-section timer in timed mode
// and calls onSubmit({ mcqAnswers, frqAnswers }) when the exam is finished.
export default function ExamRunner({ exam, timed, theme, config, onSubmit }) {
  const [section, setSection] = useState('mcq') // 'mcq' | 'frq'
  const [index, setIndex] = useState(0)
  const [mcqAnswers, setMcqAnswers] = useState({}) // { id: optionIndex }
  const [marked, setMarked] = useState({}) // { id: true }
  const [frqAnswers, setFrqAnswers] = useState({}) // { id: text }

  const mcq = exam.mcq
  const frq = exam.frq
  const answeredCount = Object.keys(mcqAnswers).length

  const goToFrq = useCallback(() => {
    setSection('frq')
    window.scrollTo(0, 0)
  }, [])

  const submit = useCallback(() => {
    onSubmit({ mcqAnswers, frqAnswers })
  }, [onSubmit, mcqAnswers, frqAnswers])

  // ── Section I: multiple choice ──────────────────────────────────────────
  if (section === 'mcq') {
    const q = mcq[index]
    return (
      <div className="space-y-5">
        <SectionBar
          theme={theme}
          title="Section I · Multiple Choice"
          right={
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-500">
                {answeredCount}/{mcq.length} answered
              </span>
              {timed && <ExamTimer minutes={config.mcqMinutes} onExpire={goToFrq} theme={theme} />}
            </div>
          }
        />

        {/* Question navigator */}
        <div className="flex flex-wrap gap-1.5">
          {mcq.map((item, i) => {
            const isAnswered = mcqAnswers[item.id] != null
            const isCurrent = i === index
            const isMarked = marked[item.id]
            return (
              <button
                key={item.id}
                onClick={() => setIndex(i)}
                className={[
                  'relative h-8 w-8 rounded-lg text-xs font-bold transition-colors',
                  isCurrent
                    ? `${theme.dot} text-white`
                    : isAnswered
                      ? `${theme.chip}`
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200',
                ].join(' ')}
              >
                {i + 1}
                {isMarked && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-400" />}
              </button>
            )
          })}
        </div>

        {/* Current question */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-400">Question {index + 1} of {mcq.length}</span>
            <button
              onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}
              className={[
                'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                marked[q.id] ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200',
              ].join(' ')}
            >
              {marked[q.id] ? '★ Marked' : '☆ Mark for review'}
            </button>
          </div>

          <h3 className="font-display text-lg font-bold text-slate-900">{q.question}</h3>

          <div className="mt-4 grid gap-3">
            {q.options.map((option, i) => {
              const chosen = mcqAnswers[q.id] === i
              return (
                <button
                  key={i}
                  onClick={() => setMcqAnswers((a) => ({ ...a, [q.id]: i }))}
                  className={[
                    'flex items-center gap-3 rounded-2xl border px-4 py-3 text-left font-medium transition-colors',
                    chosen ? `${theme.border} ${theme.bgSoft}` : 'border-slate-200 bg-white hover:bg-slate-50',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold',
                      chosen ? `${theme.dot} text-white` : 'bg-slate-100 text-slate-500',
                    ].join(' ')}
                  >
                    {'ABCD'[i]}
                  </span>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              ← Previous
            </button>
            {index + 1 < mcq.length ? (
              <button
                onClick={() => setIndex((i) => i + 1)}
                className={`rounded-full px-5 py-2 text-sm font-bold text-white shadow ${theme.button}`}
              >
                Next →
              </button>
            ) : (
              <button
                onClick={goToFrq}
                className={`rounded-full px-5 py-2 text-sm font-bold text-white shadow ${theme.button}`}
              >
                Go to Section II →
              </button>
            )}
          </div>
        </div>

        <div className="text-center">
          <button onClick={goToFrq} className="text-sm font-semibold text-slate-500 underline hover:text-slate-700">
            Finish Section I and start the free-response section →
          </button>
        </div>
      </div>
    )
  }

  // ── Section II: free response ───────────────────────────────────────────
  const frqDone = Object.values(frqAnswers).filter((t) => t && t.trim()).length
  return (
    <div className="space-y-5">
      <SectionBar
        theme={theme}
        title="Section II · Free Response"
        right={
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-500">
              {frqDone}/{frq.length} written
            </span>
            {timed && <ExamTimer minutes={config.frqMinutes} onExpire={submit} theme={theme} />}
          </div>
        }
      />

      {frq.map((q, i) => (
        <div key={q.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${theme.chip}`}>
              Q{i + 1} · {q.type === 'long' ? 'Long' : 'Short'}
            </span>
            <span className="text-xs font-semibold text-slate-400">{q.maxPoints} points</span>
          </div>
          <p className="whitespace-pre-wrap font-medium text-slate-800">{q.prompt}</p>
          <textarea
            value={frqAnswers[q.id] || ''}
            onChange={(e) => setFrqAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
            rows={q.type === 'long' ? 8 : 4}
            placeholder="Type your response here…"
            className="mt-4 w-full resize-y rounded-2xl border border-slate-200 px-4 py-3 text-sm leading-relaxed focus:border-slate-400 focus:outline-none"
          />
        </div>
      ))}

      <div className="flex flex-col items-center gap-3 border-t border-slate-100 pt-5">
        <button
          onClick={() => setSection('mcq')}
          className="text-sm font-semibold text-slate-500 underline hover:text-slate-700"
        >
          ← Back to Section I
        </button>
        <button onClick={submit} className={`rounded-full px-8 py-3 font-bold text-white shadow ${theme.button}`}>
          Submit exam for grading →
        </button>
        <p className="text-xs text-slate-400">Grading takes a few moments while the AI reads your responses.</p>
      </div>
    </div>
  )
}

function SectionBar({ theme, title, right }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className={`font-display text-lg font-bold ${theme.textStrong}`}>{title}</h2>
      {right}
    </div>
  )
}
