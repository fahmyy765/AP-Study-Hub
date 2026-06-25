import { useState } from 'react'

// Interactive reaction-energy diagram (exothermic). Click a part to learn about
// reactants, activation energy, the transition state, products, ΔH, or how a
// catalyst changes the pathway.
const parts = [
  { id: 'reactants', name: 'Reactants', description: 'The starting substances and their energy level (left side of the curve).' },
  { id: 'activation', name: 'Activation energy', description: 'The minimum energy needed to start the reaction — the height of the “hill” from reactants up to the peak. Higher activation energy means a slower reaction.' },
  { id: 'transition', name: 'Transition state', description: 'The highest-energy, unstable arrangement at the very top of the curve, where old bonds are breaking and new ones are forming.' },
  { id: 'products', name: 'Products', description: 'The substances formed. Here they sit lower than the reactants, so energy was released — an exothermic reaction.' },
  { id: 'deltaH', name: 'ΔH (energy change)', description: 'The energy difference between products and reactants. It is negative for this exothermic reaction (products are lower); it would be positive for an endothermic one.' },
  { id: 'catalyst', name: 'Catalyst', description: 'A catalyst provides an alternate pathway with a lower activation energy (the dashed curve), speeding the reaction up without being used up.' },
]

export default function ReactionEnergyDiagram() {
  const [active, setActive] = useState('activation')
  const activePart = parts.find((p) => p.id === active)
  const on = (id) => active === id

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 320 220" className="w-full max-w-md" role="img" aria-label="Reaction energy diagram">
          {/* Axes */}
          <line x1="34" y1="20" x2="34" y2="192" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="34" y1="192" x2="306" y2="192" stroke="#cbd5e1" strokeWidth="2" />
          <text x="14" y="110" fontSize="10" fill="#94a3b8" transform="rotate(-90 14 110)" className="pointer-events-none">Energy</text>
          <text x="170" y="210" textAnchor="middle" fontSize="10" fill="#94a3b8" className="pointer-events-none">Reaction progress →</text>

          {/* Catalyst pathway (only when selected) */}
          {on('catalyst') && (
            <path d="M88,120 C118,120 146,92 162,92 C178,92 206,160 236,160" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 5" />
          )}

          {/* Main reaction curve */}
          <path d="M50,120 L88,120 C120,120 146,55 162,55 C178,55 206,160 244,160 L290,160" fill="none" stroke={on('catalyst') ? '#94a3b8' : '#6366f1'} strokeWidth="3.5" />

          {/* Reactants */}
          <g className="cursor-pointer" onClick={() => setActive('reactants')}>
            <line x1="50" y1="120" x2="88" y2="120" stroke={on('reactants') ? '#1e293b' : 'transparent'} strokeWidth="6" />
            <text x="60" y="138" fontSize="10" fontWeight="700" fill="#475569" className="pointer-events-none">reactants</text>
          </g>
          {/* Products */}
          <g className="cursor-pointer" onClick={() => setActive('products')}>
            <line x1="244" y1="160" x2="290" y2="160" stroke={on('products') ? '#1e293b' : 'transparent'} strokeWidth="6" />
            <text x="267" y="178" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" className="pointer-events-none">products</text>
          </g>
          {/* Transition state */}
          <g className="cursor-pointer" onClick={() => setActive('transition')}>
            <circle cx="162" cy="55" r={on('transition') ? 7 : 5} fill="#6366f1" stroke="#fff" strokeWidth="1.5" />
          </g>
          {/* Activation energy bracket */}
          <g className="cursor-pointer" onClick={() => setActive('activation')}>
            <line x1="108" y1="120" x2="108" y2="55" stroke={on('activation') ? '#dc2626' : '#fca5a5'} strokeWidth={on('activation') ? 3 : 2} strokeDasharray="3 3" />
            <text x="112" y="92" fontSize="10" fontWeight="700" fill={on('activation') ? '#dc2626' : '#f87171'} className="pointer-events-none">Ea</text>
          </g>
          {/* delta H */}
          <g className="cursor-pointer" onClick={() => setActive('deltaH')}>
            <line x1="270" y1="120" x2="270" y2="160" stroke={on('deltaH') ? '#0891b2' : '#67e8f9'} strokeWidth={on('deltaH') ? 3 : 2} strokeDasharray="3 3" />
            <text x="276" y="142" fontSize="10" fontWeight="700" fill={on('deltaH') ? '#0891b2' : '#22d3ee'} className="pointer-events-none">ΔH</text>
          </g>
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {parts.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                active === p.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-xl font-bold text-slate-900">{activePart.name}</h3>
          <p className="mt-2 text-slate-600">{activePart.description}</p>
        </div>
      </div>
    </div>
  )
}
