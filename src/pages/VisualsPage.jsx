import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { normalizeUnits } from '../data/normalize.js'
import { getDiagram } from '../components/diagrams/index.js'

export default function VisualsPage() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`

  // Collect every unit's interactive diagram(s).
  const units = normalizeUnits(data.units)
  const visuals = units.flatMap((u) =>
    u.visuals.map((v) => ({ ...v, unitTitle: u.title, unitNumber: u.number })),
  )
  const [activeId, setActiveId] = useState(visuals[0]?.id ?? null)
  const active = visuals.find((v) => v.id === activeId) ?? visuals[0]
  const Diagram = active ? getDiagram(active.component) : null

  return (
    <PageShell
      theme={theme}
      title="Visuals"
      subtitle="Interactive diagrams — click the parts to explore."
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      {visuals.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          No diagrams yet.
        </div>
      ) : (
        <div>
          {/* Diagram picker (only when there's more than one) */}
          {visuals.length > 1 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {visuals.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setActiveId(v.id)}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                    active?.id === v.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {v.title}
                </button>
              ))}
            </div>
          )}

          {active && (
            <div className="mb-4">
              <h2 className="font-display text-xl font-bold text-slate-900">{active.title}</h2>
              {active.caption && <p className="mt-1 text-sm text-slate-500">{active.caption}</p>}
            </div>
          )}

          {Diagram ? <Diagram /> : <p className="text-slate-500">This diagram isn’t available.</p>}
        </div>
      )}
    </PageShell>
  )
}
