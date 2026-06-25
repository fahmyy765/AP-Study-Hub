import { useCallback, useEffect, useState } from 'react'

const KIND_BADGE = {
  text: 'Slide',
  flashcard: 'Flip card',
  reveal: 'Tap to reveal',
  match: 'Drag & drop',
}

export default function Slideshow({ slides, theme }) {
  const [index, setIndex] = useState(0)
  const total = slides.length

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])
  const next = useCallback(() => setIndex((i) => Math.min(total - 1, i + 1)), [total])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  const slide = slides[index]
  const kind = slide.type || 'text'

  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
        <div className={`flex items-center justify-between bg-gradient-to-r ${theme.gradient} px-5 py-2.5 text-white`}>
          <span className="text-xs font-bold uppercase tracking-wide">{KIND_BADGE[kind] || 'Slide'}</span>
          <span className="text-xs font-semibold text-white/90">
            {index + 1} / {total}
          </span>
        </div>

        {/* key=index remounts the slide so interactive state resets between slides */}
        <div key={index} className="animate-slidein grid min-h-[20rem] place-items-center p-6 sm:p-8">
          {kind === 'flashcard' ? (
            <Flashcard slide={slide} theme={theme} />
          ) : kind === 'reveal' ? (
            <Reveal slide={slide} theme={theme} />
          ) : kind === 'match' ? (
            <MatchGame slide={slide} theme={theme} />
          ) : (
            <TextSlide slide={slide} />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={prev}
          disabled={index === 0}
          className="rounded-full border border-slate-300 bg-white px-5 py-2 font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Back
        </button>
        <div className="flex flex-wrap justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? `w-6 ${theme.dot}` : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          disabled={index === total - 1}
          className={`rounded-full px-5 py-2 font-bold text-white shadow transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${theme.button}`}
        >
          Next →
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-slate-400">Use ← / → arrow keys to move between slides</p>
    </div>
  )
}

function TextSlide({ slide }) {
  return (
    <div className="flex flex-col items-center text-center">
      {slide.icon && <div className="text-5xl">{slide.icon}</div>}
      <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">{slide.title}</h3>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">{slide.body}</p>
    </div>
  )
}

function Flashcard({ slide, theme }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div className="flex w-full flex-col items-center">
      {slide.title && (
        <p className="mb-3 text-sm font-semibold text-slate-400">
          {slide.icon} {slide.title}
        </p>
      )}
      <button
        onClick={() => setFlipped((f) => !f)}
        className="h-64 w-full max-w-lg [perspective:1200px]"
        aria-label="Flip card"
      >
        <div
          className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
            flipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* Front */}
          <div className={`absolute inset-0 grid place-items-center rounded-2xl border-2 bg-white p-6 text-center [backface-visibility:hidden] ${theme.border}`}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Question</p>
              <p className="mt-2 font-display text-xl font-bold text-slate-900">{slide.front}</p>
              <p className="mt-5 text-sm text-slate-400">Click to flip ↻</p>
            </div>
          </div>
          {/* Back */}
          <div className={`absolute inset-0 grid place-items-center overflow-auto rounded-2xl bg-gradient-to-br p-6 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)] ${theme.gradient}`}>
            <p className="text-base leading-relaxed">{slide.back}</p>
          </div>
        </div>
      </button>
    </div>
  )
}

