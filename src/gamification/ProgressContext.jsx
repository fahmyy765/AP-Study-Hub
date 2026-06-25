import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { BADGES } from './badges.js'

// Global, browser-local study profile: activity counts, a daily streak, and
// unlocked badges. Persisted to localStorage (no login needed yet). Call
// `record(type, { subject, score })` whenever the student does something.
const KEY = 'apsh-progress'

function dayKey(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
function offsetKey(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return dayKey(d)
}

const INITIAL = {
  counts: { quiz: 0, deck: 0, exam: 0, predictor: 0, planner: 0 },
  bestScore: 0,
  subjects: [],
  activeDays: [],
  streak: { current: 0, longest: 0, lastActive: null },
  badges: [],
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}')
    return {
      ...INITIAL,
      ...saved,
      counts: { ...INITIAL.counts, ...(saved.counts || {}) },
      streak: { ...INITIAL.streak, ...(saved.streak || {}) },
    }
  } catch {
    return INITIAL
  }
}

function summarize(state) {
  const c = state.counts
  const total = c.quiz + c.deck + c.exam + c.predictor + c.planner
  return {
    quiz: c.quiz,
    deck: c.deck,
    exam: c.exam,
    predictor: c.predictor,
    planner: c.planner,
    total,
    bestScore: state.bestScore,
    subjects: state.subjects.length,
    activeDays: state.activeDays.length,
    longestStreak: state.streak.longest,
  }
}

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load)
  const stateRef = useRef(state)
  stateRef.current = state
  const [justUnlocked, setJustUnlocked] = useState([])

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  // Pure, ref-based update (no side effects inside a setState updater).
  const record = useCallback((type, payload = {}) => {
    const prev = stateRef.current
    const next = JSON.parse(JSON.stringify(prev))

    if (next.counts[type] != null) next.counts[type] += 1
    if (payload.subject && !next.subjects.includes(payload.subject)) next.subjects.push(payload.subject)
    if (payload.score && payload.score > next.bestScore) next.bestScore = payload.score

    // Advance the streak at most once per calendar day.
    const today = dayKey()
    if (!next.activeDays.includes(today)) {
      next.streak.current = next.streak.lastActive === offsetKey(-1) ? next.streak.current + 1 : 1
      next.streak.longest = Math.max(next.streak.longest, next.streak.current)
      next.streak.lastActive = today
      next.activeDays.push(today)
    }

    const summary = summarize(next)
    const newly = BADGES.filter((b) => !next.badges.includes(b.id) && b.check(summary)).map((b) => b.id)
    if (newly.length) {
      next.badges.push(...newly)
      setJustUnlocked((q) => [...q, ...newly])
    }

    stateRef.current = next
    setState(next)
  }, [])

  const dismissBadge = useCallback((id) => setJustUnlocked((q) => q.filter((x) => x !== id)), [])

  const value = useMemo(() => {
    // A streak only counts as "alive" if you were active today or yesterday.
    const alive = state.streak.lastActive === dayKey() || state.streak.lastActive === offsetKey(-1)
    return {
      ...state,
      summary: summarize(state),
      liveStreak: alive ? state.streak.current : 0,
      record,
      justUnlocked,
      dismissBadge,
      badgeDefs: BADGES,
    }
  }, [state, justUnlocked, record, dismissBadge])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress() {
  return useContext(ProgressContext)
}
