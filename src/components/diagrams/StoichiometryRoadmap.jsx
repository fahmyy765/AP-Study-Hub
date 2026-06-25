import { useState } from 'react'

// Interactive stoichiometry roadmap: grams of A → moles of A → moles of B →
// grams of B. Click a node or arrow to see the conversion.
const nodes = [
  { id: 'gramsA', name: 'Grams of A', x: 14, description: 'Start with a measured mass of your known substance (the reactant you’re given).' },
  { id: 'molesA', name: 'Moles of A', x: 124, description: 'Convert grams of A to moles by dividing by A’s molar mass (g/mol).' },
  { id: 'molesB', name: 'Moles of B', x: 234, description: 'Use the mole ratio from the balanced equation’s coefficients to convert moles of A to moles of B.' },
  { id: 'gramsB', name: 'Grams of B', x: 344, description: 'Convert moles of B to grams by multiplying by B’s molar mass (g/mol).' },
]
const arrows = [
  { id: 'step1', x: 104, label: '÷ molar mass A', description: 'Step 1: grams of A ÷ molar mass of A = moles of A.' },
  { id: 'step2', x: 214, label: '× mole ratio', description: 'Step 2: moles of A × (mole ratio B : A from the balanced equation) = moles of B. This is the heart of stoichiometry.' },
  { id: 'step3', x: 324, label: '× molar mass B', description: 'Step 3: moles of B × molar mass of B = grams of B (your answer).' },
]

export default function StoichiometryRoadmap() {
  const [active, setActive] = useState('step2')
  const activePart = [...nodes, ...arrows].find((p) => p.id === active)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 430 130" className="w-full" role="img" aria-label="Stoichiometry roadmap">
          <defs>
            <marker id="sr-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
            </marker>
          </defs>
          {arrows.map((a) => (
            <g key={a.id} className="cursor-pointer" onClick={() => setActive(a.id)}>
              <line x1={a.x - 4} y1="60" x2={a.x + 18} y2="60" stroke={active === a.id ? '#1e293b' : '#94a3b8'} strokeWidth={active === a.id ? 4 : 3} markerEnd="url(#sr-arrow)" />
              <text x={a.x + 7} y="44" textAnchor="middle" fontSize="8.5" fill="#64748b" className="pointer-events-none">{a.label}</text>
            </g>
          ))}
          {nodes.map((n) => {
            const on = active === n.id
            return (
              <g key={n.id} className="cursor-pointer" onClick={() => setActive(n.id)}>
                <rect x={n.x} y="44" width="86" height="44" rx="12" fill={on ? '#6366f1' : '#e0e7ff'} />
                <text x={n.x + 43} y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill={on ? '#fff' : '#3730a3'} className="pointer-events-none">{n.name}</text>
              </g>
            )
          })}
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {[...nodes, ...arrows].map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                active === p.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {p.name || p.label}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-xl font-bold text-slate-900">{activePart.name || activePart.label}</h3>
          <p className="mt-2 text-slate-600">{activePart.description}</p>
        </div>
      </div>
    </div>
  )
}