function Reveal({ slide, theme }) {
  const [n, setN] = useState(0)
  const points = slide.points || []
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="text-center">
        {slide.icon && <div className="text-4xl">{slide.icon}</div>}
        <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">{slide.title}</h3>
        {slide.intro && <p className="mt-2 text-slate-600">{slide.intro}</p>}
      </div>
      <ul className="mt-5 space-y-2">
        {points.slice(0, n).map((p, i) => (
          <li key={i} className={`animate-slidein flex items-start gap-2 rounded-xl border p-3 ${theme.border} ${theme.bgSoft}`}>
            <span className={`mt-0.5 font-bold ${theme.text}`}>✓</span>
            <span className="text-slate-700">{p}</span>
          </li>
        ))}
      </ul>
      {n < points.length ? (
        <button
          onClick={() => setN((v) => v + 1)}
          className={`mt-5 w-full rounded-full px-5 py-2.5 font-bold text-white shadow transition-colors ${theme.button}`}
        >
          {n === 0 ? 'Reveal first point' : `Reveal next (${n}/${points.length})`}
        </button>
      ) : (
        <p className="mt-5 text-center text-sm font-semibold text-emerald-600">All revealed! ✓</p>
      )}
    </div>
  )
}

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function MatchGame({ slide, theme }) {
  const pairs = slide.pairs || []
  // terms are shuffled once; targets stay in order
  const [terms] = useState(() => shuffle(pairs.map((p, i) => ({ id: i, label: p.term, match: p.match }))))
  const targets = pairs.map((p, i) => ({ id: i, label: p.match }))
  const [placed, setPlaced] = useState({}) // targetId -> termId
  const [selected, setSelected] = useState(null) // termId (tap mode)

  const placedIds = new Set(Object.values(placed))
  const pool = terms.filter((t) => !placedIds.has(t.id))
  const numPlaced = Object.keys(placed).length
  const allPlaced = numPlaced === pairs.length

  function placeInto(targetId, termId) {
    setPlaced((prev) => {
      const next = { ...prev }
      for (const k of Object.keys(next)) if (next[k] === termId) delete next[k]
      next[targetId] = termId
      return next
    })
    setSelected(null)
  }
  function removeFrom(targetId) {
    setPlaced((prev) => {
      const next = { ...prev }
      delete next[targetId]
      return next
    })
  }

  const correctCount = targets.filter((t) => {
    const id = placed[t.id]
    if (id == null) return false
    return terms.find((x) => x.id === id)?.match === t.label
  }).length
  const allCorrect = allPlaced && correctCount === pairs.length

  return (
    <div className="w-full">
      <div className="text-center">
        {slide.icon && <div className="text-4xl">{slide.icon}</div>}
        <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">{slide.title}</h3>
        {slide.prompt && <p className="mt-2 text-slate-600">{slide.prompt}</p>}
      </div>

      {/* Draggable pool */}
      <div className="mt-5 flex min-h-[3rem] flex-wrap justify-center gap-2">
        {pool.map((t) => (
          <button
            key={t.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', String(t.id))}
            onClick={() => setSelected((s) => (s === t.id ? null : t.id))}
            className={`cursor-grab rounded-xl border-2 px-4 py-2 font-semibold shadow-sm transition active:cursor-grabbing ${
              selected === t.id ? `${theme.button} border-transparent text-white` : `border-slate-200 bg-white text-slate-800 hover:bg-slate-50`
            }`}
          >
            {t.label}
          </button>
        ))}
        {pool.length === 0 && <span className="self-center text-sm text-slate-400">All placed — check your answers below.</span>}
      </div>

      {/* Drop targets */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {targets.map((tg) => {
          const id = placed[tg.id]
          const term = id != null ? terms.find((x) => x.id === id) : null
          const isCorrect = term && term.match === tg.label
          return (
            <div
              key={tg.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                const dropped = Number(e.dataTransfer.getData('text/plain'))
                if (!Number.isNaN(dropped)) placeInto(tg.id, dropped)
              }}
              onClick={() => selected != null && placeInto(tg.id, selected)}
              className={`rounded-2xl border-2 border-dashed p-3 transition ${
                allPlaced
                  ? isCorrect
                    ? 'border-emerald-400 bg-emerald-50'
                    : 'border-rose-300 bg-rose-50'
                  : 'border-slate-300 bg-slate-50 hover:border-slate-400'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{tg.label}</p>
              <div className="mt-1 min-h-[2.25rem]">
                {term ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeFrom(tg.id)
                    }}
                    className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200"
                  >
                    {term.label} {allPlaced ? (isCorrect ? '✓' : '✗') : ''}
                  </button>
                ) : (
                  <span className="text-sm text-slate-400">Drop or tap here</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Status */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {allCorrect ? (
          <span className="font-semibold text-emerald-600">Perfect — all matched! 🎉</span>
        ) : allPlaced ? (
          <span className="font-semibold text-slate-600">{correctCount}/{pairs.length} correct — fix the ✗ ones</span>
        ) : (
          <span className="text-sm text-slate-400">Drag a term onto its match — or tap a term, then tap a box</span>
        )}
        {numPlaced > 0 && (
          <button
            onClick={() => {
              setPlaced({})
              setSelected(null)
            }}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  )
}
