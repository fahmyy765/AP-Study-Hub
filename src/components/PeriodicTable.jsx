import { useEffect, useState } from 'react'
import { elements, categoryStyles, categoryLabels } from '../data/elements.js'

function ElementModal({ element, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div
            className={`grid h-20 w-20 place-items-center rounded-2xl text-3xl font-extrabold ${categoryStyles[element.category]}`}
          >
            {element.symbol}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">{element.name}</h3>
        <p className="text-sm font-semibold capitalize text-slate-500">{element.category}</p>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-slate-50 p-3">
            <dt className="text-xs font-semibold uppercase text-slate-400">Atomic number</dt>
            <dd className="font-display text-lg font-bold text-slate-900">{element.number}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <dt className="text-xs font-semibold uppercase text-slate-400">Atomic mass</dt>
            <dd className="font-display text-lg font-bold text-slate-900">{element.mass}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

export default function PeriodicTable() {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      {/* Legend */}
      <div className="mb-5 flex flex-wrap gap-2">
        {categoryLabels.map((cat) => (
          <span
            key={cat}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${categoryStyles[cat]}`}
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Table (scrolls horizontally on small screens) */}
      <div className="overflow-x-auto pb-4">
        <div
          className="grid min-w-[56rem] gap-1"
          style={{
            gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
            gridTemplateRows: 'repeat(10, auto)',
          }}
        >
          {elements.map((el) => (
            <button
              key={el.number}
              onClick={() => setSelected(el)}
              style={{ gridColumn: el.xpos, gridRow: el.ypos }}
              className={`flex aspect-square flex-col items-center justify-center rounded-md p-0.5 text-center leading-none transition-transform hover:z-10 hover:scale-110 hover:shadow-md ${categoryStyles[el.category]}`}
              title={el.name}
            >
              <span className="text-[0.5rem] font-semibold opacity-70">{el.number}</span>
              <span className="font-display text-xs font-bold sm:text-sm">{el.symbol}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-2 text-center text-xs text-slate-400">
        Click any element for details · scroll sideways on small screens
      </p>

      {selected && <ElementModal element={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
