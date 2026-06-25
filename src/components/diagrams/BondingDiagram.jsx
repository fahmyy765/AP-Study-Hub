import { useState } from 'react'

// Interactive chemical-bonding diagram: ionic, covalent, and metallic bonds.
// Click a type to see a schematic and explanation.
const bonds = [
  {
    id: 'ionic',
    name: 'Ionic bond',
    description:
      'A metal transfers one or more electrons to a nonmetal. The atoms become charged ions (+ and −) that attract each other. Example: Na⁺ and Cl⁻ in table salt.',
  },
  {
    id: 'covalent',
    name: 'Covalent bond',
    description:
      'Two nonmetals share electrons. If shared equally the bond is nonpolar; if shared unequally it is polar. Example: the O–H bonds in water.',
  },
  {
    id: 'metallic',
    name: 'Metallic bond',
    description:
      'Metal atoms pool their valence electrons into a shared “sea” of electrons around positive metal ions. This explains why metals conduct electricity and are malleable.',
  },
]

function BondArt({ id }) {
  if (id === 'ionic') {
    return (
      <g>
        <circle cx="70" cy="100" r="34" fill="#fca5a5" />
        <text x="70" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#7f1d1d">Na⁺</text>
        <circle cx="190" cy="100" r="40" fill="#93c5fd" />
        <text x="190" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e3a8a">Cl⁻</text>
        <line x1="104" y1="80" x2="150" y2="80" stroke="#475569" strokeWidth="3" markerEnd="url(#b-arrow)" />
        <text x="130" y="68" textAnchor="middle" fontSize="10" fill="#475569">e⁻ transfer</text>
      </g>
    )
  }
  if (id === 'covalent') {
    return (
      <g>
        <circle cx="95" cy="100" r="38" fill="#a7f3d0" />
        <text x="80" y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">H</text>
        <circle cx="165" cy="100" r="38" fill="#a7f3d0" />
        <text x="180" y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">O</text>
        <circle cx="123" cy="92" r="5" fill="#065f46" />
        <circle cx="137" cy="108" r="5" fill="#065f46" />
        <text x="130" y="150" textAnchor="middle" fontSize="10" fill="#475569">shared electrons</text>
      </g>
    )
  }
  // metallic: sea of electrons
  return (
    <g>
      {[60, 110, 160, 200].map((x) =>
        [70, 120].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="16" fill="#fcd34d" stroke="#b45309" strokeWidth="1" />
        )),
      )}
      {[85, 135, 185, 50, 100, 150, 215].map((x, i) => (
        <circle key={i} cx={x} cy={i % 2 ? 95 : 50 + (i % 3) * 40} r="3.5" fill="#1d4ed8" />
      ))}
      <text x="130" y="160" textAnchor="middle" fontSize="10" fill="#475569">positive ions in a “sea” of electrons</text>
    </g>
  )
}

export default function BondingDiagram() {
  const [active, setActive] = useState('ionic')
  const activeBond = bonds.find((b) => b.id === active)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 260 180" className="w-full max-w-sm" role="img" aria-label={`${activeBond.name} schematic`}>
          <defs>
            <marker id="b-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#475569" />
            </marker>
          </defs>
          <BondArt id={active} />
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {bonds.map((b) => (
            <button
              key={b.id}
              onClick={() => setActive(b.id)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                active === b.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-xl font-bold text-slate-900">{activeBond.name}</h3>
          <p className="mt-2 text-slate-600">{activeBond.description}</p>
        </div>
      </div>
    </div>
  )
}
