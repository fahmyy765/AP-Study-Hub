import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import FlashcardDeck from '../components/flashcards/FlashcardDeck.jsx'
import { normalizeUnits } from '../data/normalize.js'

export default function FlashcardsPage() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)

  // phase: pick → generating → studying
  const [phase, setPhase] = useState('pick')
  const [status, setStatus] = useState('loading') // api health
  const [deck, setDeck] = useState(null) // { unit, cards }
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => !cancelled && setStatus(d.configured ? 'ready' : 'unconfigured'))
      .catch(() => !cancelled && setStatus('down'))
    return () => {
      cancelled = true
    }
  }, [])

  async function generate(unit) {
    const label = unit.number ? `Unit ${unit.number}: ${unit.title}` : unit.title
    setError(null)
    setPhase('generating')
    window.scrollTo(0, 0)
    try {
      const res = await fetch('/api/flashcards/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: theme.key, unit: label }),
      })
      const d = await res.json()
      if (!res.ok) throw new Error(d.error || 'Generation failed')
      setDeck({ unit: label, cards: d.cards })
      setPhase('studying')
    } catch (err) {
      setError(err.message || 'Could not generate flashcards.')
      setPhase('pick')
    }
  }

  function pickAnother() {
    setDeck(null)
    setPhase('pick')
    window.scrollTo(0, 0)
  }

  return (
    <PageShell
      theme={theme}
      title="🃏 Flashcards"
      subtitle={
        phase === 'studying' ? 'Flip, sort, and re-study what you miss.' : `AI-generated study cards for ${theme.name}.`
      }
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      {error && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-900">{error}</div>
      )}

      {phase === 'pick' && (
        <>
          {status === 'unconfigured' && (
            <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900">
              🔑 Flashcards need an API key. Add <code>ANTHROPIC_API_KEY</code> to <code>.env</code> and restart{' '}
              <code>npm run dev</code>.
            </div>
          )}
          {status === 'down' && (
            <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-900">
              ⚠ Can’t reach the server. Make sure it’s running with <code>npm run dev</code>.
            </div>
          )}

          <h2 className="mb-4 font-display text-xl font-bold text-slate-900">Pick a unit to study</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {units.map((u) => (
              <button
                key={u.id}
                onClick={() => generate(u)}
                disabled={status !== 'ready'}
                className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 ${theme.border}`}
              >
                <div className="flex items-baseline gap-2">
                  {u.number && <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${theme.chip}`}>Unit {u.number}</span>}
                  <h3 className="font-display text-lg font-bold text-slate-900">{u.title}</h3>
                </div>
                <span className={`mt-3 inline-block font-semibold ${theme.text}`}>Make a deck →</span>
              </button>
            ))}
          </div>
        </>
      )}

      {phase === 'generating' && (
        <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <div
            className={`h-10 w-10 animate-spin rounded-full border-4 border-slate-200 ${theme.text}`}
            style={{ borderTopColor: 'currentColor' }}
          />
          <p className="mt-4 font-display text-lg font-bold text-slate-900">Building your deck…</p>
          <p className="mt-1 text-sm text-slate-500">Writing flashcards for this unit.</p>
        </div>
      )}

      {phase === 'studying' && deck && (
        <FlashcardDeck cards={deck.cards} unit={deck.unit} theme={theme} onNewDeck={pickAnother} />
      )}
    </PageShell>
  )
}
