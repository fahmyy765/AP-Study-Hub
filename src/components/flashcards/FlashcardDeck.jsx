import { useCallback, useEffect, useState } from 'react'
import Flashcard from './Flashcard.jsx'
import { useProgress } from '../../gamification/ProgressContext.jsx'

// Session-based study: flip through a deck, mark each card "got it" or "review",
// then re-loop just the ones you missed. No cross-session persistence yet.
export default function FlashcardDeck({ cards, unit, theme, onNewDeck }) {
  const { record } = useProgress()
  const [deck, setDeck] = useState(cards)
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [review, setReview] = useState([])
  const [known, setKnown] = useState(0)
  const [finished, setFinished] = useState(false)

  const reset = useCallback((nextDeck) => {
    setDeck(nextDeck)
    setI(0)
    setFlipped(false)
    setReview([])
    setKnown(0)
    setFinished(false)
  }, [])

  const mark = useCallback(
    (isKnown) => {
      const card = deck[i]
      if (isKnown) setKnown((k) => k + 1)
      else setReview((r) => [...r, card])
      if (i + 1 < deck.length) {
        setI(i + 1)
        setFlipped(false)
      } else {
        setFinished(true)
        record('deck', { subject: theme.key })
      }
    },
    [deck, i, record, theme.key],
  )

  const shuffle = useCallback(() => {
    reset([...deck].sort(() => Math.random() - 0.5))
  }, [deck, reset])

  // Keyboard: Space/Enter flips, ←/→ mark review/known (once flipped feels natural, but allow anytime).
  useEffect(() => {
    function onKey(e) {
      if (finished) return
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.code === 'ArrowRight') {
        mark(true)
      } else if (e.code === 'ArrowLeft') {
        mark(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [finished, mark])

  // ── Summary ───────────────────────────────────────────────────────────────
  if (finished) {
    const total = deck.length
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Deck complete</p>
        <p className="mt-3 font-display text-5xl font-extrabold text-slate-900">
          {known}
          <span className="text-2xl text-slate-400"> / {total}</span>
        </p>
        <p className="mt-2 text-lg font-semibold text-slate-700">
          {review.length === 0 ? 'You knew them all! 🎉' : `${review.length} card${review.length === 1 ? '' : 's'} to review`}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {review.length > 0 && (
            <button
              onClick={() => reset(review)}
              className={`rounded-full px-6 py-2.5 font-bold text-white shadow transition-colors ${theme.button}`}
            >
              Study the {review.length} I missed →
            </button>
          )}
          <button
            onClick={() => reset(cards)}
            className="rounded-full border border-slate-300 bg-white px-6 py-2.5 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Restart full deck
          </button>
          <button
            onClick={onNewDeck}
            className="rounded-full border border-slate-300 bg-white px-6 py-2.5 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Pick another unit
          </button>
        </div>
      </div>
    )
  }

  // ── Study ───────────────────────────────────────────────────────────────
  const card = deck[i]
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={`font-display text-lg font-bold ${theme.textStrong}`}>{unit}</h2>
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
          <span className="text-emerald-600">✓ {known}</span>
          <span className="text-amber-600">↻ {review.length}</span>
          <button onClick={shuffle} className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 hover:bg-slate-200">
            🔀 Shuffle
          </button>
        </div>
      </div>

      {/* Progress */}
      <div>
        <div className="mb-1 flex justify-between text-xs font-semibold text-slate-400">
          <span>Card {i + 1} of {deck.length}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full transition-all duration-300 ${theme.dot}`} style={{ width: `${(i / deck.length) * 100}%` }} />
        </div>
      </div>

      <Flashcard
        key={i}
        term={card.term}
        definition={card.definition}
        flipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
        theme={theme}
      />

      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => mark(false)}
          className="rounded-full border-2 border-amber-300 bg-amber-50 px-6 py-2.5 font-bold text-amber-800 transition-colors hover:bg-amber-100"
        >
          ↻ Review again
        </button>
        <button
          onClick={() => mark(true)}
          className={`rounded-full px-6 py-2.5 font-bold text-white shadow transition-colors ${theme.button}`}
        >
          ✓ Got it
        </button>
      </div>

      <p className="text-center text-xs text-slate-400">
        Space/Enter to flip · ← review · → got it
      </p>
    </div>
  )
}
