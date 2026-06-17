import { Link } from 'react-router-dom'
import VideoCard from '../components/VideoCard'
import { useApp } from '../context/AppContext'

export default function Channel() {
  const { currentUser, videos } = useApp()

  if (!currentUser) {
    return (
      <div className="empty-page">
        <h2>Sign in to view your channel</h2>
        <Link to="/login" className="btn-signin">Sign in</Link>
      </div>
    )
  }

  const myVideos = videos.filter((v) => v.channel === currentUser.name || v.channel === 'Alex Creates')

  return (
    <div className="channel-page">
      <div className="channel-banner" />
      <div className="channel-header">
        <img src={currentUser.avatar} alt="" className="channel-avatar-xl" />
        <div>
          <h1>{currentUser.name}</h1>
          <p className="muted">{currentUser.handle} · {currentUser.subscribers} subscribers · {myVideos.length} videos</p>
        </div>
        <Link to="/upload" className="btn-publish">Upload video</Link>
      </div>

      <div className="channel-tabs">
        <button type="button" className="tab active">Videos</button>
        <button type="button" className="tab">Playlists</button>
        <button type="button" className="tab">About</button>
      </div>

      <div className="video-grid">
        {myVideos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  )
}
