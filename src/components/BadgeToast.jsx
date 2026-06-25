import { useEffect } from 'react'
import { useProgress } from '../gamification/ProgressContext.jsx'

// Pops a toast in the corner whenever a badge unlocks; auto-dismisses.
export default function BadgeToast() {
  const { justUnlocked, dismissBadge, badgeDefs } = useProgress()

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {justUnlocked.map((id) => {
        const badge = badgeDefs.find((b) => b.id === id)
        if (!badge) return null
        return <Toast key={id} badge={badge} onDone={() => dismissBadge(id)} />
      })}
    </div>
  )
}

function Toast({ badge, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 5000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="pointer-events-auto flex w-72 items-center gap-3 rounded-2xl border border-amber-200 bg-white px-4 py-3 shadow-lg">
      <span className="text-3xl">{badge.icon}</span>
      <div className="flex-1">
        <p className="text-xs font-bold uppercase tracking-wide text-amber-600">Badge unlocked!</p>
        <p className="font-display font-bold text-slate-900">{badge.title}</p>
        <p className="text-xs text-slate-500">{badge.desc}</p>
      </div>
      <button onClick={onDone} className="self-start text-slate-300 hover:text-slate-500" aria-label="Dismiss">
        ✕
      </button>
    </div>
  )
}
