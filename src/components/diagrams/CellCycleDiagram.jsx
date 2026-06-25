import { useState } from 'react'

// Interactive cell-cycle wheel. Click a phase wedge (or a label) to learn what
// happens during it.
const phases = [
  { id: 'g1', name: 'G1 (Gap 1)', a0: 0, a1: 150, color: '#86efac', colorOn: '#22c55e', description: 'The cell grows, makes proteins and organelles, and carries out its normal functions. Part of interphase.' },
  { id: 's', name: 'S (Synthesis)', a0: 150, a1: 250, color: '#93c5fd', colorOn: '#3b82f6', description: 'DNA is replicated. Each chromosome now consists of two identical sister chromatids. Part of interphase.' },
  { id: 'g2', name: 'G2 (Gap 2)', a0: 250, a1: 310, color: '#5eead4', colorOn: '#14b8a6', description: 'The cell keeps growing and prepares the materials it needs to divide, and checks the copied DNA. Part of interphase.' },
  { id: 'm', name: 'M (Mitosis)', a0: 310, a1: 360, color: '#fdba74', colorOn: '#f97316', description: 'The nucleus divides into two identical nuclei (prophase → metaphase → anaphase → telophase), then cytokinesis splits the cytoplasm into two cells.' },
]
const extra = [
  { id: 'interphase', name: 'Interphase', description: 'G1, S, and G2 together make up interphase — the long growing-and-copying part of the cycle, before the cell actually divides in M phase.' },
  { id: 'checkpoints', name: 'Checkpoints & cancer', description: 'Checkpoints (mainly G1, G2, and the M/spindle checkpoint) make sure each step finished correctly before the cell continues. If the genes controlling the cycle are damaged, cells can divide uncontrollably — that is cancer.' },
]

function polar(cx, cy, r, deg) {
  const a = ((deg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}
function wedge(cx, cy, r, a0, a1) {
  const [x0, y0] = polar(cx, cy, r, a0)
  const [x1, y1] = polar(cx, cy, r, a1)
  const large = a1 - a0 > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`
}

export default function CellCycleDiagram() {
  const [active, setActive] = useState('g1')
  const activePart = [...phases, ...extra].find((p) => p.id === active)
  const cx = 120
  const cy = 120
  const r = 100

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 240 240" className="w-full max-w-xs" role="img" aria-label="Cell cycle diagram">
          {phases.map((p) => {
            const [lx, ly] = polar(cx, cy, 70, (p.a0 + p.a1) / 2)
            const isOn = active === p.id
            return (
              <g key={p.id} className="cursor-pointer" onClick={() => setActive(p.id)}>
                <path d={wedge(cx, cy, r, p.a0, p.a1)} fill={isOn ? p.colorOn : p.color} stroke="#fff" strokeWidth="2" />
                <text x={lx} y={ly} textAnchor="middle" fontSize="13" fontWeight="700" fill={isOn ? '#fff' : '#0f172a'} className="pointer-events-none">
                  {p.id.toUpperCase()}
                </text>
              </g>
            )
          })}
          {/* Hub */}
          <circle cx={cx} cy={cy} r="44" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
          <text x={cx} y={cy - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155" className="pointer-events-none">Cell</text>
          <text x={cx} y={cy + 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155" className="pointer-events-none">Cycle</text>
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {[...phases, ...extra].map((p) => (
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
