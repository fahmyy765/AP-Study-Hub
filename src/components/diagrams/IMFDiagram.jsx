import { useState } from 'react'

// Interactive intermolecular forces, ranked by relative strength. Click a force
// to learn about it. (IMFs are attractions BETWEEN molecules, not the bonds
// within them.)
const forces = [
  {
    id: 'london',
    name: 'London dispersion',
    strength: 28,
    color: 'bg-sky-300',
    description:
      'The weakest IMF, but present in ALL molecules. Temporary, random shifts of electrons create brief dipoles that attract neighbors. Stronger in larger molecules with more electrons.',
  },
  {
    id: 'dipole',
    name: 'Dipole–dipole',
    strength: 55,
    color: 'bg-indigo-300',
    description:
      'Occurs between polar molecules. Their permanent partial charges (δ+ and δ−) line up so opposite ends attract. Stronger than dispersion forces.',
  },
  {
    id: 'hbond',
    name: 'Hydrogen bonding',
    strength: 78,
    color: 'bg-violet-400',
    description:
      'A specially strong dipole–dipole force that happens when H is bonded to N, O, or F. It gives water its unusually high boiling point and surface tension.',
  },
  {
    id: 'iondipole',
    name: 'Ion–dipole',
    strength: 95,
    color: 'bg-fuchsia-400',
    description:
      'The strongest of these forces: an attraction between a full ion and a polar molecule. It is what lets water dissolve salts (Na⁺ and Cl⁻ surrounded by water molecules).',
  },
]

export default function IMFDiagram() {
  const [active, setActive] = useState('london')
  const activeForce = forces.find((f) => f.id === active)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-2 flex justify-between text-xs font-semibold text-slate-400">
          <span>weaker</span>
          <span>stronger →</span>
        </div>
        <div className="space-y-3">
          {forces.map((f) => (
            <button key={f.id} onClick={() => setActive(f.id)} className="block w-full text-left">
              <div className="mb-1 flex items-center justify-between">
                <span className={`text-sm font-semibold ${active === f.id ? 'text-slate-900' : 'text-slate-500'}`}>
                  {f.name}
                </span>
              </div>
              <div className="h-7 w-full overflow-hidden rounded-lg bg-slate-100">
                <div
                  className={`h-full rounded-lg ${f.color} transition-all ${active === f.id ? 'ring-2 ring-slate-900 ring-offset-1' : ''}`}
                  style={{ width: `${f.strength}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-xl font-bold text-slate-900">{activeForce.name}</h3>
          <p className="mt-2 text-slate-600">{activeForce.description}</p>
        </div>
      </div>
    </div>
  )
}
