import { useState } from 'react'

// Interactive energy pyramid: trophic levels from producers (bottom) up to top
// predators, with the 10% rule and decomposers. Click a level to learn more.
const levels = [
  { id: 'tertiary', name: 'Tertiary consumers', label: 'Top predators', points: '110,40 190,40 162,78 138,78', color: '#f87171', colorOn: '#dc2626', tx: 150, ty: 63, dark: true,
    description: 'Top carnivores (like hawks or sharks) that eat secondary consumers. The least energy reaches this level, so there are very few of them.' },
  { id: 'secondary', name: 'Secondary consumers', label: 'Carnivores', points: '138,78 162,78 192,128 108,128', color: '#fb923c', colorOn: '#ea580c', tx: 150, ty: 107, dark: true,
    description: 'Carnivores that eat primary consumers (for example, a snake eating a mouse). They receive about 10% of the energy from the level below.' },
  { id: 'primary', name: 'Primary consumers', label: 'Herbivores', points: '108,128 192,128 222,178 78,178', color: '#fcd34d', colorOn: '#f59e0b', tx: 150, ty: 157, dark: false,
    description: 'Herbivores that eat producers (like rabbits or grasshoppers). They pass only about 10% of the energy up to the next level.' },
  { id: 'producers', name: 'Producers', label: 'Plants & algae', points: '78,178 222,178 282,230 18,230', color: '#4ade80', colorOn: '#16a34a', tx: 150, ty: 207, dark: false,
    description: 'Plants and algae that capture sunlight through photosynthesis. They form the wide base because they hold the most energy in the ecosystem.' },
]
const extra = [
  { id: 'tenpercent', name: 'The 10% rule', description: 'Only about 10% of the energy at one trophic level is passed to the next — the rest is lost as heat or used for life processes. That is why pyramids narrow at the top and food chains are short.' },
  { id: 'decomposers', name: 'Decomposers', description: 'Bacteria and fungi break down dead organisms and waste at every level, returning nutrients to the soil so producers can use them again.' },
]

export default function EnergyPyramidDiagram() {
  const [active, setActive] = useState('producers')
  const activePart = [...levels, ...extra].find((p) => p.id === active)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 300 250" className="w-full max-w-sm" role="img" aria-label="Energy pyramid of trophic levels">
          {levels.map((lv) => {
            const on = active === lv.id
            return (
              <g key={lv.id} className="cursor-pointer" onClick={() => setActive(lv.id)}>
                <polygon points={lv.points} fill={on ? lv.colorOn : lv.color} stroke="#fff" strokeWidth="2" />
                <text x={lv.tx} y={lv.ty} textAnchor="middle" fontSize="11" fontWeight="700" fill={lv.dark || on ? '#fff' : '#1f2937'} className="pointer-events-none">
                  {lv.label}
                </text>
              </g>
            )
          })}
          <text x="150" y="246" textAnchor="middle" fontSize="9" fill="#94a3b8" className="pointer-events-none">
            energy decreases ↑ (about 10% passes up each level)
          </text>
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {[...levels, ...extra].map((p) => (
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
