import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Upload } from 'lucide-react'
import { categories } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function UploadPage() {
  const { currentUser, uploadVideo } = useApp()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Vlogs')
  const [dragging, setDragging] = useState(false)

  if (!currentUser) {
    return (
      <div className="empty-page">
        <h2>Sign in to upload videos</h2>
        <Link to="/login" className="btn-signin">Sign in</Link>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    const video = uploadVideo({ title, description, category })
    navigate(`/watch/${video.id}`)
  }

  return (
    <div className="upload-page">
      <h1><Upload size={24} /> Upload video</h1>
      <form onSubmit={handleSubmit} className="upload-form">
        <div
          className={`drop-zone ${dragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false) }}
        >
          <Upload size={48} />
          <p>Drag and drop video files to upload</p>
          <span className="muted">Demo UI — no actual upload. MP4, MOV, AVI supported in production.</span>
          <button type="button" className="btn-select">Select files</button>
        </div>

        <div className="upload-details">
          <label>
            Title
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a title" required />
          </label>
          <label>
            Description
            <textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell viewers about your video" />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-publish">Publish</button>
        </div>
      </form>
    </div>
  )
}
