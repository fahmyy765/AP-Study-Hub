import { useEffect, useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { normalizeUnits } from '../data/normalize.js'
import { buildStudyPlan, daysBetween, formatDate, parseLocalDate } from '../lib/studyPlan.js'
import { useProgress } from '../gamification/ProgressContext.jsx'

export default function StudyPlannerPage() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)
  const storeKey = `apsh-planner-${theme.key}`
  const { record } = useProgress()

  // Load saved plan (exam date + checked tasks) from this browser.
  const [examDate, setExamDate] = useState('') // 'YYYY-MM-DD'
  const [done, setDone] = useState({})
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) || '{}')
      setExamDate(saved.examDate || '')
      setDone(saved.done || {})
      setEditing(!saved.examDate)
    } catch {
      setEditing(true)
    }
  }, [storeKey])

  // Persist on change.
  useEffect(() => {
    localStorage.setItem(storeKey, JSON.stringify({ examDate, done }))
  }, [storeKey, examDate, done])

  const plan = useMemo(() => {
    if (!examDate) return null
    return buildStudyPlan({ units, examDate: parseLocalDate(examDate), subjectBase: base })
  }, [examDate, units, base])

  const today = new Date()
  const minDate = new Date().toISOString().slice(0, 10)

  function toggle(key) {
    const nowDone = !done[key]
    setDone((d) => ({ ...d, [key]: !d[key] }))
    if (nowDone) record('planner', { subject: theme.key }) // count only when checking off
  }
  function reset() {
    setExamDate('')
    setDone({})
    setEditing(true)
  }

  // ── Setup (no date yet, or editing) ───────────────────────────────────────
  if (editing || !plan) {
    return (
      <PageShell theme={theme} title="📅 Study Planner" subtitle={`Plan your run-up to the ${theme.name} exam.`} backTo={base} backLabel={`${theme.short} hub`}>
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-4xl">📅</p>
          <h2 className="mt-3 font-display text-xl font-bold text-slate-900">When’s your exam?</h2>
          <p className="mt-1 text-sm text-slate-500">
            We’ll build a day-by-day plan across your {units.length} units, ending with practice exams and review.
          </p>
          <input
            type="date"
            min={minDate}
            defaultValue={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="mt-5 w-full rounded-2xl border border-slate-200 px-4 py-3 text-center text-lg font-semibold focus:border-slate-400 focus:outline-none"
          />
          <button
            onClick={() => examDate && setEditing(false)}
            disabled={!examDate}
            className={`mt-4 w-full rounded-full px-6 py-3 font-bold text-white shadow transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${theme.button}`}
          >
            Build my plan →
          </button>
        </div>
      </PageShell>
    )
  }

  const { daysUntil, tasks } = plan
  const doneCount = tasks.filter((t) => done[t.key]).length
  const pct = Math.round((doneCount / tasks.length) * 100)

  // Exam day or passed.
  if (daysUntil <= 0) {
    return (
      <PageShell theme={theme} title="📅 Study Planner" subtitle="" backTo={base} backLabel={`${theme.short} hub`}>
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-5xl">{daysUntil === 0 ? '🍀' : '✅'}</p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
            {daysUntil === 0 ? 'Your exam is today — good luck!' : 'Your exam date has passed.'}
          </h2>
          <button onClick={reset} className={`mt-5 rounded-full px-6 py-2.5 font-bold text-white shadow ${theme.button}`}>
            Set a new date
          </button>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell theme={theme} title="📅 Study Planner" subtitle={`Your road to the ${theme.name} exam.`} backTo={base} backLabel={`${theme.short} hub`}>
      {/* Countdown + progress */}
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Countdown</p>
            <p className="font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {daysUntil}
              <span className="text-xl text-slate-400"> day{daysUntil === 1 ? '' : 's'} to go</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">Exam on {formatDate(parseLocalDate(examDate))}</p>
          </div>
          <button onClick={reset} className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            Change date
          </button>
        </div>
        <div className="mt-5">
          <div className="mb-1 flex justify-between text-xs font-semibold text-slate-400">
            <span>Plan progress</span>
            <span>{doneCount}/{tasks.length} done</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full transition-all duration-300 ${theme.dot}`} style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <ol className="space-y-3">
        {tasks.map((t) => {
          const isDone = !!done[t.key]
          const dueIn = daysBetween(today, t.date)
          const isToday = dueIn === 0
          const overdue = dueIn < 0 && !isDone
          return (
            <li
              key={t.key}
              className={[
                'rounded-2xl border bg-white p-4 shadow-sm transition-colors sm:p-5',
                isDone ? 'border-slate-200 opacity-60' : overdue ? 'border-rose-200' : isToday ? `${theme.border} ${theme.bgSoft}` : 'border-slate-200',
              ].join(' ')}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggle(t.key)}
                  className={[
                    'mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-md border-2 text-sm font-bold transition-colors',
                    isDone ? `${theme.dot} border-transparent text-white` : 'border-slate-300 text-transparent hover:border-slate-400',
                  ].join(' ')}
                  aria-label={isDone ? 'Mark not done' : 'Mark done'}
                >
                  ✓
                </button>

                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className={`font-display font-bold text-slate-900 ${isDone ? 'line-through' : ''}`}>{t.title}</h3>
                    <span className={`text-xs font-semibold ${overdue ? 'text-rose-600' : isToday ? theme.text : 'text-slate-400'}`}>
                      {formatDate(t.date)} · {isToday ? 'today' : overdue ? `${-dueIn}d ago` : `in ${dueIn}d`}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-500">{t.activities.join(' · ')}</p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.links.map((lnk) => (
                      <Link
                        key={lnk.to + lnk.label}
                        to={lnk.to}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors hover:bg-slate-50 ${theme.border} ${theme.text}`}
                      >
                        {lnk.label} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <p className="mt-6 text-center text-xs text-slate-400">
        Your plan and check-offs are saved in this browser. Set a date for each subject independently.
      </p>
    </PageShell>
  )
}
