import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-xl place-items-center px-4 py-24 text-center">
      <div className="text-6xl">🔍</div>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">
        That page doesn’t exist. This site covers two subjects: AP Biology and AP Chemistry.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/biology"
          className="rounded-full bg-emerald-500 px-5 py-2.5 font-bold text-white shadow transition-colors hover:bg-emerald-600"
        >
          🧬 AP Biology
        </Link>
        <Link
          to="/chemistry"
          className="rounded-full bg-orange-500 px-5 py-2.5 font-bold text-white shadow transition-colors hover:bg-orange-600"
        >
          ⚗️ AP Chemistry
        </Link>
      </div>
      <Link to="/" className="mt-6 text-sm font-semibold text-slate-500 hover:text-slate-700">
        ← Back home
      </Link>
    </div>
  )
}
