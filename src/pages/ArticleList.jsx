import { Link, useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { normalizeUnits } from '../data/normalize.js'

export default function ArticleList() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)

  return (
    <PageShell
      theme={theme}
      title="Articles"
      subtitle={`In-depth reading across ${units.length} ${theme.name} units.`}
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      <div className="space-y-8">
        {units.map((unit) => (
          <section key={unit.id}>
            <div className="mb-3 flex items-baseline gap-2">
              {unit.number && (
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${theme.chip}`}>
                  Unit {unit.number}
                </span>
              )}
              <h2 className="font-display text-lg font-bold text-slate-900">{unit.title}</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {unit.articles.map((a) => (
                <Link
                  key={a.id}
                  to={`${base}/articles/${unit.id}/${a.id}`}
                  className={`group flex flex-col rounded-2xl border bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${theme.border}`}
                >
                  <h3 className="font-display font-bold text-slate-900">{a.title}</h3>
                  {a.readingTime && (
                    <span className={`mt-1 inline-block w-fit rounded-full px-2 py-0.5 text-xs font-semibold ${theme.chip}`}>
                      {a.readingTime}
                    </span>
                  )}
                  <span className={`mt-2 text-sm font-semibold ${theme.text} group-hover:underline`}>Read →</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  )
}
