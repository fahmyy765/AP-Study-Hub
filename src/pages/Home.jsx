import SubjectCard from '../components/SubjectCard.jsx'
import { themes } from '../theme.js'

const highlights = [
  { icon: '📰', title: 'Articles', text: 'Clear, unit-by-unit explanations.' },
  { icon: '🎞️', title: 'Slides', text: 'Bite-sized interactive slideshows.' },
  { icon: '✅', title: 'Quizzes', text: 'Practice with instant feedback.' },
  { icon: '🎥', title: 'Videos', text: 'Watch concepts come to life.' },
  { icon: '🧪', title: 'Visuals', text: 'Periodic table & cell diagrams.' },
  { icon: '🤖', title: 'AI Tutor', text: 'A bio/chem helper (coming soon).' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-16 text-center sm:pt-24">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200">
            🎓 Study smarter for your AP exams
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight text-slate-900 sm:text-6xl">
            Master{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
              AP Biology
            </span>{' '}
            &amp;{' '}
            <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
              AP Chemistry
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Articles, interactive slides, quizzes, videos, and visuals — all in one colorful place.
            Pick a subject below to start studying.
          </p>
        </div>
      </section>

      {/* Choose your subject */}
      <section className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="mb-6 text-center font-display text-2xl font-bold text-slate-900">
          Choose your subject
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <SubjectCard theme={themes.biology} />
          <SubjectCard theme={themes.chemistry} />
        </div>
      </section>

      {/* What's inside */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-slate-900">
          What’s inside each subject
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"
            >
              <div className="mx-auto mb-2 text-3xl">{h.icon}</div>
              <h3 className="font-display font-bold text-slate-900">{h.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{h.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
