import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import ExamSetup from '../components/exam/ExamSetup.jsx'
import ExamRunner from '../components/exam/ExamRunner.jsx'
import ExamResults from '../components/exam/ExamResults.jsx'
import { getExamConfig } from '../data/examConfig.js'
import { useProgress } from '../gamification/ProgressContext.jsx'

export default function ExamPage() {
  const { theme } = useOutletContext()
  const base = `/${theme.key}`
  const config = getExamConfig(theme.key)
  const { record } = useProgress()

  // phase: setup → generating → taking → grading → results
  const [phase, setPhase] = useState('setup')
  const [status, setStatus] = useState('loading') // api health
  const [timed, setTimed] = useState(true)
  const [exam, setExam] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  // Is the API key configured? (same check the chatbot uses)
  useEffect(() => {
    let cancelled = false
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => !cancelled && setStatus(d.configured ? 'ready' : 'unconfigured'))
      .catch(() => !cancelled && setStatus('down'))
    return () => {
      cancelled = true
    }
  }, [])

  async function start({ timed }) {
    setTimed(timed)
    setError(null)
    setPhase('generating')
    try {
      const res = await fetch('/api/exam/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: theme.key }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Generation failed')
      setExam(data)
      setPhase('taking')
      window.scrollTo(0, 0)
    } catch (err) {
      setError(err.message || 'Could not generate the exam.')
      setPhase('setup')
    }
  }

  async function submit({ mcqAnswers, frqAnswers }) {
    setError(null)
    setPhase('grading')
    window.scrollTo(0, 0)
    try {
      const res = await fetch('/api/exam/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examId: exam.examId, mcqAnswers, frqAnswers }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Grading failed')
      setResult(data)
      setPhase('results')
      record('exam', { subject: theme.key, score: data.predictedScore })
      window.scrollTo(0, 0)
    } catch (err) {
      setError(err.message || 'Could not grade the exam.')
      setPhase('taking')
    }
  }

  function retake() {
    setExam(null)
    setResult(null)
    setError(null)
    setPhase('setup')
    window.scrollTo(0, 0)
  }

  // Subjects without a built-out exam (e.g. chemistry for now).
  if (!config || !config.enabled) {
    return (
      <PageShell theme={theme} title="📝 Practice Exam" subtitle="Coming soon" backTo={base} backLabel={`${theme.short} hub`}>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
          Full-length practice exams for {theme.name} aren’t available yet — check back soon!
        </div>
      </PageShell>
    )
  }

  const subtitles = {
    setup: 'A full-length, AP-style practice exam — graded by AI.',
    generating: 'Building your exam…',
    taking: timed ? 'Timed exam in progress' : 'Untimed exam in progress',
    grading: 'Grading your exam…',
    results: 'Here’s how you did.',
  }

  return (
    <PageShell
      theme={theme}
      title={`📝 ${theme.name} Practice Exam`}
      subtitle={subtitles[phase]}
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      {error && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-900">{error}</div>
      )}

      {phase === 'setup' && <ExamSetup theme={theme} config={config} status={status} onStart={start} />}

      {phase === 'generating' && <Loading theme={theme} title="Generating your exam…" note="Writing the questions, then double-checking every answer key. This takes about a minute." />}

      {phase === 'taking' && exam && (
        <ExamRunner exam={exam} timed={timed} theme={theme} config={config} onSubmit={submit} />
      )}

      {phase === 'grading' && <Loading theme={theme} title="Grading your responses…" note="The AI is reading your free-response answers against the rubric." />}

      {phase === 'results' && result && <ExamResults result={result} theme={theme} onRetake={retake} />}
    </PageShell>
  )
}

function Loading({ theme, title, note }) {
  return (
    <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
      <div className={`h-10 w-10 animate-spin rounded-full border-4 border-slate-200 ${theme.text}`} style={{ borderTopColor: 'currentColor' }} />
      <p className="mt-4 font-display text-lg font-bold text-slate-900">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{note}</p>
    </div>
  )
}
