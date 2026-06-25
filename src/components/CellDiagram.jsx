import { useState } from 'react'

// A simplified, clickable animal-cell diagram. Click a part (on the diagram or
// in the list) to learn what it does.
const parts = [
  {
    id: 'membrane',
    name: 'Cell membrane',
    description:
      'The flexible outer boundary that controls what enters and leaves the cell. It is selectively permeable.',
  },
  {
    id: 'nucleus',
    name: 'Nucleus',
    description:
      'The control center. It stores the cell’s DNA and directs activities by controlling protein synthesis.',
  },
  {
    id: 'nucleolus',
    name: 'Nucleolus',
    description: 'A dense region inside the nucleus where ribosomes are assembled.',
  },
  {
    id: 'mitochondrion',
    name: 'Mitochondrion',
    description: 'The powerhouse of the cell — it carries out cellular respiration to produce ATP.',
  },
  {
    id: 'er',
    name: 'Endoplasmic reticulum',
    description:
      'A network of membranes. Rough ER (with ribosomes) makes proteins; smooth ER makes lipids.',
  },
  {
    id: 'golgi',
    name: 'Golgi apparatus',
    description: 'Modifies, sorts, and packages proteins into vesicles for shipping.',
  },
  {
    id: 'vacuole',
    name: 'Vacuole',
    description: 'A storage sac for water, nutrients, and waste. Small in animal cells.',
  },
]

export default function CellDiagram() {
  const [active, setActive] = useState('nucleus')
  const activePart = parts.find((p) => p.id === active)

  const fill = (id, base) => (active === id ? base.active : base.idle)
  const colors = {
    membrane: { active: '#10b981', idle: '#6ee7b7' },
    nucleus: { active: '#7c3aed', idle: '#c4b5fd' },
    nucleolus: { active: '#5b21b6', idle: '#8b5cf6' },
    mitochondrion: { active: '#e11d48', idle: '#fda4af' },
    er: { active: '#0891b2', idle: '#67e8f9' },
    golgi: { active: '#d97706', idle: '#fcd34d' },
    vacuole: { active: '#2563eb', idle: '#93c5fd' },
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 400 320" className="w-full" role="img" aria-label="Animal cell diagram">
          {/* Cytoplasm + membrane */}
          <ellipse
            cx="200"
            cy="160"
            rx="185"
            ry="140"
            fill="#ecfdf5"
            stroke={fill('membrane', colors.membrane)}
            strokeWidth="8"
            className="cursor-pointer"
            onClick={() => setActive('membrane')}
          />

          {/* Endoplasmic reticulum */}
          <path
            d="M120 120 q20 -20 40 0 q20 20 40 0 q20 -20 40 0"
            fill="none"
            stroke={fill('er', colors.er)}
            strokeWidth="6"
            strokeLinecap="round"
            className="cursor-pointer"
            onClick={() => setActive('er')}
          />

          {/* Nucleus */}
          <circle
            cx="180"
            cy="180"
            r="55"
            fill={fill('nucleus', colors.nucleus)}
            className="cursor-pointer"
            onClick={() => setActive('nucleus')}
          />
          {/* Nucleolus */}
          <circle
            cx="195"
            cy="170"
            r="18"
            fill={fill('nucleolus', colors.nucleolus)}
            className="cursor-pointer"
            onClick={() => setActive('nucleolus')}
          />

          {/* Mitochondrion */}
          <ellipse
            cx="300"
            cy="110"
            rx="40"
            ry="22"
            fill={fill('mitochondrion', colors.mitochondrion)}
            transform="rotate(-20 300 110)"
            className="cursor-pointer"
            onClick={() => setActive('mitochondrion')}
          />

          {/* Golgi apparatus */}
          <g className="cursor-pointer" onClick={() => setActive('golgi')}>
            <path d="M260 220 q40 -12 80 0" fill="none" stroke={fill('golgi', colors.golgi)} strokeWidth="6" strokeLinecap="round" />
            <path d="M265 235 q35 -10 70 0" fill="none" stroke={fill('golgi', colors.golgi)} strokeWidth="6" strokeLinecap="round" />
            <path d="M270 250 q30 -8 60 0" fill="none" stroke={fill('golgi', colors.golgi)} strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Vacuole */}
          <circle
            cx="110"
            cy="230"
            r="28"
            fill={fill('vacuole', colors.vacuole)}
            className="cursor-pointer"
            onClick={() => setActive('vacuole')}
          />
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {parts.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                active === p.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
