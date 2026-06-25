// Supports three video kinds:
//  - type: 'youtube' → embeds the video inline (src = YouTube video ID)
//  - type: 'local'   → plays an .mp4 from /public (src = path like /videos/x.mp4)
//  - type: 'search'  → a card that opens a YouTube search (src = search query).
//    Use 'search' when you don't have a specific video ID — the link always
//    works and finds relevant videos. Swap in a real ID + type:'youtube' to embed.

function YouTubeEmbed({ video }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${video.src}`}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

function LocalVideo({ video }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
      <video className="h-full w-full" controls preload="metadata" src={video.src}>
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

function SearchCard({ video, theme }) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(video.src)}`
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group grid aspect-video w-full place-items-center rounded-2xl bg-gradient-to-br ${theme.gradient} text-white transition-transform hover:scale-[1.01]`}
    >
      <div className="text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white/25 text-2xl transition-transform group-hover:scale-110">
          ▶
        </div>
        <p className="mt-3 px-4 font-display font-bold drop-shadow">Find on YouTube</p>
        <p className="mt-0.5 text-sm text-white/90">“{video.src}”</p>
      </div>
    </a>
  )
}

export default function VideoGallery({ videos, theme }) {
  if (!videos || videos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        No videos yet.
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {videos.map((video) => (
        <div key={video.id} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          {video.type === 'youtube' && <YouTubeEmbed video={video} />}
          {video.type === 'local' && <LocalVideo video={video} />}
          {video.type === 'search' && <SearchCard video={video} theme={theme} />}
          <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{video.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{video.description}</p>
        </div>
      ))}
    </div>
  )
}
