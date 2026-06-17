import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bell,
  Clapperboard,
  Compass,
  Home,
  Library,
  LogOut,
  Menu,
  PlaySquare,
  Search,
  Upload,
  User,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Layout() {
  const { currentUser, searchQuery, setSearchQuery, logout } = useApp()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenu, setMobileMenu] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/')
  }

  const sidebarNav = [
    { to: '/', icon: Home, label: 'Home', end: true },
    { to: '/trending', icon: Compass, label: 'Explore' },
    { to: '/subscriptions', icon: PlaySquare, label: 'Subscriptions' },
    { to: '/library', icon: Library, label: 'Library' },
  ]

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <button type="button" className="icon-btn" onClick={() => setSidebarOpen((o) => !o)} aria-label="Toggle menu">
            <Menu size={22} />
          </button>
          <Link to="/" className="logo">
            <span className="logo-icon">▶</span>
            StreamTube
          </Link>
        </div>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn" aria-label="Search">
            <Search size={18} />
          </button>
        </form>

        <div className="header-right">
          {currentUser ? (
            <>
              <Link to="/upload" className="icon-btn" aria-label="Upload">
                <Upload size={20} />
              </Link>
              <button type="button" className="icon-btn" aria-label="Notifications">
                <Bell size={20} />
              </button>
              <Link to="/channel" className="avatar-btn">
                <img src={currentUser.avatar} alt="" />
              </Link>
              <button type="button" className="icon-btn" onClick={() => { logout(); navigate('/') }} aria-label="Sign out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-signin">
              <User size={18} /> Sign in
            </Link>
          )}
        </div>
      </header>

      <div className="body">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
          <nav>
            {sidebarNav.map(({ to, icon: Icon, label, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
                <Icon size={22} />
                <span>{label}</span>
              </NavLink>
            ))}
            {currentUser && (
              <NavLink to="/upload" className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
                <Clapperboard size={22} />
                <span>Your videos</span>
              </NavLink>
            )}
          </nav>
        </aside>

        <main className="main">
          <Outlet />
        </main>
      </div>

      {mobileMenu && (
        <div className="mobile-overlay" onClick={() => setMobileMenu(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="icon-btn" onClick={() => setMobileMenu(false)}>
              <X size={22} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
