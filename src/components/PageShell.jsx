import { Link } from 'react-router-dom'

// Themed page wrapper: a gradient banner + a centered content container.
export default function PageShell({ theme, title, subtitle, backTo, backLabel, children }) {
  return (
    <div>
      <div className={`bg-gradient-to-br ${theme.gradient}`}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
          {backTo && (
            <Link
              to={backTo}
              className="inline-flex items-center gap-1 text-sm font-semibold text-white/90 hover:text-white"
            >
              ← {backLabel || 'Back'}
            </Link>
          )}
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white drop-shadow-sm sm:text-4xl">
            {title}
          </h1>
          {subtitle && <p className="mt-2 max-w-2xl text-white/90">{subtitle}</p>}
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </div>
  )
}
