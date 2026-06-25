import { createContext, useCallback, useContext, useEffect, useState } from 'react'

// Holds the current user (or null) and the actions to log in / out.
const AuthContext = createContext({
  user: null,
  loading: true,
  configured: false,
  login: () => {},
  logout: async () => {},
  refresh: async () => {},
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [configured, setConfigured] = useState(false)
  const [loading, setLoading] = useState(true)

  // Ask the server who we are. Runs on mount and after login/logout.
  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' })
      const data = await res.json()
      setUser(data.user ?? null)
      setConfigured(Boolean(data.configured))
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  // OAuth needs a full-page redirect to Google (can't be done with fetch).
  const login = useCallback(() => {
    window.location.href = '/api/auth/google'
  }, [])

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, configured, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
