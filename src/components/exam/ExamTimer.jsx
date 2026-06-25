import { useEffect, useRef, useState } from 'react'

// Countdown driven by a fixed target timestamp so it never drifts. Calls
// onExpire exactly once when it hits zero. Turns amber/red as time runs low.
export default function ExamTimer({ minutes, onExpire, theme }) {
  const targetRef = useRef(Date.now() + minutes * 60 * 1000)
  const firedRef = useRef(false)
  const [remaining, setRemaining] = useState(minutes * 60 * 1000)

  useEffect(() => {
    const tick = () => {
      const left = targetRef.current - Date.now()
      setRemaining(left)
      if (left <= 0 && !firedRef.current) {
        firedRef.current = true
        onExpire?.()
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [onExpire])

  const totalSec = Math.max(0, Math.ceil(remaining / 1000))
  const hh = Math.floor(totalSec / 3600)
  const mm = Math.floor((totalSec % 3600) / 60)
  const ss = totalSec % 60
  const pad = (n) => String(n).padStart(2, '0')
  const label = hh > 0 ? `${hh}:${pad(mm)}:${pad(ss)}` : `${pad(mm)}:${pad(ss)}`

  const low = totalSec <= 300 // last 5 minutes
  const urgent = totalSec <= 60

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold tabular-nums',
        urgent
          ? 'bg-rose-100 text-rose-700 animate-pulse'
          : low
            ? 'bg-amber-100 text-amber-800'
            : `${theme?.chip || 'bg-slate-100 text-slate-700'}`,
      ].join(' ')}
      aria-label="Time remaining"
    >
      ⏱ {label}
    </span>
  )
}
