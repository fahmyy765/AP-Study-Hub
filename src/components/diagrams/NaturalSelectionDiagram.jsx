import { useState } from 'react'

// Interactive natural-selection cycle: variation → competition → selection →
// adaptation, repeating over generations. Click a step to learn more.
const steps = [
  { id: 'variation', n: 1, name: 'Variation', short: 'Individuals differ', description: 'Within a population, individuals naturally vary in their traits, and much of that variation is heritable (passed to offspring).' },
  { id: 'competition', n: 2, name: 'Overproduction & competition', short: 'Struggle to survive', description: 'Organisms produce more offspring than the environment can support, so individuals compete for limited resources like food, space, and mates.' },
  { id: 'selection', n: 3, name: 'Differential survival', short: 'Survival of the fittest', description: 'Individuals with traits better suited to the environment are more likely to survive and reproduce, passing those helpful traits to more offspring.' },
  { id: 'adaptation', n: 4, name: 'Adaptation', short: 'Population changes', description: 'Over many generations, the helpful traits become more common in the population. The population becomes better adapted to its environment — this is evolution by natural selection.' },
]

export default function NaturalSelectionDiagram() {
  const [active, setActive] = useState('variation')
  const activeStep = steps.find((s) => s.id === active)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-2 gap-3">
          {steps.map((s) => {
            const on = active === s.id
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  on ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className={`grid h-8 w-8 place-items-center rounded-full font-bold ${on ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {s.n}
                </div>
                <p className="mt-2 font-display text-sm font-bold text-slate-900">{s.name}</p>
                <p className="text-xs text-slate-500">{s.short}</p>
              </button>
            )
          })}
        </div>
        <p className="mt-4 text-center text-xs font-semibold text-slate-400">↻ repeats over many generations</p>
      </div>

      <div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">Step {activeStep.n}</p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">{activeStep.name}</h3>
          <p className="mt-2 text-slate-600">{activeStep.description}</p>
        </div>
      </div>
    </div>
  )
}
