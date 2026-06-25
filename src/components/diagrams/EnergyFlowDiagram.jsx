import { useState } from 'react'

// Interactive energy-flow diagram: photosynthesis (chloroplast) and cellular
// respiration (mitochondrion) are complementary. Click an organelle or a stage
// to learn what happens there.
const parts = [
  {
    id: 'photosynthesis',
    name: 'Photosynthesis',
    description:
      'In the chloroplast, plants use light energy to build glucose: 6 CO2 + 6 H2O + light → C6H12O6 + 6 O2. It stores energy in sugar and releases oxygen.',
  },
  {
    id: 'light',
    name: 'Light reactions',
    description:
      'In the thylakoid membranes, light is captured, water is split (releasing O2), and the energy is stored as ATP and NADPH. These reactions need light.',
  },
  {
    id: 'calvin',
    name: 'Calvin cycle',
    description:
      'In the stroma, the ATP and NADPH from the light reactions are used to turn CO2 into glucose. It is light-independent (it does not directly need light).',
  },
  {
    id: 'respiration',
    name: 'Cellular respiration',
    description:
      'In the mitochondrion, glucose is broken down to release energy: C6H12O6 + 6 O2 → 6 CO2 + 6 H2O + ATP. It uses oxygen and stores energy as ATP.',
  },
  {
    id: 'glycolysis',
    name: 'Glycolysis',
    description:
      'In the cytoplasm, one glucose is split into two pyruvate, with a small net gain of 2 ATP and 2 NADH. No oxygen required.',
  },
  {
    id: 'krebs',
    name: 'Krebs cycle',
    description:
      'In the mitochondrial matrix, pyruvate is broken down further, releasing CO2 and loading electron carriers (NADH and FADH2).',
  },
  {
    id: 'etc',
    name: 'Electron transport chain',
    description:
      'On the inner membrane, electrons power a proton gradient and ATP synthase makes most of the ATP. Oxygen is the final electron acceptor, forming water.',
  },
  {
    id: 'cycle',
    name: 'The big cycle',
    description:
      'The two processes are partners: photosynthesis makes glucose and O2, which respiration uses; respiration makes CO2 and H2O, which photosynthesis uses. Energy flows; matter cycles.',
  },
]

export default function EnergyFlowDiagram() {
  const [active, setActive] = useState('cycle')
  const activePart = parts.find((p) => p.id === active)
  const on = (id) => active === id

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 420 300" className="w-full" role="img" aria-label="Photosynthesis and respiration energy flow">
          {/* Connecting arrows (the cycle) */}
          <g className="cursor-pointer" onClick={() => setActive('cycle')}>
            <path d="M150 95 C 230 60, 280 60, 320 95" fill="none" stroke={on('cycle') ? '#1e293b' : '#94a3b8'} strokeWidth={on('cycle') ? 4 : 3} markerEnd="url(#arrow)" />
            <text x="235" y="58" fontSize="11" textAnchor="middle" fill="#64748b" className="pointer-events-none">glucose + O₂ →</text>
            <path d="M320 215 C 280 250, 230 250, 150 215" fill="none" stroke={on('cycle') ? '#1e293b' : '#94a3b8'} strokeWidth={on('cycle') ? 4 : 3} markerEnd="url(#arrow)" />
            <text x="235" y="262" fontSize="11" textAnchor="middle" fill="#64748b" className="pointer-events-none">← CO₂ + H₂O</text>
          </g>
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Chloroplast (photosynthesis) */}
          <g className="cursor-pointer" onClick={() => setActive('photosynthesis')}>
            <rect x="20" y="95" width="140" height="120" rx="28" fill={on('photosynthesis') ? '#16a34a' : '#86efac'} stroke={on('photosynthesis') ? '#14532d' : 'transparent'} strokeWidth="3" />
            <text x="90" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d" className="pointer-events-none">Chloroplast</text>
          </g>
          <g className="cursor-pointer" onClick={() => setActive('light')}>
            <rect x="34" y="124" width="50" height="74" rx="8" fill={on('light') ? '#15803d' : '#22c55e'} stroke={on('light') ? '#052e16' : 'transparent'} strokeWidth="2" />
            <text x="59" y="164" textAnchor="middle" fontSize="9" fill="#fff" className="pointer-events-none">light</text>
          </g>
          <g className="cursor-pointer" onClick={() => setActive('calvin')}>
            <rect x="92" y="124" width="56" height="74" rx="8" fill={on('calvin') ? '#15803d' : '#4ade80'} stroke={on('calvin') ? '#052e16' : 'transparent'} strokeWidth="2" />
            <text x="120" y="164" textAnchor="middle" fontSize="9" fill="#14532d" className="pointer-events-none">Calvin</text>
          </g>

          {/* Mitochondrion (respiration) */}
          <g className="cursor-pointer" onClick={() => setActive('respiration')}>
            <rect x="260" y="95" width="140" height="120" rx="40" fill={on('respiration') ? '#ea580c' : '#fdba74'} stroke={on('respiration') ? '#7c2d12' : 'transparent'} strokeWidth="3" />
            <text x="330" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7c2d12" className="pointer-events-none">Mitochondrion</text>
          </g>
          <g className="cursor-pointer" onClick={() => setActive('krebs')}>
            <circle cx="300" cy="160" r="24" fill={on('krebs') ? '#c2410c' : '#fb923c'} stroke={on('krebs') ? '#7c2d12' : 'transparent'} strokeWidth="2" />
            <text x="300" y="163" textAnchor="middle" fontSize="9" fill="#fff" className="pointer-events-none">Krebs</text>
          </g>
          <g className="cursor-pointer" onClick={() => setActive('etc')}>
            <path d="M338 132 q12 14 0 28 q-12 14 0 28" fill="none" stroke={on('etc') ? '#7c2d12' : '#c2410c'} strokeWidth="5" />
            <text x="372" y="164" textAnchor="middle" fontSize="9" fill="#7c2d12" className="pointer-events-none">ETC</text>
          </g>

          {/* Glycolysis (cytoplasm, between them) */}
          <g className="cursor-pointer" onClick={() => setActive('glycolysis')}>
            <rect x="178" y="138" width="64" height="44" rx="10" fill={on('glycolysis') ? '#0369a1' : '#bae6fd'} stroke={on('glycolysis') ? '#0c4a6e' : 'transparent'} strokeWidth="2" />
            <text x="210" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill={on('glycolysis') ? '#fff' : '#0c4a6e'} className="pointer-events-none">Glycolysis</text>
            <text x="210" y="170" textAnchor="middle" fontSize="8" fill={on('glycolysis') ? '#e0f2fe' : '#0c4a6e'} className="pointer-events-none">(cytoplasm)</text>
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
