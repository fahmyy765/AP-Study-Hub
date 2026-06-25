# AP Study Hub 🧬⚗️

A clean, colorful study site for **AP Biology** and **AP Chemistry**. Students choose a
subject, then learn through articles, interactive slides, quizzes, videos, and visuals
(an interactive periodic table and a labeled cell diagram).

Built with **Vite + React + Tailwind CSS**.

## Getting started

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server → http://localhost:5173
npm run build    # build for production into dist/
npm run preview  # preview the production build locally
```

## How it's organized

```
src/
├── data/          # ← edit these to change the content
│   ├── biology.js     # AP Biology units (articles, slides, quizzes, videos)
│   ├── chemistry.js   # AP Chemistry units
│   └── elements.js    # periodic table data
├── components/    # reusable UI (Quiz, Slideshow, PeriodicTable, etc.)
├── pages/         # one file per screen
├── theme.js       # the green (biology) / purple (chemistry) color themes
└── App.jsx        # routes
```

### Adding or editing content

- **Articles / slides / quizzes:** edit `src/data/biology.js` or `src/data/chemistry.js`.
  Each unit has an `article`, a `slides` array, and a `quiz` array — just follow the
  existing shape.
- **Videos:** add a YouTube ID or a local `.mp4` to the `videos` array in the same files.
  See `public/videos/README.md` for the format.

## What's included now

✅ Home page with subject chooser · ✅ Per-subject hubs · ✅ Articles · ✅ Quizzes
(with scoring + explanations) · ✅ Interactive slides · ✅ Video gallery (YouTube + local)
· ✅ Interactive periodic table · ✅ Labeled cell diagram · ✅ **Google sign-in (accounts)**
· ✅ **Full-length AI practice exams** (AP Biology)

## Practice exams

A full-length, AP-format practice exam for **AP Biology**: 60 multiple-choice
questions (90 min) + 6 free-response questions (90 min), matching the real exam's
structure. Questions are **generated fresh by Claude** each attempt, and the exam
is **graded by AI** — multiple choice scored instantly, free response scored
against a rubric — producing a **predicted 1–5 score**, a section breakdown, and a
review of every question. Take it **timed** (real AP limits) or **untimed**.

Needs `ANTHROPIC_API_KEY` in `.env` (same key as the AI tutor). Generation takes
~30–60 seconds. Questions are AP-*style* and the 1–5 is an **estimate**, not an
official score. AP Chemistry is a config flip away (`src/data/examConfig.js` +
`server/exam.js`).

## Accounts / login

Students sign in with **Google**. The server uses Passport's Google OAuth
(Authorization Code flow); the login session is kept in a signed, `httpOnly`
cookie, and user records (Google id, name, email, avatar — never a password)
live in a local SQLite database at `server/data/app.db`.

**One-time Google setup**

1. Go to the [Google Cloud Console](https://console.cloud.google.com) → create a project.
2. **APIs & Services → OAuth consent screen** → External → fill in the app name and
   your email → add yourself under **Test users**.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID** →
   type **Web application**.
4. Add this **Authorized redirect URI** exactly:
   `http://localhost:8787/api/auth/google/callback`
5. Copy the **Client ID** and **Client Secret** into your `.env` (see `.env.example`)
   as `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`, and set a random `SESSION_SECRET`.

Restart `npm run dev` and the **Log in** button in the navbar will work.

## Planned for later

- **Saved progress** — quiz scores and completed units, per signed-in user
  (accounts are now in place to build on).
- **Video upload** through the site (currently you drop files in `public/videos/`).
