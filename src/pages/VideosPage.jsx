import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import VideoGallery from '../components/VideoGallery.jsx'
import { normalizeUnits } from '../data/normalize.js'

export default function VideosPage() {
  const { theme, data } = useOutletContext()
  const base = `/${theme.key}`
  const units = normalizeUnits(data.units)

  // One section per unit that has videos, plus any subject-level videos.
  const unitSections = units
    .filter((u) => u.videos.length > 0)
    .map((u) => ({ key: u.id, label: u.title, number: u.number, videos: u.videos }))
  const sections = [...unitSections]
  if (Array.isArray(data.videos) && data.videos.length > 0) {
    sections.push({ key: '_general', label: 'More videos', number: null, videos: data.videos })
  }

  return (
    <PageShell
      theme={theme}
      title="Videos"
      subtitle="Watch lessons that explain each topic."
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      {sections.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          No videos yet.
        </div>
      ) : (
        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.key}>
              <div className="mb-3 flex items-baseline gap-2">
                {s.number && (
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${theme.chip}`}>Unit {s.number}</span>
                )}
                <h2 className="font-display text-lg font-bold text-slate-900">{s.label}</h2>
              </div>
              <VideoGallery videos={s.videos} theme={theme} />
            </section>
          ))}
        </div>
      )}

      <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-500">
        <p className="font-semibold text-slate-700">Adding your own videos</p>
        <p className="mt-1">
          Add a YouTube ID or a local <code>.mp4</code> to a unit’s <code>videos</code> array in{' '}
          <code>src/data/{theme.key}.js</code>. See <code>public/videos/README.md</code> for the format.
        </p>
      </div>
    </PageShell>
  )
}
