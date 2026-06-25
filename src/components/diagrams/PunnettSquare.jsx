import { useState } from 'react'

// Interactive monohybrid Punnett square. Click an allele to flip it between
// A (dominant) and a (recessive); the 2x2 grid and the ratios update live.

function combine(x, y) {
  const dominantCount = (x === 'A' ? 1 : 0) + (y === 'A' ? 1 : 0)
  if (dominantCount === 2) return 'AA'
  if (dominantCount === 1) return 'Aa'
  return 'aa'
}

function AlleleButton({ value, onToggle }) {
  const dom = value === 'A'
  return (
    <button
      onClick={onToggle}
      className={`h-10 w-10 rounded-lg font-display text-lg font-bold shadow-sm transition-colors ${
        dom ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
      }`}
      title="Click to switch between A and a"
    >
      {value}
    </button>
  )
}

export default function PunnettSquare() {
  const [p1, setP1] = useState(['A', 'a'])
  const [p2, setP2] = useState(['A', 'a'])

  const toggle = (setter, arr, i) => {
    const next = arr.slice()
    next[i] = next[i] === 'A' ? 'a' : 'A'
    setter(next)
  }

  // 2x2 offspring grid
  const grid = p1.map((g1) => p2.map((g2) => combine(g1, g2)))
  const cells = grid.flat()

  const genoCount = { AA: 0, Aa: 0, aa: 0 }
  cells.forEach((g) => (genoCount[g] += 1))
  const dominant = genoCount.AA + genoCount.Aa
  const recessive = genoCount.aa

  const geno = (s) => (s === 'aa' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800')

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      {/* The cross */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        {/* Parents */}
        <div className="mb-5 flex items-center justify-center gap-6">
          <div className="text-center">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">Parent 1</p>
            <div className="flex gap-1">
              <AlleleButton value={p1[0]} onToggle={() => toggle(setP1, p1, 0)} />
              <AlleleButton value={p1[1]} onToggle={() => toggle(setP1, p1, 1)} />
            </div>
          </div>
          <span className="font-display text-2xl font-bold text-slate-400">×</span>
          <div className="text-center">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">Parent 2</p>
            <div className="flex gap-1">
              <AlleleButton value={p2[0]} onToggle={() => toggle(setP2, p2, 0)} />
              <AlleleButton value={p2[1]} onToggle={() => toggle(setP2, p2, 1)} />
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="mx-auto grid w-fit grid-cols-3 gap-1">
          <div />
          {p2.map((g, j) => (
            <div key={j} className="grid h-12 w-12 place-items-center font-display text-lg font-bold text-slate-500">
              {g}
            </div>
          ))}
          {p1.map((g1, i) => (
            <FragmentRow key={i} label={g1} rowCells={grid[i]} geno={geno} />
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">
          Click any allele above to switch it between A (dominant) and a (recessive).
        </p>
      </div>

      {/* Results */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-display text-xl font-bold text-slate-900">Offspring predictions</h3>
        <p className="mt-1 text-sm text-slate-500">
          Cross: {p1.join('')} × {p2.join('')}
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-700">Genotype ratio</p>
          <p className="mt-1 font-display text-lg font-bold text-slate-900">
            {genoCount.AA} AA : {genoCount.Aa} Aa : {genoCount.aa} aa
          </p>
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-700">Phenotype ratio</p>
          <p className="mt-1 font-display text-lg font-bold text-slate-900">
            {dominant} dominant : {recessive} recessive
          </p>
          <div className="mt-2 flex h-4 overflow-hidden rounded-full bg-slate-100">
            <div className="bg-emerald-400" style={{ width: `${(dominant / 4) * 100}%` }} />
            <div className="bg-rose-300" style={{ width: `${(recessive / 4) * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {Math.round((dominant / 4) * 100)}% show the dominant trait, {Math.round((recessive / 4) * 100)}% show the
            recessive trait.
          </p>
        </div>

        <p className="mt-5 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
          Tip: set both parents to <strong>Aa</strong> to see the classic 3 : 1 ratio, or one parent to{' '}
          <strong>aa</strong> for a test cross.
        </p>
      </div>
    </div>
  )
}

function FragmentRow({ label, rowCells, geno }) {
  return (
    <>
      <div className="grid h-12 w-12 place-items-center font-display text-lg font-bold text-slate-500">{label}</div>
      {rowCells.map((g, j) => (
        <div key={j} className={`grid h-12 w-12 place-items-center rounded-lg font-display text-lg font-bold ${geno(g)}`}>
          {g}
        </div>
      ))}
    </>
  )
}
