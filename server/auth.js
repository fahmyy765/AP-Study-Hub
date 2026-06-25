// ──────────────────────────────────────────────────────────────────────────
// Google sign-in (OAuth 2.0 Authorization Code flow) via Passport.
//
// Security model:
// - The client secret + token exchange happen here on the server, never in the
//   browser (auth-code flow).
// - The logged-in session is kept in an httpOnly, SameSite=Lax, signed cookie,
//   so page JavaScript can't read it (mitigates token theft via XSS).
// - We store only Google profile basics — never a password.
// ──────────────────────────────────────────────────────────────────────────
import session from 'express-session'
import passport from 'passport'
import { Strategy as GoogleStrategy } from 'passport-google-oauth20'

import { findOrCreateUser, getUserById } from './db.js'

/**
 * Wire session + Passport + the auth routes onto an Express app.
 *
 * Returns true if Google OAuth was configured, false if the required env vars
 * are missing (in which case auth routes still exist but report unconfigured,
 * so the rest of the app — chat, content — keeps working).
 */
export function setupAuth(app) {
  const {
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    SESSION_SECRET,
    APP_BASE_URL = 'http://localhost:8787',
    NODE_ENV,
  } = process.env

  const configured = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET)

  // Sessions are needed for login state. Fall back to a dev-only secret with a
  // warning so the app still boots, but never silently in production.
  let sessionSecret = SESSION_SECRET
  if (!sessionSecret) {
    if (NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET must be set in production.')
    }
    sessionSecret = 'dev-insecure-session-secret-change-me'
    console.warn('⚠  SESSION_SECRET not set — using an insecure dev secret. Set one in .env.')
  }

  app.use(
    session({
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true, // JS can't read the cookie
        sameSite: 'lax', // safe default; allows the OAuth top-level redirect back
        secure: NODE_ENV === 'production', // HTTPS-only cookie once deployed
        maxAge: 1000 * 60 * 60 * 24 * 30, // 30 days
      },
    }),
  )

  app.use(passport.initialize())
  app.use(passport.session())

  if (configured) {
    passport.use(
      new GoogleStrategy(
        {
          clientID: GOOGLE_CLIENT_ID,
          clientSecret: GOOGLE_CLIENT_SECRET,
          callbackURL: `${APP_BASE_URL}/api/auth/google/callback`,
        },
        // Verify callback: turn the Google profile into our own user row.
        (_accessToken, _refreshToken, profile, done) => {
          try {
            const user = findOrCreateUser({
              googleId: profile.id,
              email: profile.emails?.[0]?.value || null,
              name: profile.displayName || null,
              avatar: profile.photos?.[0]?.value || null,
            })
            done(null, user)
          } catch (err) {
            done(err)
          }
        },
      ),
    )
  }

  // Keep the session tiny: store only our internal id, look the rest up per request.
  passport.serializeUser((user, done) => done(null, user.id))
  passport.deserializeUser((id, done) => {
    try {
      done(null, getUserById(id) || null)
    } catch (err) {
      done(err)
    }
  })

  // Shape the user object we expose to the frontend (never leak internal columns).
  const publicUser = (u) =>
    u ? { id: u.id, name: u.name, email: u.email, avatar: u.avatar_url } : null

  // ── Routes ────────────────────────────────────────────────────────────────

  // Kick off the OAuth flow.
  app.get('/api/auth/google', (req, res, next) => {
    if (!configured) {
      return res
        .status(503)
        .json({ error: 'Google sign-in isn’t configured. Add GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET to .env.' })
    }
    passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next)
  })

  // Google redirects back here; finish login and return to the SPA.
  app.get(
    '/api/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/?login=failed' }),
    (req, res) => res.redirect('/'),
  )

  // Who am I? Used by the frontend on load and after login/logout.
  app.get('/api/auth/me', (req, res) => {
    res.json({ user: publicUser(req.user), configured })
  })

  // Log out: clear Passport login + destroy the session + the cookie.
  app.post('/api/auth/logout', (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err)
      req.session.destroy(() => {
        res.clearCookie('connect.sid')
        res.json({ ok: true })
      })
    })
  })

  return configured
}
