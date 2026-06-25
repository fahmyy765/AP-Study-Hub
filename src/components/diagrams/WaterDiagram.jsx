import { useState } from 'react'

// Interactive "properties of water" diagram: two water molecules joined by a
// hydrogen bond. Click any part (or a label) to learn what it is.
const parts = [
  {
    id: 'oxygen',
    name: 'Oxygen (δ−)',
    description:
      'Oxygen is more electronegative than hydrogen, so it pulls the shared electrons closer. That gives the oxygen end a partial negative charge (δ−).',
  },
  {
    id: 'hydrogen',
    name: 'Hydrogen (δ+)',
    description:
      'Because electrons are pulled toward oxygen, each hydrogen is left with a partial positive charge (δ+).',
  },
  {
    id: 'polar',
    name: 'Polar covalent bond',
    description:
      'The O–H bonds share electrons unequally. This uneven sharing makes water a polar molecule — one end slightly negative, the other slightly positive.',
  },
  {
    id: 'hbond',
    name: 'Hydrogen bond',
    description:
      'The δ+ hydrogen of one water molecule is attracted to the δ− oxygen of another. Each hydrogen bond is weak, but together they give water its remarkable properties.',
  },
  {
    id: 'properties',
    name: 'Why it matters',
    description:
      'Hydrogen bonding explains cohesion (water sticks to itself), adhesion (sticks to other surfaces), high specific heat, ice floating on water, and water being a great solvent for life.',
  },
]

export default function WaterDiagram() {
  const [active, setActive] = useState('hbond')
  const activePart = parts.find((p) => p.id === active)

  const O = (id) => (active === id ? '#dc2626' : '#ef4444')
  const H = (id) => (active === id ? '#0369a1' : '#38bdf8')
  const stroke = (id) => (active === id ? '#1e293b' : 'transparent')

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Water molecules and a hydrogen bond">
          {/* Hydrogen bond (dashed) */}
          <line
            x1="158"
            y1="150"
            x2="248"
            y2="188"
            stroke={active === 'hbond' ? '#1e293b' : '#94a3b8'}
            strokeWidth={active === 'hbond' ? 4 : 3}
            strokeDasharray="6 6"
            className="cursor-pointer"
            onClick={() => setActive('hbond')}
          />
          <text x="200" y="158" fontSize="11" fill="#64748b" className="pointer-events-none">
            hydrogen bond
          </text>

          {/* Molecule 1 */}
          <g>
            <line x1="120" y1="110" x2="84" y2="138" stroke={active === 'polar' ? '#1e293b' : '#cbd5e1'} strokeWidth="6" className="cursor-pointer" onClick={() => setActive('polar')} />
            <line x1="120" y1="110" x2="156" y2="148" stroke={active === 'polar' ? '#1e293b' : '#cbd5e1'} strokeWidth="6" className="cursor-pointer" onClick={() => setActive('polar')} />
            <circle cx="120" cy="110" r="26" fill={O('oxygen')} stroke={stroke('oxygen')} strokeWidth="3" className="cursor-pointer" onClick={() => setActive('oxygen')} />
            <text x="120" y="115" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" className="pointer-events-none">O</text>
            <text x="150" y="100" fontSize="12" fill="#dc2626" className="pointer-events-none">δ−</text>
            <circle cx="84" cy="138" r="14" fill={H('hydrogen')} stroke={stroke('hydrogen')} strokeWidth="3" className="cursor-pointer" onClick={() => setActive('hydrogen')} />
            <text x="84" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" className="pointer-events-none">H</text>
            <circle cx="156" cy="148" r="14" fill={H('hydrogen')} stroke={stroke('hydrogen')} strokeWidth="3" className="cursor-pointer" onClick={() => setActive('hydrogen')} />
            <text x="156" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" className="pointer-events-none">H</text>
          </g>

          {/* Molecule 2 */}
          <g>
            <line x1="270" y1="200" x2="306" y2="172" stroke={active === 'polar' ? '#1e293b' : '#cbd5e1'} strokeWidth="6" className="cursor-pointer" onClick={() => setActive('polar')} />
            <line x1="270" y1="200" x2="248" y2="188" stroke={active === 'polar' ? '#1e293b' : '#cbd5e1'} strokeWidth="6" className="cursor-pointer" onClick={() => setActive('polar')} />
            <circle cx="270" cy="200" r="26" fill={O('oxygen')} stroke={stroke('oxygen')} strokeWidth="3" className="cursor-pointer" onClick={() => setActive('oxygen')} />
            <text x="270" y="205" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" className="pointer-events-none">O</text>
            <text x="232" y="210" fontSize="12" fill="#dc2626" className="pointer-events-none">δ−</text>
            <circle cx="306" cy="172" r="14" fill={H('hydrogen')} stroke={stroke('hydrogen')} strokeWidth="3" className="cursor-pointer" onClick={() => setActive('hydrogen')} />
            <text x="306" y="177" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" className="pointer-events-none">H</text>
            <circle cx="248" cy="188" r="14" fill={H('hydrogen')} stroke={stroke('hydrogen')} strokeWidth="3" className="cursor-pointer" onClick={() => setActive('hydrogen')} />
            <text x="248" y="193" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" className="pointer-events-none">H</text>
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
