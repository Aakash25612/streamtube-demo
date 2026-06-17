import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { useParams } from 'react-router-dom'
import VideoCard from '../components/VideoCard'
import { comments, videos } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function Watch() {
  const { videoId } = useParams()
  const { videos: allVideos, subscribed, liked, toggleSubscribe, toggleLike } = useApp()
  const video = allVideos.find((v) => v.id === videoId) || videos[0]
  const related = allVideos.filter((v) => v.id !== video.id && v.category === video.category).slice(0, 8)
  const isSubbed = subscribed.has(video.channel)
  const isLiked = liked.has(video.id)

  return (
    <div className="watch-page">
      <div className="watch-main">
        <div className="player">
          <img src={video.thumbnail} alt={video.title} />
          <div className="player-overlay">
            <button type="button" className="play-btn" aria-label="Play">
              ▶
            </button>
            {video.isLive && <span className="live-badge">LIVE</span>}
          </div>
          <div className="progress-bar">
            <div className="progress" style={{ width: '35%' }} />
          </div>
        </div>

        <h1 className="watch-title">{video.title}</h1>

        <div className="watch-actions">
          <div className="channel-row">
            <img src={video.channelAvatar} alt="" className="channel-avatar-lg" />
            <div>
              <strong>{video.channel}</strong>
              <span className="muted">1.2M subscribers</span>
            </div>
            <button
              type="button"
              className={`btn-subscribe ${isSubbed ? 'subbed' : ''}`}
              onClick={() => toggleSubscribe(video.channel)}
            >
              {isSubbed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          <div className="action-btns">
            <button type="button" className={`action-btn ${isLiked ? 'active' : ''}`} onClick={() => toggleLike(video.id)}>
              <ThumbsUp size={18} /> {video.likes}
            </button>
            <button type="button" className="action-btn">
              <ThumbsDown size={18} />
            </button>
            <button type="button" className="action-btn">Share</button>
            <button type="button" className="action-btn">Save</button>
          </div>
        </div>

        <div className="description-box">
          <p>
            <strong>{video.views} views</strong> · {video.uploaded}
          </p>
          <p>{video.description}</p>
        </div>

        <section className="comments">
          <h3>{comments.length} Comments</h3>
          {comments.map((c) => (
            <div key={c.id} className="comment">
              <img src={c.avatar} alt="" />
              <div>
                <strong>{c.user}</strong>
                <span className="muted"> · {c.time}</span>
                <p>{c.text}</p>
                <button type="button" className="comment-like">
                  <ThumbsUp size={14} /> {c.likes}
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>

      <aside className="watch-sidebar">
        <h3>Up next</h3>
        {related.map((v) => (
          <VideoCard key={v.id} video={v} layout="list" />
        ))}
      </aside>
    </div>
  )
}
