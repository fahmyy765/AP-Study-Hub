import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../auth/AuthContext.jsx'

// Right-side navbar control: a "Log in" button when signed out, or the user's
// avatar + first name with a small "Log out" dropdown when signed in.
export default function AuthMenu() {
  const { user, loading, login, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  // Close the dropdown on outside click.
  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  // Avoid a flash of the wrong state while we check the session.
  if (loading) {
    return <div className="h-8 w-16 animate-pulse rounded-full bg-slate-100" aria-hidden />
  }

  if (!user) {
    return (
      <button
        type="button"
        onClick={login}
        className="rounded-full bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
      >
        Log in
      </button>
    )
  }

  const firstName = user.name?.split(' ')[0] || 'Account'
  const initial = firstName.charAt(0).toUpperCase()

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-full object-cover"
          />
        ) : (
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-orange-500 text-xs font-bold text-white">
            {initial}
          </span>
        )}
        <span className="hidden sm:inline">{firstName}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg"
        >
          <div className="border-b border-slate-100 px-3 py-2">
            <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
            {user.email && <p className="truncate text-xs text-slate-500">{user.email}</p>}
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              logout()
            }}
            className="block w-full px-3 py-2 text-left text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
