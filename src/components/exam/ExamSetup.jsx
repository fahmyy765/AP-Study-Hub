import { useState } from 'react'

// Intro screen: shows the official format + timing and lets the student pick
// timed vs. untimed before generating an exam.
export default function ExamSetup({ theme, config, status, onStart }) {
  const [timed, setTimed] = useState(true)

  const totalMin = config.mcqMinutes + config.frqMinutes
  const hrs = Math.floor(totalMin / 60)
  const mins = totalMin % 60

  const Stat = ({ label, value, sub }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
      <p className="font-display text-2xl font-extrabold text-slate-900">{value}</p>
      <p className="text-sm font-semibold text-slate-700">{label}</p>
      {sub && <p className="mt-0.5 text-xs text-slate-400">{sub}</p>}
    </div>
  )

  const ModeButton = ({ value, title, desc }) => {
    const active = timed === value
    return (
      <button
        type="button"
        onClick={() => setTimed(value)}
        className={[
          'flex-1 rounded-2xl border p-4 text-left transition-all',
          active ? `${theme.border} ${theme.bgSoft} ring-2 ${theme.ring}` : 'border-slate-200 bg-white hover:bg-slate-50',
        ].join(' ')}
        aria-pressed={active}
      >
        <p className="font-display font-bold text-slate-900">{title}</p>
        <p className="mt-1 text-sm text-slate-500">{desc}</p>
      </button>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Multiple choice" value={config.mcqCount} sub={`${config.mcqMinutes} min`} />
        <Stat label="Free response" value={config.frqCount} sub={`${config.frqMinutes} min · ${config.frqBreakdown}`} />
        <Stat label="Total time" value={`${hrs}h${mins ? ` ${mins}m` : ''}`} sub="like the real exam" />
        <Stat label="Predicted score" value="1–5" sub="AI estimate" />
      </div>

      <div>
        <h3 className="mb-2 font-display text-lg font-bold text-slate-900">Choose your mode</h3>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ModeButton
            value={true}
            title="⏱ Timed"
            desc={`Real AP limits: ${config.mcqMinutes} min for Section I, then ${config.frqMinutes} min for Section II.`}
          />
          <ModeButton value={false} title="🧘 Untimed" desc="Take as long as you like. No countdown." />
        </div>
      </div>

      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <p className="font-semibold text-slate-800">Before you start</p>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>Questions are AI-generated in the AP style, and every answer key is double-checked by a second AI pass — though a rare error can still slip through.</li>
          <li>The 1–5 result is an <strong>estimate</strong>, not an official score.</li>
          <li>Generating the exam takes ~30–60 seconds.</li>
          <li>Results aren’t saved — refreshing the page will abandon your attempt.</li>
        </ul>
      </div>

      {status === 'unconfigured' && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900">
          🔑 The exam generator needs an API key. Add <code>ANTHROPIC_API_KEY</code> to <code>.env</code> and restart{' '}
          <code>npm run dev</code>.
        </div>
      )}
      {status === 'down' && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-900">
          ⚠ Can’t reach the server. Make sure it’s running with <code>npm run dev</code>.
        </div>
      )}

      <div className="text-center">
        <button
          onClick={() => onStart({ timed })}
          disabled={status !== 'ready'}
          className={`rounded-full px-8 py-3 font-bold text-white shadow transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${theme.button}`}
        >
          Generate my practice exam →
        </button>
      </div>
    </div>
  )
}
