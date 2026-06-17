import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function VideoCard({ video, layout = 'grid' }) {
  return (
    <Link to={`/watch/${video.id}`} className={`video-card ${layout}`}>
      <div className="thumb-wrap">
        <img src={video.thumbnail} alt={video.title} loading="lazy" />
        <span className={`duration ${video.isLive ? 'live' : ''}`}>{video.duration}</span>
      </div>
      <div className="video-info">
        <img src={video.channelAvatar} alt="" className="channel-avatar" />
        <div className="video-meta">
          <h3>{video.title}</h3>
          <p className="channel-name">{video.channel}</p>
          <p className="video-stats">
            {video.views} views · {video.uploaded}
          </p>
        </div>
      </div>
    </Link>
  )
}

export function CategoryChips() {
  const { activeCategory, setActiveCategory } = useApp()

  return (
    <div className="chips">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`chip ${activeCategory === cat ? 'active' : ''}`}
          onClick={() => setActiveCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
