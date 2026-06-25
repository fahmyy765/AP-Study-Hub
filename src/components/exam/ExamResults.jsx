// Graded results: big predicted 1–5 (estimate), section breakdown, MCQ review
// (wrong answers highlighted), and per-FRQ points + feedback.
export default function ExamResults({ result, theme, onRetake }) {
  const { predictedScore, composite, mcq, frq } = result
  const pct = Math.round(composite * 100)

  return (
    <div className="space-y-8">
      {/* Predicted score */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Predicted AP score (estimate)</p>
        <p className={`mt-2 font-display text-7xl font-extrabold ${theme.text}`}>{predictedScore}</p>
        <p className="mt-1 text-lg font-semibold text-slate-700">{scoreMessage(predictedScore)}</p>
        <p className="mt-3 text-sm text-slate-500">
          Composite: <strong>{pct}%</strong> · Section I and II weighted equally
        </p>
        <p className="mx-auto mt-2 max-w-md text-xs text-slate-400">
          This is a rough estimate from public score-band approximations and AI grading — not an official College
          Board prediction.
        </p>
      </div>

      {/* Section breakdown */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Breakdown theme={theme} title="Section I · Multiple Choice" earned={mcq.correct} max={mcq.total} unit="correct" pct={mcq.pct} />
        <Breakdown theme={theme} title="Section II · Free Response" earned={round1(frq.earned)} max={frq.max} unit="points" pct={frq.pct} />
      </div>

      {/* FRQ feedback */}
      <section>
        <h3 className="mb-3 font-display text-xl font-bold text-slate-900">Free-response feedback</h3>
        <div className="space-y-4">
          {frq.review.map((r, i) => (
            <div key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${theme.chip}`}>Q{i + 1}</span>
                <span className="font-display text-lg font-extrabold text-slate-900">
                  {round1(r.pointsEarned)}<span className="text-sm text-slate-400"> / {r.maxPoints}</span>
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-700">{r.feedback}</p>
              {r.missed?.length > 0 && (
                <div className="mt-3 rounded-xl bg-rose-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-rose-700">What you missed</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-rose-900">
                    {r.missed.map((m, j) => (
                      <li key={j}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* MCQ review */}
      <section>
        <h3 className="mb-3 font-display text-xl font-bold text-slate-900">
          Multiple-choice review
          <span className="ml-2 text-sm font-semibold text-slate-400">
            ({mcq.review.filter((r) => !r.correct).length} to review)
          </span>
        </h3>
        <div className="space-y-3">
          {mcq.review.map((r, i) => (
            <div
              key={r.id}
              className={[
                'rounded-2xl border p-4 shadow-sm',
                r.correct ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40',
              ].join(' ')}
            >
              <div className="flex items-start gap-2">
                <span className={r.correct ? 'text-emerald-600' : 'text-rose-600'}>{r.correct ? '✓' : '✗'}</span>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">
                    <span className="text-slate-400">{i + 1}.</span> {r.question}
                  </p>
                  <div className="mt-2 space-y-1 text-sm">
                    {r.options.map((opt, oi) => {
                      const isCorrect = oi === r.answer
                      const isChosen = oi === r.chosen
                      return (
                        <p
                          key={oi}
                          className={[
                            'rounded-lg px-2 py-1',
                            isCorrect ? 'bg-emerald-100 font-semibold text-emerald-900' : '',
                            isChosen && !isCorrect ? 'bg-rose-100 font-semibold text-rose-900 line-through' : '',
                            !isCorrect && !isChosen ? 'text-slate-600' : '',
                          ].join(' ')}
                        >
                          <span className="font-bold">{'ABCD'[oi]}.</span> {opt}
                          {isCorrect && ' ✓'}
                          {isChosen && !isCorrect && ' (your answer)'}
                        </p>
                      )
                    })}
                    {r.chosen == null && <p className="text-xs italic text-slate-400">You left this blank.</p>}
                  </div>
                  {!r.correct && r.explanation && (
                    <p className="mt-2 rounded-lg bg-white/70 px-3 py-2 text-sm text-slate-700">
                      <strong>Why:</strong> {r.explanation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="text-center">
        <button onClick={onRetake} className={`rounded-full px-8 py-3 font-bold text-white shadow ${theme.button}`}>
          Take another practice exam →
        </button>
      </div>
    </div>
  )
}

function Breakdown({ theme, title, earned, max, unit, pct }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-700">{title}</p>
      <p className="mt-1 font-display text-3xl font-extrabold text-slate-900">
        {earned}<span className="text-lg text-slate-400"> / {max} {unit}</span>
      </p>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${theme.dot}`} style={{ width: `${Math.round(pct * 100)}%` }} />
      </div>
      <p className="mt-1 text-right text-xs font-semibold text-slate-400">{Math.round(pct * 100)}%</p>
    </div>
  )
}

function round1(n) {
  return Math.round(n * 10) / 10
}

function scoreMessage(score) {
  return {
    5: 'Extremely well qualified! 🌟',
    4: 'Well qualified! 👏',
    3: 'Qualified — a passing score. 👍',
    2: 'Possibly qualified — keep practicing. 💪',
    1: 'Keep studying — you’ll get there. 📚',
  }[score]
}
