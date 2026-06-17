import VideoCard, { CategoryChips } from '../components/VideoCard'
import { useApp } from '../context/AppContext'

export default function Home() {
  const { filteredVideos } = useApp()

  return (
    <div className="page-home">
      <CategoryChips />
      <div className="video-grid">
        {filteredVideos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
      {filteredVideos.length === 0 && (
        <p className="empty">No videos found. Try a different search or category.</p>
      )}
    </div>
  )
}
