import { createContext, useContext, useMemo, useState } from 'react'
import { demoUser, videos as defaultVideos } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [videos, setVideos] = useState(defaultVideos)
  const [subscribed, setSubscribed] = useState(new Set(['CodeWithAlex', 'Alex Creates']))
  const [liked, setLiked] = useState(new Set())
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const login = (email, password) => {
    if (email === demoUser.email && password === demoUser.password) {
      setCurrentUser(demoUser)
      return { ok: true }
    }
    return { ok: false, error: 'Invalid email or password' }
  }

  const logout = () => setCurrentUser(null)

  const signup = ({ name, email }) => {
    setCurrentUser({ ...demoUser, name, email, handle: `@${email.split('@')[0]}` })
    return { ok: true }
  }

  const toggleSubscribe = (channel) => {
    setSubscribed((prev) => {
      const next = new Set(prev)
      if (next.has(channel)) next.delete(channel)
      else next.add(channel)
      return next
    })
  }

  const toggleLike = (videoId) => {
    setLiked((prev) => {
      const next = new Set(prev)
      if (next.has(videoId)) next.delete(videoId)
      else next.add(videoId)
      return next
    })
  }

  const uploadVideo = ({ title, description, category }) => {
    const video = {
      id: crypto.randomUUID(),
      title,
      description,
      channel: currentUser?.name || 'You',
      channelAvatar: currentUser?.avatar || demoUser.avatar,
      thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7eba5?w=640&h=360&fit=crop',
      views: '0',
      uploaded: 'Just now',
      duration: '0:00',
      category: category || 'Vlogs',
      likes: '0',
    }
    setVideos((prev) => [video, ...prev])
    return video
  }

  const filteredVideos = useMemo(() => {
    let list = videos
    if (activeCategory !== 'All') list = list.filter((v) => v.category === activeCategory)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter((v) => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q))
    }
    return list
  }, [videos, activeCategory, searchQuery])

  const value = useMemo(
    () => ({
      currentUser,
      videos,
      filteredVideos,
      subscribed,
      liked,
      searchQuery,
      activeCategory,
      login,
      logout,
      signup,
      toggleSubscribe,
      toggleLike,
      uploadVideo,
      setSearchQuery,
      setActiveCategory,
    }),
    [currentUser, videos, filteredVideos, subscribed, liked, searchQuery, activeCategory],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
