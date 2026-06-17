import VideoCard from '../components/VideoCard'
import { useApp } from '../context/AppContext'

export default function Subscriptions() {
  const { videos, subscribed } = useApp()
  const subbedVideos = videos.filter((v) => subscribed.has(v.channel))

  return (
    <div className="page-home">
      <h2 className="page-title">Subscriptions</h2>
      {subbedVideos.length === 0 ? (
        <p className="empty">Subscribe to channels to see their latest videos here.</p>
      ) : (
        <div className="video-grid">
          {subbedVideos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      )}
    </div>
  )
}

export function Trending() {
  const { videos } = useApp()
  const sorted = [...videos].sort((a, b) => {
    const parseViews = (v) => parseFloat(v.views) * (v.views.includes('M') ? 1e6 : v.views.includes('K') ? 1e3 : 1)
    return parseViews(b) - parseViews(a)
  })

  return (
    <div className="page-home">
      <h2 className="page-title">Trending</h2>
      <div className="video-grid">
        {sorted.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  )
}

export function Library() {
  return (
    <div className="empty-page">
      <h2>Your library</h2>
      <p className="muted">History, playlists, and saved videos appear here in production.</p>
    </div>
  )
}
