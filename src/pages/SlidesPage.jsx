import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import Slideshow from '../components/Slideshow.jsx'
import { normalizeUnits } from '../data/normalize.js'

export default function SlidesPage() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)
  const [unitId, setUnitId] = useState(null)
  const unit = units.find((u) => u.id === unitId)

  return (
    <PageShell
      theme={theme}
      title="Interactive Slides"
      subtitle="Bite-sized slides to review each unit."
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      {!unit ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {units.map((u) => (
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
              <p className="mt-1 text-sm text-slate-500">{u.slides.length} slides</p>
              <span className={`mt-3 inline-block font-semibold ${theme.text}`}>View slides →</span>
            </button>
          ))}
        </div>
      ) : (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-slate-900">{unit.title}</h2>
            <button
              onClick={() => setUnitId(null)}
              className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              ← Choose another unit
            </button>
          </div>
          <Slideshow key={unit.id} slides={unit.slides} theme={theme} />
        </div>
      )}
    </PageShell>
  )
}
