import { Link, useOutletContext, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { normalizeUnits } from '../data/normalize.js'

export default function Article() {
  const { theme, data } = useOutletContext()
  const { unitId, articleId } = useParams()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)
  const unit = units.find((u) => u.id === unitId)
  const article = unit?.articles.find((a) => a.id === articleId)

  if (!unit || !article) {
    return (
      <PageShell theme={theme} title="Article not found" backTo={`${base}/articles`} backLabel="All articles">
        <p className="text-slate-600">
          We couldn’t find that article.{' '}
          <Link to={`${base}/articles`} className={`font-semibold ${theme.text} hover:underline`}>
            Back to all articles
          </Link>
          .
        </p>
      </PageShell>
    )
  }

  // Other articles in the same unit, for quick navigation.
  const siblings = unit.articles.filter((a) => a.id !== article.id)

  return (
    <PageShell
      theme={theme}
      title={article.title}
      subtitle={`${unit.title}${article.readingTime ? ' · ' + article.readingTime : ''}`}
      backTo={`${base}/articles`}
      backLabel="All articles"
    >
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        {article.sections.map((section, i) => (
          <section key={i} className={i > 0 ? 'mt-8' : ''}>
            <h2 className={`font-display text-2xl font-bold ${theme.textStrong}`}>{section.heading}</h2>
            {section.paragraphs.map((para, j) => (
              <p key={j} className="mt-3 leading-relaxed text-slate-700">
                {para}
              </p>
            ))}
          </section>
        ))}

        {siblings.length > 0 && (
          <div className="mt-10 border-t border-slate-100 pt-6">
            <p className="mb-3 text-sm font-semibold text-slate-500">More in {unit.title}</p>
            <div className="flex flex-wrap gap-2">
              {siblings.map((a) => (
                <Link
                  key={a.id}
                  to={`${base}/articles/${unit.id}/${a.id}`}
                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-slate-50 ${theme.border} ${theme.text}`}
                >
                  {a.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Link
            to={`${base}/quiz`}
            className={`rounded-full px-5 py-2.5 font-bold text-white shadow transition-colors ${theme.button}`}
          >
            Take a quiz →
          </Link>
          <Link
            to={`${base}/slides`}
            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Review the slides
          </Link>
        </div>
      </article>
    </PageShell>
  )
}
