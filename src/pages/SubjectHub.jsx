import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import FeatureTile from '../components/FeatureTile.jsx'
import { normalizeUnits } from '../data/normalize.js'
import { getExamConfig } from '../data/examConfig.js'

export default function SubjectHub() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)

  const visualsTile =
    theme.key === 'chemistry'
      ? { icon: '🧪', title: 'Periodic Table', description: 'Explore all 118 elements interactively.' }
      : { icon: '🔬', title: 'Visuals', description: 'Interactive diagrams you can click through.' }

  const examEnabled = getExamConfig(theme.key)?.enabled

  const tiles = [
    { to: `${base}/articles`, icon: '📰', title: 'Articles', description: `Clear explanations across ${units.length} units.` },
    { to: `${base}/slides`, icon: '🎞️', title: 'Interactive Slides', description: 'Flip through bite-sized concept slides.' },
    { to: `${base}/quiz`, icon: '✅', title: 'Quizzes', description: 'Test yourself with instant feedback.' },
    { to: `${base}/flashcards`, icon: '🃏', title: 'Flashcards', description: 'AI study decks — flip, sort, and re-study what you miss.' },
    ...(examEnabled
      ? [{ to: `${base}/exam`, icon: '📝', title: 'Practice Exam', description: 'Full-length AP test, graded with a predicted 1–5 score.' }]
      : []),
    { to: `${base}/predictor`, icon: '🎯', title: 'Score Predictor', description: 'Slide your MCQ & FRQ scores to estimate your 1–5.' },
    { to: `${base}/planner`, icon: '📅', title: 'Study Planner', description: 'Set your exam date for a day-by-day study plan.' },
    { to: `${base}/videos`, icon: '🎥', title: 'Videos', description: 'Watch lessons that explain key topics.' },
    { to: `${base}/visuals`, ...visualsTile },
    { to: `${base}/chatbot`, icon: '🤖', title: 'AI Tutor', description: `Ask a ${theme.short.toLowerCase()} tutor anything.` },
  ]

  return (
    <PageShell
      theme={theme}
      title={`${theme.emoji} ${theme.name}`}
      subtitle={theme.tagline}
      backTo="/"
      backLabel="All subjects"
    >
      <h2 className="mb-4 font-display text-xl font-bold text-slate-900">Pick a study tool</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile) => (
          <FeatureTile key={tile.to} theme={theme} {...tile} />
        ))}
      </div>
    </PageShell>
  )
}
