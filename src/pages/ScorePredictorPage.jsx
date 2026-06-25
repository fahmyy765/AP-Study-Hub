import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { getExamConfig } from '../data/examConfig.js'
import { useProgress } from '../gamification/ProgressContext.jsx'

// Standalone AP score calculator: slide your raw MCQ + FRQ scores and see a
// predicted 1–5 live. Mirrors the College Board scoring worksheet — Section I
// (MCQ) and Section II (FRQ) are each weighted 50% — then mapped to a score
// band. Purely client-side; no AI involved. It's an estimate.
export default function ScorePredictorPage() {
  const { theme } = useOutletContext()
  const base = `/${theme.key}`
  const config = getExamConfig(theme.key)

  const { record } = useProgress()
  const recorded = useRef(false)
  const touch = () => {
    if (!recorded.current) {
      recorded.current = true
      record('predictor', { subject: theme.key })
    }
  }

  const [mcq, setMcq] = useState(Math.round(config.mcqCount * 0.6))
  const [frq, setFrq] = useState(Math.round(config.frqMax * 0.6))

  const mcqPct = mcq / config.mcqCount
  const frqPct = frq / config.frqMax
  const composite = 0.5 * mcqPct + 0.5 * frqPct
  const pct = Math.round(composite * 100)
  const predicted = config.scoreBands.find((b) => pct >= b.min)?.score ?? 1

  return (
    <PageShell
      theme={theme}
      title="🎯 AP Score Predictor"
      subtitle={`Estimate your ${theme.name} score from your raw points.`}
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <Slider
            theme={theme}
            label="Multiple choice"
            sublabel="Section I"
            value={mcq}
            max={config.mcqCount}
            onChange={(v) => {
              setMcq(v)
              touch()
            }}
          />
          <Slider
            theme={theme}
            label="Free response"
            sublabel={`Section II · ${config.frqBreakdown}`}
            value={frq}
            max={config.frqMax}
            onChange={(v) => {
              setFrq(v)
              touch()
            }}
          />

          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <Row label="Multiple choice" value={`${mcq} / ${config.mcqCount}`} sub={`${Math.round(mcqPct * 100)}%`} />
            <Row label="Free response" value={`${frq} / ${config.frqMax}`} sub={`${Math.round(frqPct * 100)}%`} />
            <div className="my-2 border-t border-slate-200" />
            <Row label="Composite (50/50 weighted)" value={`${pct}%`} bold />
          </div>
        </div>

        {/* Result */}
        <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Predicted AP score</p>
          <p className={`mt-2 font-display text-8xl font-extrabold leading-none ${theme.text}`}>{predicted}</p>
          <p className="mt-2 text-lg font-semibold text-slate-700">{scoreMessage(predicted)}</p>

          {/* 1–5 scale */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className={[
                  'grid h-11 w-11 place-items-center rounded-xl font-display text-lg font-extrabold transition-all',
                  n === predicted ? `${theme.dot} scale-110 text-white shadow` : 'bg-slate-100 text-slate-400',
                ].join(' ')}
              >
                {n}
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-sm text-xs text-slate-400">
            Estimate only. It uses the standard 50/50 MCQ–FRQ weighting and public score-band approximations — real
            College Board cut scores shift slightly each year.
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Not sure of your raw scores? Take a{' '}
        <a href={`${base}/exam`} className={`font-semibold underline ${theme.text}`}>
          full practice exam
        </a>{' '}
        and it’ll grade you automatically.
      </p>
    </PageShell>
  )
}

function Slider({ theme, label, sublabel, value, max, onChange }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <div>
          <span className="font-display font-bold text-slate-900">{label}</span>
          <span className="ml-2 text-xs font-semibold text-slate-400">{sublabel}</span>
        </div>
        <span className={`font-display text-xl font-extrabold ${theme.text}`}>
          {value}
          <span className="text-sm text-slate-400"> / {max}</span>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 ${theme.accent}`}
        aria-label={label}
      />
    </div>
  )
}

function Row({ label, value, sub, bold }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className={bold ? 'font-bold text-slate-900' : ''}>{label}</span>
      <span className={bold ? 'font-bold text-slate-900' : 'font-semibold text-slate-700'}>
        {value}
        {sub && <span className="ml-1 text-xs font-normal text-slate-400">({sub})</span>}
      </span>
    </div>
  )
}

function scoreMessage(score) {
  return {
    5: 'Extremely well qualified 🌟',
    4: 'Well qualified 👏',
    3: 'Qualified — a passing score 👍',
    2: 'Possibly qualified 💪',
    1: 'Keep studying 📚',
  }[score]
}
