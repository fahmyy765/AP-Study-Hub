// ──────────────────────────────────────────────────────────────────────────
// SQLite storage for user accounts.
//
// We persist only the basics Google gives us — no passwords ever live here.
// The database file lives at server/data/app.db (the data/ folder is gitignored).
// ──────────────────────────────────────────────────────────────────────────
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import Database from 'better-sqlite3'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Make sure the data folder exists before SQLite tries to open the file.
const dataDir = path.join(__dirname, 'data')
fs.mkdirSync(dataDir, { recursive: true })

const db = new Database(path.join(dataDir, 'app.db'))
db.pragma('journal_mode = WAL') // better concurrency for a small web app

// Schema. `id` is our own stable primary key (what we put in the session);
// `google_id` is Google's unique account id, used to find returning users.
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    google_id   TEXT    NOT NULL UNIQUE,
    email       TEXT,
    name        TEXT,
    avatar_url  TEXT,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
  )
`)

// Prepared statements — compiled once, reused on every call.
const selectByGoogleId = db.prepare('SELECT * FROM users WHERE google_id = ?')
const selectById = db.prepare('SELECT * FROM users WHERE id = ?')
const insertUser = db.prepare(
  `INSERT INTO users (google_id, email, name, avatar_url)
   VALUES (@googleId, @email, @name, @avatar)`,
)
const updateUser = db.prepare(
  `UPDATE users SET email = @email, name = @name, avatar_url = @avatar
   WHERE google_id = @googleId`,
)

/**
 * Look up a user by their Google id; create the row on first sign-in.
 * On returning users we refresh the profile fields in case name/avatar changed.
 * @returns the full user row.
 */
export function findOrCreateUser({ googleId, email, name, avatar }) {
  const existing = selectByGoogleId.get(googleId)
  if (existing) {
    updateUser.run({ googleId, email, name, avatar })
    return selectByGoogleId.get(googleId)
  }
  const info = insertUser.run({ googleId, email, name, avatar })
  return selectById.get(info.lastInsertRowid)
}

/** Fetch a user by our internal id (used to rebuild the session each request). */
export function getUserById(id) {
  return selectById.get(id)
}

export default db
