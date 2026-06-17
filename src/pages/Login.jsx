import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('creator@streamtube.com')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = login(email, password)
    if (result.ok) navigate('/')
    else setError(result.error)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="logo auth-logo"><span className="logo-icon">▶</span> StreamTube</div>
        <h1>Sign in</h1>
        <form onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <button type="submit" className="btn-signin full">Sign in</button>
        </form>
        <p className="auth-footer">Demo: creator@streamtube.com / demo123</p>
        <p className="auth-footer">No account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  )
}

export function Signup() {
  const { signup } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    signup({ name, email })
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="logo auth-logo"><span className="logo-icon">▶</span> StreamTube</div>
        <h1>Create account</h1>
        <form onSubmit={handleSubmit}>
          <label>Name<input type="text" value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <button type="submit" className="btn-signin full">Create account</button>
        </form>
        <p className="auth-footer">Have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  )
}
